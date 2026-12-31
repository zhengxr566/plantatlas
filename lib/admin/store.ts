// 图片管理后台使用的读写工具，只在本地开发环境（npm run dev）下可用。
import fs from "fs";
import path from "path";
import { createHash } from "crypto";
import { execFile } from "child_process";
import { promisify } from "util";
import { parse } from "csv-parse/sync";
import sharp from "sharp";
import { getPart } from "@/data/parts";
import { loadPlants } from "@/lib/loadPlants";
import { readTagGroups, tagsMdPath as tagsMd } from "@/lib/tags";
import { VARIANT_WIDTHS, variantPath } from "@/lib/imageVariants";
import { withRights } from "@/lib/imageRights";

// 网站使用的 WebP 质量（原始 JPEG 另存一份给 Google 图片和 sitemap）
const VARIANT_QUALITY = 78;

export { readTagGroups, type TagGroup } from "@/lib/tags";

const root = process.cwd();
const photosDir = path.join(root, "public", "photos");
const photosCsv = path.join(root, "data", "photos.csv");
const compareCsv = path.join(root, "data", "compare.csv");

export const PHOTO_COLUMNS = [
  "file",
  "plant",
  "part",
  "tags",
  "caption",
  "season",
  "location",
  "date",
  "author",
  "license",
  "width",
  "height",
  "updated",
] as const;
const COMPARE_COLUMNS = ["plantA", "plantB", "keyPoints", "intro", "updated"] as const;

// 本地时区的 YYYY-MM-DD（toISOString 是 UTC，日本上午会得到前一天）
function today() {
  return new Date().toLocaleDateString("sv-SE");
}

// 上传图片统一压缩：长边 1600px，JPEG 质量 82，去除相机 EXIF（包括 GPS 位置），
// 只写入版权信息（lib/imageRights.ts）。原图另存到不公开的 originals/ 文件夹
const MAX_EDGE = 1600;
const JPEG_QUALITY = 82;

export type PhotoRow = Record<(typeof PHOTO_COLUMNS)[number], string>;
export type CompareRow = Record<(typeof COMPARE_COLUMNS)[number], string>;

export function isAdminEnabled() {
  return process.env.NODE_ENV !== "production";
}

export function adminDisabledResponse() {
  return new Response("Not Found", { status: 404 });
}

function readCsv(filePath: string): Record<string, string>[] {
  if (!fs.existsSync(filePath)) return [];
  return parse(fs.readFileSync(filePath, "utf8"), {
    bom: true,
    columns: true,
    skip_empty_lines: true,
  });
}

function csvCell(value: unknown) {
  const text = String(value ?? "");
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function writeCsv(
  filePath: string,
  columns: readonly string[],
  rows: Record<string, string>[],
  { bom = false, eol = "\n" }: { bom?: boolean; eol?: string } = {}
) {
  const lines = [
    columns.join(","),
    ...rows.map((row) => columns.map((col) => csvCell(row[col])).join(",")),
  ];
  fs.writeFileSync(filePath, `${bom ? "\ufeff" : ""}${lines.join(eol)}${eol}`, "utf8");
}

export function readPhotoRows() {
  return readCsv(photosCsv) as PhotoRow[];
}

function writePhotoRows(rows: PhotoRow[]) {
  rows.sort((a, b) => a.file.localeCompare(b.file));
  writeCsv(photosCsv, PHOTO_COLUMNS, rows);
}

export function readCompareRows() {
  return readCsv(compareCsv) as CompareRow[];
}

function cleanTags(tags: unknown) {
  const list = Array.isArray(tags) ? tags : String(tags ?? "").split("|");
  return Array.from(
    new Set(list.map((t) => String(t).trim()).filter(Boolean))
  ).join("|");
}

function validatePlantAndPart(plant: string, part: string) {
  if (!loadPlants().some((p) => p.slug === plant)) {
    throw new Error(`植物 "${plant}" 不在 plants.csv 中`);
  }
  if (!getPart(part)) throw new Error(`部位 "${part}" 无效`);
}

// 在植物文件夹中找一个未使用的文件名，例如 leaf-03.jpg
function nextFileName(plant: string, part: string) {
  const dir = path.join(photosDir, plant);
  const used = new Set(fs.existsSync(dir) ? fs.readdirSync(dir) : []);
  for (let i = 1; ; i++) {
    const name = `${part}-${String(i).padStart(2, "0")}.jpg`;
    if (!used.has(name)) return name;
  }
}

// iPhone 的 HEIC 用 HEVC 编码，sharp 的预编译版本不能解码，先用 heic-convert 转成 JPEG。
// 解码时会按 HEIC 中记录的方向转正，所以转出的 JPEG 不需要再旋转。
export function isHeic(buffer: Buffer) {
  if (buffer.subarray(4, 8).toString("latin1") !== "ftyp") return false;
  // 主品牌和兼容品牌都在文件开头的 ftyp 盒里
  return /hei[cxms]|hev[cx]/.test(buffer.subarray(8, 40).toString("latin1"));
}

export async function decodeHeic(buffer: Buffer, quality = 0.95) {
  const { default: convert } = await import("heic-convert");
  return Buffer.from(await convert({ buffer, format: "JPEG", quality }));
}

// 从 EXIF 中读取拍摄日期（YYYY:MM:DD HH:MM:SS）。HEIC 直接传整个文件
function readExifDate(exif?: Buffer) {
  const match = exif?.toString("latin1").match(/(\d{4}):(\d{2}):(\d{2}) \d{2}:\d{2}:\d{2}/);
  return match ? `${match[1]}-${match[2]}-${match[3]}` : "";
}

export type PhotoInput = {
  plant: string;
  part: string;
  tags?: string[] | string;
  caption?: string;
  season?: string;
  location?: string;
  date?: string;
  // 读者投稿的署名，只在上传时使用
  author?: string;
};

// 裁剪区域，单位是按 EXIF 转正后的原图像素
export type CropRect = { x: number; y: number; width: number; height: number };

type Rights = { author?: string; date?: string };

// 打码区域（人脸、车牌等个人信息），坐标和裁剪一样是转正后的原图像素
export type RedactRect = CropRect;

function cleanRedact(input: unknown): RedactRect[] {
  if (!Array.isArray(input)) return [];
  return input
    .map((r) => ({
      x: Math.round(Number(r?.x)),
      y: Math.round(Number(r?.y)),
      width: Math.round(Number(r?.width)),
      height: Math.round(Number(r?.height)),
    }))
    .filter((r) => [r.x, r.y, r.width, r.height].every(Number.isFinite) && r.width > 0 && r.height > 0);
}

// 马赛克：把区域缩小成粗格子再放大（最近邻），再轻微模糊，无法还原。
// 格子大小按区域和整张图的尺寸决定，压缩到 1600px 后依然足够粗。
async function pixelate(image: sharp.Sharp, regions: RedactRect[]) {
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  const raw = { width: info.width, height: info.height, channels: info.channels };
  const overlays: sharp.OverlayOptions[] = [];
  for (const r of regions) {
    // 稍微向外扩一点，避免边缘露出
    const padX = Math.round(r.width * 0.06);
    const padY = Math.round(r.height * 0.06);
    const left = Math.max(0, Math.min(r.x - padX, info.width - 1));
    const top = Math.max(0, Math.min(r.y - padY, info.height - 1));
    const width = Math.max(1, Math.min(r.width + padX * 2, info.width - left));
    const height = Math.max(1, Math.min(r.height + padY * 2, info.height - top));
    const block = Math.max(6, Math.round(Math.max(width, height) / 10), Math.round(Math.max(info.width, info.height) / 120));
    const small = await sharp(data, { raw })
      .extract({ left, top, width, height })
      .resize(Math.max(1, Math.ceil(width / block)), Math.max(1, Math.ceil(height / block)), { fit: "fill" })
      .toBuffer({ resolveWithObject: true });
    const patch = await sharp(small.data, { raw: { width: small.info.width, height: small.info.height, channels: small.info.channels } })
      .resize(width, height, { fit: "fill", kernel: "nearest" })
      .blur(Math.max(0.5, block / 6))
      .png()
      .toBuffer();
    overlays.push({ input: patch, left, top });
  }
  // sharp 的 composite 总在 extract/resize 之后执行，所以先输出打码后的像素，再交给后续裁剪
  // 合成后可能多出 alpha 通道，按实际输出的通道数读回
  const done = await sharp(data, { raw }).composite(overlays).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return sharp(done.data, {
    raw: { width: done.info.width, height: done.info.height, channels: done.info.channels },
  });
}

// 转正 → 打码 → 裁剪 → 压缩到长边 1600px 的 JPEG（去除相机 EXIF，写入版权信息）
async function processImage(
  buffer: Buffer,
  crop: CropRect | null | undefined,
  rights: Rights,
  redact: RedactRect[] = []
) {
  const meta = await sharp(buffer).metadata();
  let image = sharp(buffer).rotate();
  // 先在整张图上打码，再裁剪（两者都用转正后的原图坐标）
  if (redact.length) image = await pixelate(image, redact);

  if (crop) {
    // EXIF 方向 5–8 表示需要旋转 90°，转正后宽高互换
    const swap = (meta.orientation ?? 1) >= 5;
    const fullW = (swap ? meta.height : meta.width) ?? 0;
    const fullH = (swap ? meta.width : meta.height) ?? 0;
    const left = Math.max(0, Math.min(Math.round(crop.x), fullW - 1));
    const top = Math.max(0, Math.min(Math.round(crop.y), fullH - 1));
    const width = Math.max(1, Math.min(Math.round(crop.width), fullW - left));
    const height = Math.max(1, Math.min(Math.round(crop.height), fullH - top));
    // 在 rotate() 之后调用 extract()，裁剪基于转正后的图片
    image = image.extract({ left, top, width, height });
  }

  const result = await withRights(image, rights)
    .resize({
      width: MAX_EDGE,
      height: MAX_EDGE,
      fit: "inside",
      withoutEnlargement: true,
    })
    .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
    .toBuffer({ resolveWithObject: true });
  return { ...result, meta };
}

// 生成网站使用的 WebP 尺寸（320/640/960/1600），与 JPEG 放在同一文件夹
export async function writeVariants(jpegPath: string, jpeg: Buffer | undefined, rights: Rights) {
  const source = jpeg ?? fs.readFileSync(jpegPath);
  for (const width of VARIANT_WIDTHS) {
    const data = await withRights(sharp(source), rights)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: VARIANT_QUALITY })
      .toBuffer();
    fs.writeFileSync(variantPath(jpegPath, width), data);
  }
}

function variantFiles(jpegPath: string) {
  return VARIANT_WIDTHS.map((w) => variantPath(jpegPath, w));
}

// ---------- 原图（不公开，不提交到 git） ----------
// 默认保存在项目的 originals/ 文件夹；设置环境变量 PHOTO_ORIGINALS_DIR
// 可以改存到网盘同步文件夹（例如 OneDrive），顺便做异地备份。
// 每张原图旁边有一个同名 .json，记录原文件名、哈希值、上传时间和裁剪区域，用于证明作者身份。
const originalsDir = path.resolve(process.env.PHOTO_ORIGINALS_DIR || path.join(root, "originals"));
const ORIGINAL_EXT: Record<string, string> = {
  jpeg: "jpg",
  png: "png",
  webp: "webp",
  heif: "heic",
  avif: "avif",
  tiff: "tif",
  gif: "gif",
};

// public/photos 下的 plant/leaf-01.jpg → originals/plant/leaf-01（不含扩展名）
function originalBase(file: string) {
  return path.join(originalsDir, file.replace(/\.[^.]+$/, ""));
}

function originalFiles(file: string) {
  const base = originalBase(file);
  const dir = path.dirname(base);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.replace(/\.[^.]+$/, "") === path.basename(base))
    .map((name) => path.join(dir, name));
}

// 删除网站图片时，原图不删除，移到 originals/_deleted/ 留档
function archiveOriginal(file: string) {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  for (const from of originalFiles(file)) {
    const to = path.join(
      originalsDir,
      "_deleted",
      path.dirname(file),
      `${path.basename(from, path.extname(from))}-${stamp}${path.extname(from)}`
    );
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.renameSync(from, to);
  }
}

function moveOriginal(fromFile: string, toFile: string) {
  const target = originalBase(toFile);
  for (const from of originalFiles(fromFile)) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const to = `${target}${path.extname(from)}`;
    fs.renameSync(from, to);
    if (to.endsWith(".json")) {
      const record = JSON.parse(fs.readFileSync(to, "utf8"));
      fs.writeFileSync(to, JSON.stringify({ ...record, file: toFile }, null, 2));
    }
  }
}

function saveOriginal(
  file: string,
  buffer: Buffer,
  meta: sharp.Metadata,
  extra: { originalName?: string; exifDate?: string; crop?: CropRect | null; redact?: RedactRect[] }
) {
  archiveOriginal(file); // 同名的旧原图先留档，避免覆盖
  const base = originalBase(file);
  fs.mkdirSync(path.dirname(base), { recursive: true });
  const ext = ORIGINAL_EXT[meta.format ?? ""] ?? "bin";
  fs.writeFileSync(`${base}.${ext}`, buffer);
  const record = {
    file,
    original: `${path.basename(base)}.${ext}`,
    originalName: extra.originalName ?? "",
    format: meta.format ?? "",
    width: meta.width ?? 0,
    height: meta.height ?? 0,
    bytes: buffer.length,
    sha256: createHash("sha256").update(buffer).digest("hex"),
    exifDate: extra.exifDate ?? "",
    uploadedAt: new Date().toISOString(),
    crop: extra.crop ?? null,
    // 原图不公开，保留未打码的版本；这里记录网站图片打码的区域
    redact: extra.redact ?? [],
  };
  fs.writeFileSync(`${base}.json`, JSON.stringify(record, null, 2));
}

// 已有图片后来打码：在原图记录里注明（坐标是网站图片的像素）
function recordRedact(file: string, redact: RedactRect[]) {
  const json = `${originalBase(file)}.json`;
  if (!fs.existsSync(json)) return;
  const record = JSON.parse(fs.readFileSync(json, "utf8"));
  const later = Array.isArray(record.redactLater) ? record.redactLater : [];
  later.push({ at: new Date().toISOString(), regions: redact });
  fs.writeFileSync(json, JSON.stringify({ ...record, redactLater: later }, null, 2));
}

export async function addPhoto(
  buffer: Buffer,
  input: PhotoInput,
  crop?: CropRect | null,
  originalName?: string,
  redactInput?: unknown
) {
  validatePlantAndPart(input.plant, input.part);
  const redact = cleanRedact(redactInput);

  const heic = isHeic(buffer);
  const source = heic ? await decodeHeic(buffer) : buffer;
  const exifDate = readExifDate(heic ? buffer : (await sharp(buffer).metadata()).exif);
  const date = (input.date ?? "").trim() || exifDate;
  // 读者投稿的署名写进图片的版权信息；自己拍的留空，使用网站名
  const author = (input.author ?? "").trim();
  const rights = { author, date };
  const { data, info, meta } = await processImage(source, crop, rights, redact);

  const dir = path.join(photosDir, input.plant);
  fs.mkdirSync(dir, { recursive: true });
  const name = nextFileName(input.plant, input.part);
  fs.writeFileSync(path.join(dir, name), data, { flag: "wx" });
  await writeVariants(path.join(dir, name), data, rights);
  // 原图保存上传的文件本身（HEIC 保持 HEIC）
  saveOriginal(`${input.plant}/${name}`, buffer, heic ? { ...meta, format: "heif" } : meta, {
    originalName,
    exifDate,
    crop,
    redact,
  });

  const row: PhotoRow = {
    file: `${input.plant}/${name}`,
    plant: input.plant,
    part: input.part,
    tags: cleanTags(input.tags),
    caption: (input.caption ?? "").trim(),
    season: (input.season ?? "").trim(),
    location: (input.location ?? "").trim(),
    date,
    author,
    license: "",
    width: String(info.width),
    height: String(info.height),
    updated: today(),
  };

  writePhotoRows([...readPhotoRows(), row]);
  return { row, bytes: data.length };
}

export function updatePhoto(file: string, input: PhotoInput) {
  validatePlantAndPart(input.plant, input.part);
  const rows = readPhotoRows();
  const row = rows.find((r) => r.file === file);
  if (!row) throw new Error(`找不到图片 ${file}`);

  // 换了植物：把文件移动到新植物的文件夹
  if (row.plant !== input.plant) {
    const name = nextFileName(input.plant, input.part);
    fs.mkdirSync(path.join(photosDir, input.plant), { recursive: true });
    const from = path.join(photosDir, row.file);
    const to = path.join(photosDir, input.plant, name);
    fs.renameSync(from, to);
    // WebP 尺寸和原图一起移动
    variantFiles(from).forEach((v, i) => {
      if (fs.existsSync(v)) fs.renameSync(v, variantFiles(to)[i]);
    });
    moveOriginal(row.file, `${input.plant}/${name}`);
    // 原植物文件夹空了就删掉
    const oldDir = path.dirname(from);
    if (fs.readdirSync(oldDir).length === 0) fs.rmdirSync(oldDir);
    row.file = `${input.plant}/${name}`;
  }

  Object.assign(row, {
    plant: input.plant,
    part: input.part,
    tags: cleanTags(input.tags),
    caption: (input.caption ?? "").trim(),
    season: (input.season ?? "").trim(),
    location: (input.location ?? "").trim(),
    date: (input.date ?? "").trim(),
    updated: today(),
  });

  writePhotoRows(rows);
  return row;
}

// 重新裁剪或打码已有图片（基于网站上保存的版本，覆盖原文件）
export async function cropPhoto(file: string, crop: CropRect | null, redactInput?: unknown) {
  const redact = cleanRedact(redactInput);
  if (!crop && !redact.length) throw new Error("没有要裁剪或打码的区域");
  const rows = readPhotoRows();
  const row = rows.find((r) => r.file === file);
  if (!row) throw new Error(`找不到图片 ${file}`);
  const full = path.resolve(photosDir, file);
  if (!full.startsWith(photosDir + path.sep)) throw new Error("非法路径");

  const rights = { author: row.author, date: row.date };
  const { data, info } = await processImage(fs.readFileSync(full), crop, rights, redact);
  fs.writeFileSync(full, data);
  if (redact.length) recordRedact(file, redact);
  await writeVariants(full, data, rights);
  Object.assign(row, {
    width: String(info.width),
    height: String(info.height),
    updated: today(),
  });
  writePhotoRows(rows);
  return row;
}

export function deletePhoto(file: string) {
  const rows = readPhotoRows();
  if (!rows.some((r) => r.file === file)) throw new Error(`找不到图片 ${file}`);

  const full = path.resolve(photosDir, file);
  if (!full.startsWith(photosDir + path.sep)) throw new Error("非法路径");
  [full, ...variantFiles(full)].forEach((f) => fs.existsSync(f) && fs.unlinkSync(f));
  archiveOriginal(file);
  // 植物文件夹空了就一起删掉
  const dir = path.dirname(full);
  if (dir !== photosDir && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);

  writePhotoRows(rows.filter((r) => r.file !== file));
}

export function saveCompareNote(
  plantA: string,
  plantB: string,
  keyPoints: string[],
  intro: string
) {
  const plants = loadPlants();
  if (![plantA, plantB].every((slug) => plants.some((p) => p.slug === slug))) {
    throw new Error("植物不在 plants.csv 中");
  }
  if (plantA === plantB) throw new Error("请选择两种不同的植物");

  const samePair = (r: CompareRow) =>
    (r.plantA === plantA && r.plantB === plantB) ||
    (r.plantA === plantB && r.plantB === plantA);

  const points = keyPoints.map((p) => p.replace(/\|/g, "／").trim()).filter(Boolean);
  const rows = readCompareRows();
  const existing = rows.find(samePair);
  const others = rows.filter((r) => !samePair(r));

  // 内容清空时删除这一行
  const next =
    points.length > 0 || intro.trim()
      ? [
          ...others,
          {
            plantA: existing?.plantA ?? plantA,
            plantB: existing?.plantB ?? plantB,
            keyPoints: points.join("|"),
            intro: intro.trim(),
            updated: today(),
          },
        ]
      : others;

  writeCsv(compareCsv, COMPARE_COLUMNS, next);
}

const CUSTOM_GROUP = "自定义 Custom";

// 新标签写入 tags.md 的“自定义”分组（放在“Tag 使用规则”之前）
function validateTagName(tag: string) {
  const clean = tag.trim();
  if (!clean || /[|,，、]/.test(clean)) throw new Error("标签不能为空或包含分隔符 | , ，、");
  return clean;
}

// 读写 tags.md，保留原文件的换行符
function editTagsMd(edit: (lines: string[]) => void) {
  const text = fs.readFileSync(tagsMd, "utf8");
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const lines = text.split(/\r?\n/);
  edit(lines);
  fs.writeFileSync(tagsMd, lines.join(eol), "utf8");
}

function validateGroupName(group: string) {
  const clean = group.trim();
  if (!clean || /[\r\n#]/.test(clean) || clean.startsWith("Tag 使用规则")) {
    throw new Error("分组名不能为空，也不能包含 # 或换行");
  }
  return clean;
}

// 删除已经没有标签的分组标题（保留“Tag 使用规则”等说明段落）
function removeEmptyGroups(lines: string[]) {
  for (let i = lines.length - 1; i >= 0; i--) {
    if (!lines[i].startsWith("## ") || lines[i].startsWith("## Tag 使用规则")) continue;
    let end = i + 1;
    while (end < lines.length && !lines[end].startsWith("## ")) end++;
    if (lines.slice(i + 1, end).every((l) => l.trim() === "")) lines.splice(i, end - i);
  }
}

// 把词表中的标签移到另一个分组（分组不存在时新建）；不影响图片和植物数据
export function moveTag(tag: string, group: string) {
  const target = validateGroupName(group);
  const current = readTagGroups().find((g) => g.tags.includes(tag));
  if (!current) throw new Error(`“${tag}”不在词表中`);
  if (current.name === target) return;

  editTagsMd((lines) => {
    const i = lines.findIndex((l) => l.trim() === `- ${tag}`);
    if (i >= 0) lines.splice(i, 1);
    removeEmptyGroups(lines);
  });
  addTag(tag, target);
}

// 新标签写入 tags.md 的指定分组（默认“自定义”分组；分组不存在时新建在“Tag 使用规则”之前）
export function addTag(tag: string, groupName = CUSTOM_GROUP) {
  const clean = validateTagName(tag);
  const group = validateGroupName(groupName);
  if (readTagGroups().some((g) => g.tags.includes(clean))) return;

  editTagsMd((lines) => {
    const header = lines.findIndex((l) => l.trim() === `## ${group}`);
    if (header >= 0) {
      let end = header + 1;
      while (end < lines.length && !lines[end].startsWith("## ")) end++;
      while (end > header + 1 && lines[end - 1].trim() === "") end--;
      lines.splice(end, 0, `- ${clean}`);
    } else {
      let at = lines.findIndex((l) => l.startsWith("## Tag 使用规则"));
      if (at < 0) at = lines.length;
      lines.splice(at, 0, `## ${group}`, "", `- ${clean}`, "");
    }
  });
}

// ---------- 植物资料（plants.csv） ----------

const plantsCsv = path.join(root, "data", "plants.csv");
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const LIST_FIELDS = ["aliases", "usage", "tags", "similar"];
const REQUIRED_FIELDS: Record<string, string> = {
  slug: "网址标识",
  nameCn: "中文名",
  nameLatin: "学名",
  division: "类群",
  className: "纲",
  classSlug: "纲标识",
  order: "目",
  orderSlug: "目标识",
  family: "科",
  familySlug: "科标识",
  genus: "属",
  genusSlug: "属标识",
};

export type PlantRow = Record<string, string>;

function readPlantFile() {
  const text = fs.readFileSync(plantsCsv, "utf8");
  const rows = parse(text, {
    bom: true,
    columns: true,
    skip_empty_lines: true,
    relax_column_count: true,
  }) as PlantRow[];
  const columns = text
    .replace(/^﻿/, "")
    .split(/\r?\n/)[0]
    .split(",")
    .map((c) => c.trim());
  // 保持原文件格式（BOM + 换行符），方便继续用 Excel 打开
  const format = {
    bom: text.startsWith("﻿"),
    eol: text.includes("\r\n") ? "\r\n" : "\n",
  };
  return { rows, columns, format };
}

export function readPlantRows() {
  const { rows, columns } = readPlantFile();
  return { rows, columns };
}

function writePlantRows(rows: PlantRow[]) {
  const { columns, format } = readPlantFile();
  writeCsv(plantsCsv, columns, rows, format);
}

function normalizeList(value: unknown) {
  const list = Array.isArray(value) ? value : String(value ?? "").split(/[|、,，]/);
  return Array.from(new Set(list.map((v) => String(v).trim()).filter(Boolean))).join("|");
}

// 同一个分类标识必须对应同一个名称（例如 genusSlug=pinus 只能是“松属”）
function checkTaxonomy(row: PlantRow, others: PlantRow[]) {
  const pairs: [string, string, string][] = [
    ["classSlug", "className", "纲"],
    ["orderSlug", "order", "目"],
    ["familySlug", "family", "科"],
    ["genusSlug", "genus", "属"],
  ];
  for (const [slugKey, nameKey, label] of pairs) {
    const clash = others.find(
      (o) =>
        (o[slugKey] === row[slugKey] && o[nameKey] !== row[nameKey]) ||
        (o[nameKey] === row[nameKey] && o[slugKey] !== row[slugKey])
    );
    if (clash) {
      throw new Error(
        `${label}“${row[nameKey]}”（${row[slugKey]}）与${clash.nameCn}的${label}“${clash[nameKey]}”（${clash[slugKey]}）不一致`
      );
    }
  }
}

// isNew=true 时新增；否则按 slug 更新（slug 不可修改，避免已收录的网址失效）
export function savePlant(input: PlantRow, isNew: boolean) {
  const { rows, columns } = readPlantFile();
  const row: PlantRow = {};
  for (const col of columns) {
    row[col] = LIST_FIELDS.includes(col)
      ? normalizeList(input[col])
      : String(input[col] ?? "").trim().replace(/\r?\n/g, " ");
  }
  row.kingdom ||= "植物界";

  for (const [key, label] of Object.entries(REQUIRED_FIELDS)) {
    if (!row[key]) throw new Error(`请填写${label}`);
  }
  for (const key of ["slug", "classSlug", "orderSlug", "familySlug", "genusSlug"]) {
    if (!SLUG_RE.test(row[key])) {
      throw new Error(`${REQUIRED_FIELDS[key]}“${row[key]}”只能使用小写英文、数字和 -`);
    }
  }

  const index = rows.findIndex((r) => r.slug === row.slug);
  if (isNew && index >= 0) throw new Error(`网址标识 ${row.slug} 已被${rows[index].nameCn}使用`);
  if (!isNew && index < 0) throw new Error(`找不到植物 ${row.slug}`);

  const others = rows.filter((r) => r.slug !== row.slug);
  const sameName = others.find((r) => r.nameCn === row.nameCn);
  if (sameName) {
    throw new Error(`中文名“${row.nameCn}”已被 ${sameName.slug} 使用（相似植物按中文名匹配，不能重名）`);
  }
  checkTaxonomy(row, others);

  if (isNew) rows.push(row);
  else rows[index] = row;
  writePlantRows(rows);

  // 相似植物写的是中文名，不存在的只提示不报错
  const names = new Set(rows.map((r) => r.nameCn));
  const warnings = (row.similar || "")
    .split("|")
    .filter((n) => n && !names.has(n))
    .map((n) => `相似植物“${n}”还没有收录，暂时不会生成对比页`);

  return { row, warnings };
}

// 有图片或手写对比引用的植物不能删除
export function deletePlant(slug: string) {
  const { rows } = readPlantFile();
  const plant = rows.find((r) => r.slug === slug);
  if (!plant) throw new Error(`找不到植物 ${slug}`);
  const photos = readPhotoRows().filter((r) => r.plant === slug).length;
  if (photos > 0) throw new Error(`${plant.nameCn}还有 ${photos} 张图片，请先在图片库中删除或移走`);
  if (readCompareRows().some((r) => r.plantA === slug || r.plantB === slug)) {
    throw new Error(`${plant.nameCn}在对比要点中被引用，请先删除相关对比`);
  }
  writePlantRows(rows.filter((r) => r.slug !== slug));
}

// ---------- 标签管理 ----------

export function getTagUsage() {
  const photos = readPhotoRows();
  const { rows: plants } = readPlantFile();
  const count = (list: { tags?: string }[]) => {
    const map = new Map<string, number>();
    list.forEach((r) =>
      (r.tags || "")
        .split("|")
        .filter(Boolean)
        .forEach((t) => map.set(t, (map.get(t) ?? 0) + 1))
    );
    return map;
  };
  const photoCount = count(photos);
  const plantCount = count(plants);
  const known = new Set(readTagGroups().flatMap((g) => g.tags));
  const all = new Set([...known, ...photoCount.keys(), ...plantCount.keys()]);

  return [...all].map((tag) => ({
    tag,
    inVocabulary: known.has(tag),
    photos: photoCount.get(tag) ?? 0,
    plants: plantCount.get(tag) ?? 0,
  }));
}

function replaceInTags(value: string, from: string, to: string | null) {
  const list = value.split("|").filter(Boolean);
  if (!list.includes(from)) return value;
  return Array.from(new Set(list.flatMap((t) => (t === from ? (to ? [to] : []) : [t])))).join("|");
}

function applyTagChange(from: string, to: string | null) {
  const photos = readPhotoRows();
  let photoChanges = 0;
  photos.forEach((r) => {
    const next = replaceInTags(r.tags, from, to);
    if (next !== r.tags) {
      r.tags = next;
      r.updated = today();
      photoChanges++;
    }
  });
  if (photoChanges > 0) writePhotoRows(photos);

  const { rows: plants } = readPlantFile();
  let plantChanges = 0;
  plants.forEach((r) => {
    const next = replaceInTags(r.tags || "", from, to);
    if (next !== (r.tags || "")) {
      r.tags = next;
      plantChanges++;
    }
  });
  if (plantChanges > 0) writePlantRows(plants);

  return { photos: photoChanges, plants: plantChanges };
}

// 重命名或合并：to 已在词表中时为合并（从词表删除 from），否则就地改名。
// 同时更新所有图片和植物资料中的标签
export function renameTag(from: string, toInput: string) {
  const to = validateTagName(toInput);
  if (from === to) return { photos: 0, plants: 0 };
  const known = new Set(readTagGroups().flatMap((g) => g.tags));

  editTagsMd((lines) => {
    const i = lines.findIndex((l) => l.trim() === `- ${from}`);
    if (i < 0) return; // from 只出现在数据中，不在词表里
    if (known.has(to)) lines.splice(i, 1);
    else lines[i] = `- ${to}`;
    removeEmptyGroups(lines);
  });
  // from 不在词表、to 也是新标签时，把 to 加入“自定义”分组
  if (!known.has(from) && !known.has(to)) addTag(to);

  return applyTagChange(from, to);
}

// 从词表、图片和植物资料中删除标签
export function deleteTag(tag: string) {
  editTagsMd((lines) => {
    const i = lines.findIndex((l) => l.trim() === `- ${tag}`);
    if (i >= 0) lines.splice(i, 1);
    removeEmptyGroups(lines);
  });
  return applyTagChange(tag, null);
}

// ---------- 发布（git） ----------

const run = promisify(execFile);
const PUBLISH_PATHS = [
  "data/plants.csv",
  "data/photos.csv",
  "data/compare.csv",
  "tags.md",
  "public/photos",
];

async function git(args: string[]) {
  const { stdout, stderr } = await run("git", args, { cwd: root });
  return `${stdout}${stderr}`.trim();
}

async function gitStdout(args: string[]) {
  const { stdout } = await run("git", args, { cwd: root });
  return stdout;
}

export async function getPublishStatus() {
  const branch = await git(["rev-parse", "--abbrev-ref", "HEAD"]);
  // porcelain 格式每行开头的空格有意义，不能 trim
  const status = await gitStdout([
    "status",
    "--porcelain",
    "--untracked-files=all",
    "--",
    ...PUBLISH_PATHS,
  ]);
  const files = status
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => ({ status: line.slice(0, 2).trim(), path: line.slice(3) }));
  return { branch, files };
}

// 只提交图片和数据文件（不会提交代码改动），然后推送当前分支
export async function publish(message: string) {
  const { files } = await getPublishStatus();
  if (files.length === 0) return { ok: true, log: "没有需要发布的改动" };

  const log: string[] = [];
  log.push(await git(["add", "-A", "--", ...PUBLISH_PATHS]));
  log.push(
    await git(["commit", "-m", message.trim() || "update photos", "--", ...PUBLISH_PATHS])
  );
  log.push(await git(["push", "origin", "HEAD"]));
  return { ok: true, log: log.filter(Boolean).join("\n") };
}

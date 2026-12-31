import PhotoInviteBox from "@/app/components/PhotoInviteBox";
import { about, isContactReady } from "@/data/about";
import { SITE_URL } from "@/lib/loadPhotos";
import type { Plant } from "@/lib/loadPlants";
import { missingPart } from "@/lib/photoInvite";

const TEXT = {
  zh: {
    missing: (name: string, part: string) => `还没有${name}的${part === "花" ? "开花" : part}照片。你拍到过吗？`,
    external: (name: string, part: string) => `${name}的${part}目前用的是外部图片。你拍到过吗？`,
    open: "投稿照片",
    how: "把你自己拍的照片附在邮件里发来即可，不用注册。确认植物种类后刊登，并在照片下方标明你的署名。照片版权仍归你，可以随时要求撤下。",
    write: "写邮件投稿",
    address: "也可以直接发到",
    terms: "投稿说明",
    termsHref: "/image-license#contribute",
    subject: (label: string) => `照片投稿：${label}`,
    body: (label: string, latin: string, url: string) => [
      "（请把照片作为附件添加）",
      "",
      `植物和部位：${label}（${latin}）`,
      "署名（显示在照片下方，可用笔名）：",
      "拍摄年月（选填）：",
      "拍摄城市（选填）：",
      "",
      "照片由我本人拍摄，同意 Plant Atlas World 按投稿说明在网站上刊登。",
      `投稿说明：${SITE_URL}/image-license#contribute`,
      `页面：${url}`,
    ],
  },
  tw: {
    missing: (name: string, part: string) => `目前還沒有${name}的${part === "花" ? "開花" : part}照片。你拍到過嗎？`,
    external: (name: string, part: string) => `${name}的${part}目前使用外部圖片。你拍到過嗎？`,
    open: "投稿照片",
    how: "把你自己拍的照片附在電子郵件裡寄來即可，不必註冊。確認植物種類後刊登，並在照片下方標明你的署名。照片著作權仍屬於你，可以隨時要求撤下。",
    write: "寫信投稿",
    address: "也可以直接寄到",
    terms: "投稿說明",
    termsHref: "/zh-tw/image-license#contribute",
    subject: (label: string) => `照片投稿：${label}`,
    body: (label: string, latin: string, url: string) => [
      "（請把照片加為附件）",
      "",
      `植物和部位：${label}（${latin}）`,
      "署名（顯示在照片下方，可用筆名）：",
      "拍攝年月（選填）：",
      "拍攝城市（選填）：",
      "",
      "照片由我本人拍攝，同意 Plant Atlas World 依投稿說明在網站上刊登。",
      `投稿說明：${SITE_URL}/zh-tw/image-license#contribute`,
      `頁面：${url}`,
    ],
  },
  ja: {
    missing: (name: string, part: string) => `${name}の${part}の写真がまだありません。撮影したことはありませんか？`,
    external: (name: string, part: string) => `${name}の${part}は、いまは外部の写真を使っています。撮影したことはありませんか？`,
    open: "写真を投稿する",
    how: "ご自身で撮影した写真を、メールに添付してお送りください。登録は不要です。植物の種類を確認したうえで、お名前（ペンネーム可）を添えて掲載します。著作権は撮影者のもので、掲載の取り下げもいつでもできます。",
    write: "メールで投稿する",
    address: "直接送る場合：",
    terms: "写真の投稿について",
    termsHref: "/ja/image-license#contribute",
    subject: (label: string) => `写真の投稿：${label}`,
    body: (label: string, latin: string, url: string) => [
      "（写真を添付してください）",
      "",
      `植物と部位：${label}（${latin}）`,
      "掲載名（写真の下に表示・ペンネーム可）：",
      "撮影年月（任意）：",
      "撮影した市区町村（任意）：",
      "",
      "写真は私が撮影したもので、「写真の投稿について」の内容で Plant Atlas World に掲載されることに同意します。",
      `写真の投稿について：${SITE_URL}/ja/image-license#contribute`,
      `ページ：${url}`,
    ],
  },
} as const;

// 缺图处的投稿邀请：一句话 + 展开后的邮件入口。照片由站长确认后从本地后台上传。
export default function PhotoInvite({
  plant,
  lang,
  url,
  covered,
  external,
  name,
  partName,
}: {
  plant: Plant;
  lang: keyof typeof TEXT;
  url: string;
  covered: string[];
  external: string[];
  // 页面语言的植物名和部位名
  name: string;
  partName: (part: string) => string;
}) {
  const missing = missingPart(plant, covered, external);
  if (!missing || !isContactReady()) return null;

  const t = TEXT[lang];
  const part = partName(missing.part);
  const label = `${name}${lang === "ja" ? "の" : "的"}${part}`;
  const body = t.body(label, plant.nameLatin, url).join("\r\n");
  const mailto = `mailto:${about.contact}?subject=${encodeURIComponent(t.subject(label))}&body=${encodeURIComponent(body)}`;

  return (
    <PhotoInviteBox
      question={(missing.hasExternal ? t.external : t.missing)(name, part)}
      open={t.open}
      how={t.how}
      write={t.write}
      address={t.address}
      email={about.contact}
      terms={t.terms}
      termsHref={t.termsHref}
      mailto={mailto}
      params={{ plant: plant.slug, part: missing.part, lang }}
    />
  );
}

import type { Metadata } from "next";
import { pageLanguages } from "@/lib/i18n";
import Link from "next/link";
import AtlasLayout from "@/app/components/AtlasLayout";
import Breadcrumb from "@/app/components/Breadcrumb";
import JsonLd from "@/app/components/JsonLd";
import { about, isContactReady } from "@/data/about";
import { DEFAULT_PHOTO_AUTHOR, IMAGE_LICENSE_URL } from "@/lib/imageRights";
import { loadPhotos } from "@/lib/loadPhotos";
import { SITE_NAME } from "@/lib/structuredData";

const title = "图片授权｜Plant Atlas World 植物实拍图片使用说明";
const description =
  "Plant Atlas World 植物实拍图片的版权说明、免费引用规则和商业授权方式，可提供原始分辨率图片和指定物种、部位的拍摄。";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: IMAGE_LICENSE_URL,
    languages: pageLanguages({ zh: "/image-license", ja: "/ja/image-license", tw: "/zh-tw/image-license" }),
  },
};

export default function ImageLicensePage() {
  const photos = loadPhotos();
  const plantCount = new Set(photos.map((p) => p.plant)).size;
  const contactReady = isContactReady();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: IMAGE_LICENSE_URL,
    isPartOf: { "@type": "WebSite", name: SITE_NAME },
  };

  return (
    <AtlasLayout>
      <JsonLd data={jsonLd} />
      <Breadcrumb items={[{ name: "首页", href: "/" }, { name: "图片授权" }]} />

      <h1>图片授权</h1>
      <p>
        本站的植物照片除注明投稿人或外部来源的以外，均为实地拍摄，按叶片、花、果实、树皮、树形等部位整理，并标注了中文名、学名和识别特征。
        目前共有 {photos.length} 张实拍图，覆盖 {plantCount} 种植物，并在持续增加。
      </p>

      <h2>版权归属</h2>
      <p>
        除特别注明外，本站照片的版权归 {DEFAULT_PHOTO_AUTHOR} 所有，保留所有权利。
        每张图片文件中都写有作者、版权声明和本页地址（EXIF / IPTC 信息），转存后仍可查到来源。
      </p>
      <p>
        少数本站尚未拍到的植物，使用了 Wikimedia Commons 等网站以 CC0、CC BY、CC BY-SA 等许可公开的图片。这些图片的版权属于原作者，图片下方注明了作者、许可协议和来源，使用时请遵守原许可协议，不适用本页的规定。
      </p>

      <p>
        读者投稿的照片，版权归投稿人所有，照片下方注明了投稿人的署名。需要使用这些照片时请先联系我们，由我们征求投稿人同意，不适用下面的免费使用规则。
      </p>

      <h2>可以免费使用的情况</h2>
      <p>以下非商业用途可以直接使用网站上的图片，无需另行申请：</p>
      <ul>
        <li>个人学习、自然观察笔记</li>
        <li>学校课堂和非营利的科普活动</li>
        <li>非商业的个人博客、社交媒体分享</li>
      </ul>
      <p>使用时请遵守：</p>
      <ul>
        <li>
          注明出处并链接到图片所在页面，例如：<code>图片：{DEFAULT_PHOTO_AUTHOR}（plantatlasworld.com）</code>
        </li>
        <li>不要去掉或修改图片中的作者和版权信息</li>
        <li>不要将图片单独转售、上传到图库，或作为自己的作品发布</li>
      </ul>

      <h2>需要授权的情况</h2>
      <p>以下用途请先联系我们获得授权：</p>
      <ul>
        <li>商业网站、广告和营销材料</li>
        <li>书籍、杂志、教材等出版物</li>
        <li>App、软件、游戏和商品包装</li>
        <li>用于 AI 或机器学习的数据集（包括训练、评估）</li>
        <li>需要原始分辨率的图片（网站上为长边 1600 像素的压缩版本）</li>
      </ul>
      <p>
        除单张授权外，也可以提供成套的部位对比图片，或按需要拍摄指定物种、部位和季节的照片。
      </p>

      <h2>申请授权</h2>
      {contactReady ? (
        <p>
          请发送邮件至 <strong>{about.contact}</strong>，并说明：
        </p>
      ) : (
        <p>授权联系方式正在整理中，公布后会更新在本页。申请时请准备以下信息：</p>
      )}
      <ol>
        <li>图片所在页面的链接（可以有多张）</li>
        <li>用途，以及发布的媒介和范围（网站、印刷数量、地区等）</li>
        <li>使用期限，是否需要原始分辨率图片</li>
      </ol>

      {!contactReady && process.env.NODE_ENV !== "production" && (
        <p className="about-draft-note">
          草稿提示：在 <code>data/about.ts</code> 中填写 <code>contact</code>（联系邮箱）后，本页会显示联系方式。
        </p>
      )}

      {contactReady && (
        <>
          <h2 id="contribute">照片投稿</h2>
          <p>
            植物页上还缺的部位，欢迎用你拍的照片补上。把照片附在邮件里发到 <strong>{about.contact}</strong>
            ，写明植物名称和希望显示的署名（可用笔名）即可，拍摄年月和城市选填。
          </p>
          <ul>
            <li>请只投稿自己拍摄的照片，不要发送从网上下载的图片。</li>
            <li>版权仍归你。你授权本站免费在网站的植物页面上展示照片，并为展示调整尺寸、裁剪和压缩。</li>
            <li>照片下方会标明你的署名。未经你同意，不会用于其他用途，也不会转授权给他人。</li>
            <li>投稿没有稿酬。是否刊登由本站在确认植物种类和画质后决定，不一定全部采用。</li>
            <li>请避开人脸、车牌和门牌。刊登前会去除照片中的 GPS 位置，页面上最多写到城市。</li>
            <li>想撤下照片时，用投稿的邮箱来信即可，不需要说明理由。</li>
          </ul>
        </>
      )}

      <p className="meta">
        隐私和 Cookie 相关说明见
        <Link href="/privacy" className="link">
          隐私政策
        </Link>
        。
      </p>
    </AtlasLayout>
  );
}

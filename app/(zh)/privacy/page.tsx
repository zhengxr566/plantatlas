import type { Metadata } from "next";
import { pageLanguages } from "@/lib/i18n";
import Link from "next/link";
import AtlasLayout from "@/app/components/AtlasLayout";
import { about } from "@/data/about";

export const metadata: Metadata = {
  title: "隐私政策与图片版权｜Plant Atlas World",
  description: "Plant Atlas World 的隐私政策、Cookie 与广告说明以及图片版权声明。",
  alternates: {
    canonical: "https://plantatlasworld.com/privacy",
    languages: pageLanguages({ zh: "/privacy", ja: "/ja/privacy", tw: "/zh-tw/privacy" }),
  },
};

export default function PrivacyPage() {
  return (
    <AtlasLayout>
      <h1>隐私政策与图片版权</h1>

      <h2>收集的信息</h2>
      <p>
        Plant Atlas World（plantatlasworld.com）不要求注册，也不会主动收集姓名、邮箱等个人信息。
        服务器和统计工具可能会记录访问时间、页面地址、浏览器类型等匿名访问数据，用于改进网站内容。
      </p>

      <h2>标签建议</h2>
      <p>
        访客可以为图片建议补充或纠正识别标签，无需注册。我们会保存所选标签、可选的补充说明和提交时间，
        并保存经过单向哈希处理的 IP 地址（无法还原为原始 IP），仅用于限制频繁提交。
        建议经人工审核后才会显示在网站上，审核完成后即删除；请不要在补充说明中填写个人信息。
      </p>

      <h2>访问统计（Google Analytics）</h2>
      <p>
        本网站使用 Google Analytics 4 了解访问情况，例如浏览了哪些页面、站内搜索了哪些词、
        是否使用了谱系地图等。Google Analytics 会使用 Cookie 收集匿名的统计数据，
        不会收集姓名、邮箱等可以直接识别个人的信息。数据由 Google 处理，详见
        <a
          href="https://policies.google.com/technologies/partner-sites"
          className="link"
          rel="noopener"
        >
          Google 合作伙伴网站数据使用说明
        </a>
        。如果不希望被统计，可以安装
        <a href="https://tools.google.com/dlpage/gaoptout" className="link" rel="noopener">
          Google Analytics 停用浏览器插件
        </a>
        ，或在浏览器中禁用 Cookie。
      </p>

      <h2>Cookie 与广告</h2>
      <p>
        本网站使用 Google AdSense 展示广告。Google 及其合作伙伴可能使用 Cookie，
        根据您访问本网站和其他网站的记录投放广告。您可以在
        <a href="https://adssettings.google.com" className="link" rel="noopener">
          Google 广告设置
        </a>
        中关闭个性化广告，或访问
        <a href="https://www.aboutads.info" className="link" rel="noopener">
          aboutads.info
        </a>
        了解如何停用第三方 Cookie。关于 Google 如何使用数据，请参阅
        <a
          href="https://policies.google.com/technologies/partner-sites"
          className="link"
          rel="noopener"
        >
          Google 合作伙伴网站数据使用说明
        </a>
        。
      </p>

      <h2>地图</h2>
      <p>
        名树地图、行道树地图和文章中的位置地图使用
        <a href="https://www.openstreetmap.org/copyright" className="link" rel="noopener">
          OpenStreetMap
        </a>
        的地图图块。显示地图时，浏览器会直接向 OpenStreetMap 的服务器请求图块，对方会收到您的 IP 地址等访问信息，
        处理方式见
        <a href="https://osmfoundation.org/wiki/Privacy_Policy" className="link" rel="noopener">
          OpenStreetMap 基金会隐私政策
        </a>
        。本网站不在地图中记录您的位置。
      </p>

      <h2>照片中的个人信息</h2>
      <p>
        本站照片拍摄于公园、街道等公共场所，以植物为主体。若照片中出现可识别的人脸、车牌等个人信息，
        会在发布前做马赛克处理；照片文件中的 GPS 位置等拍摄信息也会在上传时去除。
        如果您认为某张照片涉及您的个人信息，请通过下方邮箱联系，我们会尽快处理或删除。
      </p>
      <h2>照片投稿</h2>
      <p>
        通过邮件投稿照片时，我们会收到您的邮箱地址、署名、照片及其中的拍摄信息。这些信息只用于确认植物种类、刊登照片和与您联系，
        公开的只有照片、署名，以及您填写的拍摄年月和城市。照片刊登期间会保留投稿邮件作为授权记录；您要求撤下照片时，会同时删除照片和邮件。
        未采用的投稿在确认后删除。
      </p>
      <h2 id="image-license">图片版权</h2>
      <p>
        除特别注明外，本站植物照片均为 Plant Atlas World 实拍，版权归作者所有。
        免费引用的规则和商业授权方式见
        <Link href="/image-license" className="link">
          图片授权
        </Link>
        。
      </p>

      <h2>联系我们</h2>
      <p>
        关于本政策、个人信息或图片的问题，请发送邮件至 <strong>{about.contact}</strong>。
      </p>
      <h2>政策更新</h2>
      <p>本政策可能会随网站功能调整而更新，更新后将在本页面发布。</p>
      <p className="meta">最后更新：2026 年 12 月 31 日</p>
    </AtlasLayout>
  );
}

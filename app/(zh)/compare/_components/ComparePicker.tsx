import ComparePickerForm from "@/app/(zh)/compare/_components/ComparePickerForm";
import { loadComparePlants } from "@/lib/showcase";

// 任选两种植物生成对比页：把可选植物的名称和分类交给客户端表单
export default function ComparePicker({ a = "", b = "" }: { a?: string; b?: string }) {
  const plants = loadComparePlants()
    .map((p) => ({
      slug: p.slug,
      name: p.nameCn,
      latin: p.nameLatin,
      aliases: p.aliases,
      family: p.family,
      genus: p.genus,
      habit: p.habit ?? "",
    }))
    .sort(
      (x, y) =>
        x.family.localeCompare(y.family, "zh-CN") ||
        x.genus.localeCompare(y.genus, "zh-CN") ||
        x.name.localeCompare(y.name, "zh-CN"),
    );
  return <ComparePickerForm key={`${a}|${b}`} plants={plants} a={a} b={b} />;
}

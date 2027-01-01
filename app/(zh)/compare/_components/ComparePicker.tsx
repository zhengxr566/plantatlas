import { loadComparePlants } from "@/lib/showcase";

// 任选两种植物生成对比页。普通的 GET 表单，不需要 JavaScript；按科分组，方便在下拉框里查找。
export default function ComparePicker({ a = "", b = "" }: { a?: string; b?: string }) {
  const families = new Map<string, { slug: string; name: string }[]>();
  loadComparePlants().forEach((p) => {
    const list = families.get(p.family) ?? [];
    list.push({ slug: p.slug, name: p.nameCn });
    families.set(p.family, list);
  });
  const groups = [...families].sort(([x], [y]) => x.localeCompare(y, "zh-CN"));

  const select = (name: "a" | "b", label: string, value: string) => (
    <label>
      {label}
      <select key={value} name={name} defaultValue={value} required>
        <option value="" disabled>
          请选择
        </option>
        {groups.map(([family, plants]) => (
          <optgroup key={family} label={family}>
            {plants.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );

  return (
    <form action="/compare/custom" method="get" className="compare-picker">
      {select("a", "第一种植物", a)}
      {select("b", "第二种植物", b)}
      <button type="submit">开始对比</button>
    </form>
  );
}

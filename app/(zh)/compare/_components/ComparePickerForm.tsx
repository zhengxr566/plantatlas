"use client";

import { useId, useRef, useState } from "react";

export type PickerPlant = {
  slug: string;
  name: string;
  latin: string;
  aliases: string[];
  family: string;
  genus: string;
  habit: string;
};

// 生长类型的筛选项：habit 是自由文本（如“落叶灌木或小乔木”），包含全部关键字即算符合
const HABITS: { label: string; words: string[] }[] = [
  { label: "落叶乔木", words: ["落叶", "乔木"] },
  { label: "常绿乔木", words: ["常绿", "乔木"] },
  { label: "落叶灌木", words: ["落叶", "灌木"] },
  { label: "常绿灌木", words: ["常绿", "灌木"] },
  { label: "藤本", words: ["藤本"] },
  { label: "草本", words: ["草本"] },
];

const hasHabit = (p: PickerPlant, label: string) =>
  HABITS.find((h) => h.label === label)?.words.every((w) => p.habit.includes(w)) ?? true;

const unique = (values: string[]) => [...new Set(values)];

// 匹配程度，数字越小越靠前；-1 表示不匹配
function score(p: PickerPlant, q: string) {
  const name = p.name.toLowerCase();
  const aliases = p.aliases.map((a) => a.toLowerCase());
  if (name === q) return 0;
  if (aliases.includes(q)) return 1;
  if (name.startsWith(q)) return 2;
  if (name.includes(q)) return 3;
  if (aliases.some((a) => a.includes(q))) return 4;
  if (p.genus.includes(q) || p.family.includes(q)) return 5;
  if (p.latin.toLowerCase().includes(q)) return 6;
  return -1;
}

type Group = { title: string; plants: PickerPlant[] };

function PlantField({
  label,
  name,
  plants,
  value,
  other,
  onChange,
}: {
  label: string;
  name: string;
  plants: PickerPlant[];
  value?: PickerPlant;
  // 另一边已选的植物：不再列出，并把它的同属、同科植物排在最前面
  other?: PickerPlant;
  onChange: (plant?: PickerPlant) => void;
}) {
  const id = useId();
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState(value?.name ?? "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [family, setFamily] = useState("");
  const [genus, setGenus] = useState("");
  const [habit, setHabit] = useState("");

  const families = unique(plants.map((p) => p.family));
  const genera = unique(plants.filter((p) => !family || p.family === family).map((p) => p.genus)).sort((x, y) =>
    x.localeCompare(y, "zh-CN"),
  );
  const habits = HABITS.filter((h) => plants.some((p) => hasHabit(p, h.label)));

  // 已选定时输入框里是植物名，不当作搜索词，打开后仍列出全部可选植物
  const q = value ? "" : text.trim().toLowerCase();
  const pool = plants.filter(
    (p) =>
      p.slug !== other?.slug &&
      (!family || p.family === family) &&
      (!genus || p.genus === genus) &&
      (!habit || hasHabit(p, habit)),
  );

  let groups: Group[];
  if (q) {
    const found = pool
      .map((p) => ({ p, s: score(p, q) }))
      .filter((r) => r.s >= 0)
      .sort((x, y) => x.s - y.s)
      .map((r) => r.p);
    groups = found.length ? [{ title: "", plants: found }] : [];
  } else {
    const near = other ? pool.filter((p) => p.family === other.family) : [];
    near.sort((x, y) => Number(y.genus === other?.genus) - Number(x.genus === other?.genus));
    const rest = pool.filter((p) => !near.includes(p));
    groups = [
      ...(near.length ? [{ title: `与${other?.name}同科`, plants: near }] : []),
      ...unique(rest.map((p) => p.family)).map((f) => ({ title: f, plants: rest.filter((p) => p.family === f) })),
    ];
  }
  const options = groups.flatMap((g) => g.plants);

  function pick(plant: PickerPlant) {
    onChange(plant);
    setText(plant.name);
    setOpen(false);
  }

  function filter(apply: () => void) {
    apply();
    onChange(undefined);
    setText("");
    setActive(0);
    setOpen(true);
  }

  function clear() {
    onChange(undefined);
    setText("");
    setFamily("");
    setGenus("");
    setHabit("");
    setActive(0);
    inputRef.current?.focus();
    setOpen(true);
  }

  function move(step: number) {
    if (!open) {
      setOpen(true);
      return;
    }
    const next = Math.max(0, Math.min(active + step, options.length - 1));
    setActive(next);
    listRef.current?.querySelectorAll('[role="option"]')[next]?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div
      className="compare-field"
      ref={boxRef}
      onBlur={(e) => {
        if (boxRef.current?.contains(e.relatedTarget)) return;
        setOpen(false);
        // 输入了完整的名称或别名但没有点选：直接采用
        if (!value && q && options[0] && score(options[0], q) <= 1) pick(options[0]);
      }}
    >
      <label className="compare-field-label" htmlFor={`${id}-input`}>
        {label}
      </label>
      <div className="compare-filters">
        <select
          aria-label={`${label}：按科筛选`}
          value={family}
          onChange={(e) =>
            filter(() => {
              setFamily(e.target.value);
              setGenus("");
            })
          }
        >
          <option value="">选科</option>
          {families.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
        <select
          aria-label={`${label}：按属筛选`}
          value={genus}
          onChange={(e) => filter(() => setGenus(e.target.value))}
        >
          <option value="">选属</option>
          {genera.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
        <select
          aria-label={`${label}：按生长类型筛选`}
          value={habit}
          onChange={(e) => filter(() => setHabit(e.target.value))}
        >
          <option value="">选类型</option>
          {habits.map((h) => (
            <option key={h.label}>{h.label}</option>
          ))}
        </select>
      </div>
      <div className="compare-input">
        <input type="hidden" name={name} value={value?.slug ?? ""} />
        <input
          id={`${id}-input`}
          ref={inputRef}
          type="text"
          value={text}
          placeholder="植物名、学名或科属"
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open && options[active] ? `${id}-${options[active].slug}` : undefined}
          onChange={(e) => {
            setText(e.target.value);
            onChange(undefined);
            setActive(0);
            setOpen(true);
          }}
          onFocus={(e) => {
            e.target.select();
            setActive(0);
            setOpen(true);
          }}
          onClick={() => setOpen(true)}
          onKeyDown={(e) => {
            // 中文输入法选字时的回车和方向键不处理
            if (e.nativeEvent.isComposing) return;
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              move(e.key === "ArrowDown" ? 1 : -1);
            } else if (e.key === "Enter" && open) {
              e.preventDefault();
              if (options[active]) pick(options[active]);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
        />
        {(text || family || genus || habit) && (
          <button type="button" className="compare-clear" aria-label={`清除${label}`} onClick={clear}>
            ×
          </button>
        )}
        {open && (
          <div
            id={`${id}-list`}
            ref={listRef}
            className="compare-options"
            role="listbox"
            aria-label={label}
            // 点选项或拖滚动条时不让输入框失去焦点
            onMouseDown={(e) => e.preventDefault()}
          >
            {options.length === 0 && (
              <p className="compare-options-empty">
                没有找到符合条件的植物{family || genus || habit ? "，可以放宽上面的筛选条件" : ""}
              </p>
            )}
            {groups.map((g) => (
              <div key={g.title} role="group" aria-label={g.title || undefined}>
                {g.title && <div className="compare-options-title">{g.title}</div>}
                {g.plants.map((p) => {
                  const alias = q && !p.name.toLowerCase().includes(q) && p.aliases.find((a) => a.toLowerCase().includes(q));
                  const on = options[active] === p;
                  return (
                    <div
                      key={p.slug}
                      id={`${id}-${p.slug}`}
                      role="option"
                      aria-selected={p === value}
                      className={on ? "compare-option compare-option-on" : "compare-option"}
                      onMouseMove={() => setActive(options.indexOf(p))}
                      onClick={() => pick(p)}
                    >
                      <strong>{p.name}</strong>
                      <span>
                        {alias ? `又名${alias} · ` : ""}
                        {p.family} · {p.genus} · <i>{p.latin}</i>
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
      <p className="compare-picked">
        {value ? (
          <>
            已选：{value.family} · {value.genus} · {value.habit}
          </>
        ) : (
          `共 ${options.length} 种可选`
        )}
      </p>
    </div>
  );
}

export default function ComparePickerForm({ plants, a, b }: { plants: PickerPlant[]; a: string; b: string }) {
  const find = (slug: string) => plants.find((p) => p.slug === slug);
  const [plantA, setPlantA] = useState(find(a));
  const [plantB, setPlantB] = useState(find(b === a ? "" : b));
  const ready = Boolean(plantA && plantB);

  return (
    <form action="/compare/custom" method="get" className="compare-picker">
      <PlantField label="第一种植物" name="a" plants={plants} value={plantA} other={plantB} onChange={setPlantA} />
      <PlantField label="第二种植物" name="b" plants={plants} value={plantB} other={plantA} onChange={setPlantB} />
      <button type="submit" className="compare-submit" disabled={!ready}>
        {ready ? `对比${plantA?.name}和${plantB?.name}` : "选好两种植物后开始对比"}
      </button>
    </form>
  );
}

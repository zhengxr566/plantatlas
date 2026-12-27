// 天数（1 月 1 日为 0，负数为前一年）→ “3月24日”，中文和日语写法相同。
// 单独一个文件，避免浏览器端组件把全部观测数据打包进去。
export function formatDay(day: number) {
  const d = new Date(Date.UTC(2001, 0, 1 + Math.round(day)));
  return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日`;
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Header from "./Header";
import type { SearchEntry } from "./SiteSearch";
import { SidebarContext } from "./sidebarContext";
import { isAboutReady } from "@/data/about";

// 页面外框（客户端）：负责侧栏宽度拖拽和手机上的侧栏抽屉。侧栏内容由服务端的 AtlasLayout 传入。
export default function AtlasShell({
  sidebar,
  searchEntries,
  wide = false,
  children,
}: {
  sidebar: React.ReactNode;
  searchEntries: SearchEntry[];
  wide?: boolean;
  children: React.ReactNode;
}) {
  const [sidebarWidth, setSidebarWidth] = useState(232);
  const [menuOpen, setMenuOpen] = useState(false);

  // 切换页面时自动关闭抽屉
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  function startResize(e: React.MouseEvent<HTMLDivElement>) {
    e.preventDefault();

    const startX = e.clientX;
    const startWidth = sidebarWidth;

    function onMouseMove(event: MouseEvent) {
      const delta = event.clientX - startX;
      const nextWidth = Math.min(Math.max(startWidth + delta, 200), 560);
      setSidebarWidth(nextWidth);
    }

    function onMouseUp() {
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    }

    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  }

  return (
    <SidebarContext.Provider value={{ open: menuOpen, setOpen: setMenuOpen }}>
      <Header
        searchEntries={searchEntries}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((v) => !v)}
      />
      {menuOpen && (
        <div className="drawer-backdrop" aria-hidden="true" onClick={() => setMenuOpen(false)} />
      )}

      <main className={wide ? "page page-wide" : "page"}>
        <div
          className="atlas-layout"
          // 窄屏布局由 globals.css 的媒体查询处理，不在 JS 里判断屏幕宽度，
          // 避免服务端渲染和客户端首次渲染不一致导致的布局跳动（CLS）
          style={{ gridTemplateColumns: `${sidebarWidth}px minmax(0, 1fr)` }}
        >
          {/* 左侧 */}
          <div className="sidebar-shell">
            {sidebar}

            <div
              className="resize-handle"
              onMouseDown={startResize}
              role="separator"
              aria-orientation="vertical"
            />
          </div>

          {/* 右侧 */}
          <article className="document-panel">{children}</article>
        </div>
      </main>

      <footer className="site-footer">
        <Link href="/compare">植物对比</Link>
        <span>·</span>
        <Link href="/lineage">谱系地图</Link>
        <span>·</span>
        <Link href="/articles">文章</Link>
        <span>·</span>
        <Link href="/trees">名树地图</Link>
        <span>·</span>
        <Link href="/street-trees">行道树地图</Link>
        <span>·</span>
        <Link href="/bloom-calendar">花期日历</Link>
        <span>·</span>
        <Link href="/image-license">图片授权</Link>
        <span>·</span>
        <Link href="/privacy">隐私政策</Link>
        {isAboutReady() && (
          <>
            <span>·</span>
            <Link href="/about">关于本站</Link>
            <span>·</span>
            <Link href="/about#links">友情链接</Link>
          </>
        )}
        <span>·</span>
        <Link href="/ja" hrefLang="ja" lang="ja">
          日本語
        </Link>
        <span>·</span>
        <Link href="/zh-tw" hrefLang="zh-TW" lang="zh-Hant-TW">
          繁體中文
        </Link>
      </footer>
    </SidebarContext.Provider>
  );
}
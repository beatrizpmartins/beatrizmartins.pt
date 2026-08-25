"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

const baseClass =
  "font-mono text-[10px] tracking-[0.12em] uppercase px-[13px] py-[7px] rounded-full border-0 cursor-pointer leading-none bg-transparent text-muted-3";
const activeClass =
  "font-mono text-[10px] tracking-[0.12em] uppercase px-[13px] py-[7px] rounded-full border-0 cursor-pointer leading-none bg-text text-bg";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    let t: Theme = "dark";
    try {
      t = (localStorage.getItem("bm-theme") as Theme) || "dark";
    } catch {
      // ignore — localStorage unavailable
    }
    // Reading the saved theme requires the browser; this sync-on-mount is
    // the intended way to pick it up without a server/client mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(t);
  }, []);

  function set(t: Theme) {
    try {
      localStorage.setItem("bm-theme", t);
    } catch {
      // ignore — localStorage unavailable
    }
    document.documentElement.setAttribute("data-theme", t);
    setTheme(t);
  }

  const dark = theme !== "light";

  return (
    <div className="flex items-center gap-[2px] p-[3px] border border-border-2 rounded-full">
      <button onClick={() => set("dark")} className={dark ? activeClass : baseClass}>
        Dark
      </button>
      <button onClick={() => set("light")} className={dark ? baseClass : activeClass}>
        Light
      </button>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

function currentIsDark() {
  const explicit = document.documentElement.dataset.theme;
  if (explicit) return explicit === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function ThemeToggle() {
  const [dark, setDark] = useState(null);

  useEffect(() => {
    setDark(currentIsDark());
  }, []);

  function toggle() {
    const next = !currentIsDark();
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch (e) {}
    setDark(next);
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label="Switch colour theme"
    >
      {dark === null ? (
  "Theme"
) : dark ? (
  <i className="fa-solid fa-umbrella-beach" aria-hidden="true"></i>
) : (
  <i className="fa-solid fa-mountain" aria-hidden="true"></i>
)}
      {/* {dark === null ? "Theme" : dark ? "<i class=\"fa-solid fa-umbrella-beach\"></i>" : "Dark mode"} */}
    </button>
  );
}

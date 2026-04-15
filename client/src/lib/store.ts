import { useState, useEffect, useCallback } from "react";

type Theme = "light" | "dark";
type FontSize = "small" | "medium" | "large";
type SearchFilter = "iranian" | "all";

interface Settings {
  theme: Theme;
  fontSize: FontSize;
  searchFilter: SearchFilter;
}

const SETTINGS_KEY = "app-settings";

function getDefaultSettings(): Settings {
  return { theme: "light", fontSize: "medium", searchFilter: "all" };
}

function loadSettings(): Settings {
  if (typeof window === "undefined") return getDefaultSettings();
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) return { ...getDefaultSettings(), ...JSON.parse(raw) };
  } catch {}
  return getDefaultSettings();
}

function saveSettings(s: Settings) {
  if (typeof window === "undefined") return;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}

function applyTheme(theme: Theme) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function applyFontSize(fs: FontSize) {
  if (typeof document === "undefined") return;
  const map = { small: "14px", medium: "16px", large: "18px" };
  document.documentElement.style.fontSize = map[fs];
}

export function useSettings() {
  const [settings, setSettingsState] = useState<Settings>(getDefaultSettings);

  useEffect(() => {
    const s = loadSettings();
    setSettingsState(s);
    applyTheme(s.theme);
    applyFontSize(s.fontSize);
  }, []);

  const setSettings = useCallback((partial: Partial<Settings>) => {
    setSettingsState((prev) => {
      const next = { ...prev, ...partial };
      saveSettings(next);
      if (partial.theme) applyTheme(next.theme);
      if (partial.fontSize) applyFontSize(next.fontSize);
      return next;
    });
  }, []);

  return { settings, setSettings, loadSettings };
}

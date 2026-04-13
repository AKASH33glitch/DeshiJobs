import { en } from "./en";
import { bn } from "./bn";
import { useAppStore } from "@/lib/store";
import type { Language } from "@/types";

const translations = { en, bn } as const;

export function useTranslation() {
  const language = useAppStore((s) => s.language);
  const t = translations[language];
  return { t, language };
}

export function getTranslation(lang: Language) {
  return translations[lang];
}

export type TranslationKeys = typeof en;

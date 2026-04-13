import { create } from "zustand";
import type { Language, SearchFilters } from "@/types";

interface AppState {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;

  searchFilters: SearchFilters;
  setSearchFilters: (filters: Partial<SearchFilters>) => void;
  resetSearchFilters: () => void;

  isLoginModalOpen: boolean;
  setLoginModalOpen: (open: boolean) => void;

  isSignupModalOpen: boolean;
  setSignupModalOpen: (open: boolean) => void;

  selectedJobId: string | null;
  setSelectedJobId: (id: string | null) => void;

  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const defaultFilters: SearchFilters = {
  keyword: "",
  location: "",
  category: "",
  experience: "",
};

export const useAppStore = create<AppState>((set) => ({
  language: "en",
  setLanguage: (lang) => set({ language: lang }),
  toggleLanguage: () =>
    set((state) => ({ language: state.language === "en" ? "bn" : "en" })),

  searchFilters: { ...defaultFilters },
  setSearchFilters: (filters) =>
    set((state) => ({
      searchFilters: { ...state.searchFilters, ...filters },
    })),
  resetSearchFilters: () => set({ searchFilters: { ...defaultFilters } }),

  isLoginModalOpen: false,
  setLoginModalOpen: (open) => set({ isLoginModalOpen: open }),

  isSignupModalOpen: false,
  setSignupModalOpen: (open) => set({ isSignupModalOpen: open }),

  selectedJobId: null,
  setSelectedJobId: (id) => set({ selectedJobId: id }),

  isMobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
}));

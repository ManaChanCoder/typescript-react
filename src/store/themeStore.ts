import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ITheme {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const themeStore = create<ITheme>()(
  persist<ITheme>(
    (set) => ({
      theme: "light",
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "light" ? "dark" : "light",
        })),
    }),
    {
      name: "theme-storage",
    }
  )
);

export default themeStore;

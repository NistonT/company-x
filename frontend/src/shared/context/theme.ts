import { TTheme } from "@/shared/model/types/base";
import { createContext } from "react";

interface IThemeContextType {
  theme: TTheme;
  toggle: () => void;
}

export const ThemeContext = createContext<IThemeContextType | null>(null);

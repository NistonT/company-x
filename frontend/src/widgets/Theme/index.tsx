import { ThemeContext } from "@/shared/context/theme";
import { PropsWithChildren } from "react";
import { useTheme } from "./hook/useTheme";

export const Theme = ({ children }: PropsWithChildren) => {
  const { theme, toggle } = useTheme();

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
};

import { Theme } from "@/widgets";
import { PropsWithChildren } from "react";

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  return <Theme>{children}</Theme>;
};

import { PropsWithChildren } from "react";

export const HeaderMedium = ({ children }: PropsWithChildren) => {
  return <h2 className="text-xl sm:text-2xl font-bold text-gray-950 dark:text-white transition-colors">{children}</h2>;
};

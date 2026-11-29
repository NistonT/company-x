import { useTheme } from "@/shared/hook/useTheme";
import { Moon, Sun } from "lucide-react";
import { m } from "motion/react";

export const Toggle = () => {
  const { theme, toggle } = useTheme();

  return (
    <m.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggle}
      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      aria-label="Переключить тему"
    >
      {theme === "light" ? <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" /> : <Sun className="w-5 h-5 text-yellow-400" />}
    </m.button>
  );
};

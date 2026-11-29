import { navItems } from "@/shared/consts/navigation";
import { Toggle } from "@/shared/ui";
import { m } from "motion/react";
import { useLocation } from "react-router";
import { Logo, NavLink } from "./ui";

export const Header = () => {
  const location = useLocation();

  return (
    <m.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm"
    >
      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <Logo />
        <nav className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            const Icon = item.icon;

            return (
              <NavLink key={item.label} to={item.to} isActive={isActive} icon={Icon}>
                {item.label}
              </NavLink>
            );
          })}
        </nav>
        <Toggle />
      </div>
    </m.header>
  );
};

import { LucideIcon } from "lucide-react";
import { m } from "motion/react";
import { Link } from "react-router";
import type { INavItems } from "../constants/navlinks";

type Props = {
  item: INavItems;
  index: number;
  Icon: LucideIcon;
};

export const CardLink = ({ item, index, Icon }: Props) => {
  return (
    <m.div key={item.to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1, duration: 0.5 }}>
      <Link
        to={item.to}
        className={`block bg-linear-to-br ${item.color} ${item.hoverColor} rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-xl sm:shadow-2xl hover:shadow-2xl sm:hover:shadow-3xl transform hover:scale-105 transition-all duration-300 group`}
      >
        <div className="flex flex-col items-center gap-3 sm:gap-4">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 dark:bg-black/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white dark:text-white" />
          </div>
          <div className="text-center">
            <h3 className="text-lg sm:text-2xl font-bold mb-1 sm:mb-2 text-white">{item.label}</h3>
            <p className="text-xs sm:text-sm text-white/80 dark:text-white/70">{item.description}</p>
          </div>
        </div>
      </Link>
    </m.div>
  );
};

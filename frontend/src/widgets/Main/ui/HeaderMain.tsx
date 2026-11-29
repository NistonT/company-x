import { m } from "motion/react";
import { CardLink } from ".";
import { navItems } from "../constants/navlinks";

export const HeaderMain = () => {
  return (
    <div className="bg-linear-to-br from-gray-600 via-gray-600 to-gray-700 dark:from-gray-800 dark:via-gray-900 dark:to-gray-950 text-white py-12 sm:py-20 px-4 sm:px-6">
      <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-6xl mx-auto text-center">
        <h1 className="text-3xl sm:text-5xl font-bold mb-3 sm:mb-4 px-2">Система управления персоналом</h1>
        <p className="text-base sm:text-xl text-blue-100 dark:text-blue-200 mb-8 sm:mb-12 px-2">
          Управляйте сотрудниками, подразделениями и отчетами в одном месте
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return <CardLink key={item.to} item={item} index={index} Icon={Icon} />;
          })}
        </div>
      </m.div>
    </div>
  );
};

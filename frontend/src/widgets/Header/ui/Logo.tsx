import { NAME_SITE } from "@/shared/consts/constants";
import { pageRouter } from "@/shared/consts/page-router";
import { Building2 } from "lucide-react";
import { m } from "motion/react";
import { Link } from "react-router";

export const Logo = () => {
  return (
    <Link to={pageRouter.HOME} className="flex items-center gap-2 group">
      <m.div
        whileHover={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
        className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-linear-to-br from-gray-950 to-gray-900 flex items-center justify-center shadow-md"
      >
        <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
      </m.div>
      <span className="hidden sm:inline text-lg font-bold text-gray-700 group-hover:text-gray-900 transition-colors">{NAME_SITE}</span>
    </Link>
  );
};

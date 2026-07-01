import { RiInfinityLine } from "@remixicon/react";
import { Link, type LinkProps } from "react-router";
import { cn } from "~/shared/lib/utils";

const AppLogo = ({ className }: Partial<LinkProps>) => {
  return (
    <Link
      to="/"
      className={cn(
        "flex items-center justify-start gap-x-2 font-sans [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    >
      <RiInfinityLine />
      Infinity Inc.
    </Link>
  );
};

export default AppLogo;

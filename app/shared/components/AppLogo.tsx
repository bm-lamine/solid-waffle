import { InfinityIcon } from "@phosphor-icons/react";
import { Link } from "react-router";
import { buttonVariants } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

export function AppLogo() {
  return (
    <Link
      to={"/"}
      className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
    >
      <InfinityIcon />
      Infinity Inc.
    </Link>
  );
}

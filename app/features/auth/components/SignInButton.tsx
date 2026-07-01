import { RiLoginBoxLine } from "@remixicon/react";
import { Link } from "react-router";
import { buttonVariants } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

const SignInButton = () => {
  return (
    <Link to={"/auth/sign-in"} className={cn(buttonVariants())}>
      <RiLoginBoxLine />
      Sign In
    </Link>
  );
};

export default SignInButton;

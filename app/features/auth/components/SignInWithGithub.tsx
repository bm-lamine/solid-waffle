import { RiGithubFill } from "@remixicon/react";
import { useId } from "react";
import { Button } from "~/shared/components/ui/button";
import { authClient } from "~/utils/auth/client";

export function SignInWithGithub() {
  const id = useId();

  const onClick = async () => {
    const { error } = await authClient.signIn.social({
      provider: "github",
      newUserCallbackURL: "/welcome",
      callbackURL: "/dashboard",
    });

    if (error) {
      alert(error.message);
      return;
    }
  };

  return (
    <Button id={id} onClick={onClick} variant="outline" type="button">
      <RiGithubFill />
      Sign in with Github
    </Button>
  );
}

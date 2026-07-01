import { GoogleLogoIcon } from "@phosphor-icons/react";
import { useId } from "react";
import { Button } from "~/shared/components/ui/button";
import { authClient } from "~/utils/auth/client";

export function SignInWithGoogle() {
  const id = useId();

  const onClick = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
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
      <GoogleLogoIcon />
      Login with Google
    </Button>
  );
}

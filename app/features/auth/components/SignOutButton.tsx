import { useId } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "~/shared/components/ui/button";
import { authClient } from "~/utils/auth/client";

export function SignOutButton() {
  const id = useId();
  const navigate = useNavigate();

  const onClick = async () => {
    const { data, error } = await authClient.signOut();

    if (error) {
      toast.error("Failed to sign out");
      throw error;
    }

    if (data.success) {
      navigate("/auth/sign-in");
      toast.success("Signed out successfully");
    }
  };

  return (
    <Button id={id} onClick={onClick} variant={"destructive"}>
      Sign Out
    </Button>
  );
}

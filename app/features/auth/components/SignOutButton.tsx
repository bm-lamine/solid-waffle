import { RiLogoutBoxLine } from "@remixicon/react";
import { useId } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "~/shared/components/ui/button";
import { authClient } from "~/utils/auth/client";

const SignOutButton = () => {
  const id = useId();
  const navigate = useNavigate();

  const onClick = async () => {
    const { data, error } = await authClient.signOut();

    if (error) {
      toast.error("Failed to sign out");
      throw error;
    }

    if (data.success) {
      navigate("/auth/sign-in", { replace: true });
      toast.success("Signed out successfully");
    }
  };

  return (
    <Button id={id} onClick={onClick} variant={"destructive"}>
      <RiLogoutBoxLine />
      Sign Out
    </Button>
  );
};

export default SignOutButton;

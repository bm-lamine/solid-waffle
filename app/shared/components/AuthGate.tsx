import { authClient } from "~/utils/auth/client";

export default function AuthGate({ auth, guest, pending }: Props) {
  const { data, error, isPending } = authClient.useSession();
  if (isPending) return pending;
  if (error) throw error;
  if (data) return auth;
  return guest;
}

type Props = {
  auth: React.ReactNode;
  guest: React.ReactNode;
  pending?: React.ReactNode;
};

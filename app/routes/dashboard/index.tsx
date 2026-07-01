import { redirect } from "react-router";
import { SignOutButton } from "~/features/auth/components/SignOutButton";
import { auth } from "~/utils/auth/server";
import type { Route } from "./+types";

export async function loader({ request }: Route.LoaderArgs) {
  const ctx = await auth.api.getSession({ headers: request.headers });
  if (!ctx) return redirect("/auth/sign-in");
  return ctx;
}

export default function DashboardRoute() {
  return (
    <div className="min-h-svh flex items-center justify-center flex-col gap-6">
      <p>dashboard page</p>
      <SignOutButton />
    </div>
  );
}

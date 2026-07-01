import { redirect } from "react-router";
import SignInForm from "~/features/auth/components/SignInForm";
import { AppLogo } from "~/shared/components/AppLogo";
import { auth } from "~/utils/auth/server";
import type { Route } from "./+types/sign-in";

export async function loader({ request }: Route.LoaderArgs) {
  const ctx = await auth.api.getSession({ headers: request.headers });
  if (ctx) return redirect("/");
}

export default function SignInRoute() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <AppLogo />
        <SignInForm />
      </div>
    </div>
  );
}

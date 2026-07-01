import { Suspense } from "react";
import SignInForm from "~/features/auth/components/SignInForm";
import { AppLogo } from "~/shared/components/AppLogo";

export default function SignInRoute() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <AppLogo />

        <Suspense>
          <SignInForm />
        </Suspense>
      </div>
    </div>
  );
}

import type React from "react";
import SignInButton from "~/features/auth/components/SignInButton";
import SignOutButton from "~/features/auth/components/SignOutButton";
import { cn } from "~/shared/lib/utils";
import AppLogo from "./AppLogo";
import AuthGate from "./AuthGate";

interface NavbarActions {
  onAuth: React.ComponentType[];
  onGuest: React.ComponentType[];
}

interface NavbarMenuItem {
  title: string;
  to: string;
  description: string;
}

interface NavbarProps extends React.ComponentProps<"div"> {
  actions: NavbarActions;
  menuItems: NavbarMenuItem[];
}

const defaultProps = {
  actions: {
    onAuth: [SignOutButton],
    onGuest: [SignInButton],
  },
  menuItems: [],
} satisfies NavbarProps;

export default function Navbar(props: NavbarProps) {
  const { actions, className } = {
    ...props,
    ...defaultProps,
  };

  return (
    <div className={cn("p-4 sm:p-6", className)}>
      <div className="container mx-auto flex items-center justify-between">
        <AppLogo />

        {actions && (
          <AuthGate
            auth={
              <div className="flex gap-x-4 items-center">
                {actions.onAuth &&
                  actions.onAuth.map((Action, i) => (
                    <Action key={`onAuthAction-${i}`} />
                  ))}
              </div>
            }
            guest={
              <div className="flex gap-x-4 items-center">
                {actions.onGuest &&
                  actions.onGuest.map((Action, i) => (
                    <Action key={`onGuestAction-${i}`} />
                  ))}
              </div>
            }
          />
        )}
      </div>
    </div>
  );
}

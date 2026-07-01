import AuthGate from "~/shared/components/AuthGate";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center flex-col gap-6">
      <p>my simple react router app</p>

      <AuthGate
        auth={<p>You are authenticated</p>}
        guest={<p>You are not authenticated</p>}
        pending={<p>Loading...</p>}
      />
    </div>
  );
}

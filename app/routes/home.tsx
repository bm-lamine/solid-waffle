import Hero from "~/shared/components/Hero";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="min-h-svh flex items-center justify-center flex-col gap-6">
      <Hero />
    </div>
  );
}

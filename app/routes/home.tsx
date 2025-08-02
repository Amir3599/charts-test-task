import HomePageContent from "~/views/home/HomePageContent";
import type { Route } from "./+types/home";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Charts App" },
    { name: "description", content: "Welcome to React Router Charts App" },
  ];
}

export default function Home() {
  return <HomePageContent />
}

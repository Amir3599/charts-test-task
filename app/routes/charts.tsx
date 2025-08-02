import type { Route } from "../+types/root";
import ChartsPageContent from "~/views/charts/ChartsPageContent";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Charts" },
    { name: "description", content: "Charts visualization with D3.js" },
  ];
}

export default function Charts() {
  return <ChartsPageContent />
}

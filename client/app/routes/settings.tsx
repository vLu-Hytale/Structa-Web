import type { Route } from "./+types/home";
import SettingsPage from "~/pages/settings/settings";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Settings" },
    { name: "description", content: "Welcome to Settings!" },
  ];
}

export default function Settings() {
  return <SettingsPage />;
}

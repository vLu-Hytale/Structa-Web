import type { Route } from "./+types/home";
import EditorPage from "~/pages/editor/editor";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Main Editor" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Editor() {
  return <EditorPage />;
}

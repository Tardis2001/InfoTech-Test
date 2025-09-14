import type { Route } from "./+types/register";
import UsersPage from "../pages/users";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard Admin" },
    {
      name: "description",
      content: "Dashboard para o admin gerenciar os produtos",
    },
  ];
}

export default function Dashboard() {
  return <UsersPage />;
}

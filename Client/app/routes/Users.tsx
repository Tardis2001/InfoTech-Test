import type { Route } from "./+types/register";
import UsersPage from "../pages/users";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Usuario" },
    {
      name: "description",
      content: "Seção para adicionar, remover, atualizar e ler usuarios",
    },
  ];
}

export default function Dashboard() {
  return <UsersPage />;
}

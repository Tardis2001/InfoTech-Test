import type { Route } from "./+types/register";
import DashboardUser from "../pages/dashboard/User";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard User" },
    {
      name: "description",
      content: "Dashboard para o publico vizualizar os produtos",
    },
  ];
}

export default function Dashboard() {
  return <DashboardUser />;
}

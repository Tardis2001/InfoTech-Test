import type { Route } from "./+types/register";
import ProductsPage from "../pages/products";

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
  return <ProductsPage />;
}

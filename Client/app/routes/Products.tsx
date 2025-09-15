import type { Route } from "./+types/register";
import ProductsPage from "../pages/products";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Produtos" },
    {
      name: "description",
      content: "Seção para adicionar, remover, atualizar e ler produtos",
    },
  ];
}

export default function Dashboard() {
  return <ProductsPage />;
}

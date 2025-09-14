import type { Route } from "./+types/register";
import LoginPage from "../pages/auth/login";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Login" },
    { name: "description", content: "Pagina de login para o administrador!" },
  ];
}

export default function Login() {
  return <LoginPage />;
}

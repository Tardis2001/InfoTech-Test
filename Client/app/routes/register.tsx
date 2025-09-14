import type { Route } from "./+types/register";
import RegisterPage from "../pages/auth/register";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Register() {
  return <RegisterPage />;
}

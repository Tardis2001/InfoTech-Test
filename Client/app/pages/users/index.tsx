import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "app/components/ui/form";
import { Input } from "app/components/ui/input";
import { Button } from "app/components/ui/button";
import { AppSidebar } from "~/components/appsidebar";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { SidebarProvider, SidebarTrigger } from "~/components/ui/sidebar";
import { toast } from "sonner";
import { Separator } from "@radix-ui/react-separator";
import DataTable from "~/components/dataUserTable";
import type { User } from "app/types";
const registerSchema = z.object({
  username: z.string().min(1, "Usuário é obrigatório"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function UsersPage() {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User[]>([]);
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: "", password: "" },
  });

  async function onSubmit(values: RegisterFormValues) {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Embarcadero-Session-Token":
            localStorage.getItem("sessionToken") || "",
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("Falha em adicionar o usuario");

      toast.success("Usuario adicionado com sucesso!");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      fetchData();

      setLoading(false);
    }
  }
  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:8080/users", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-Embarcadero-Session-Token":
            localStorage.getItem("sessionToken") || "",
        },
      });
      const data = await res.json();
      console.log(data);
      if (!res.ok) throw new Error("Falha em adicionar o usuario");

      const mappedUsers: User[] = data.map((userData: any) => ({
        id: userData._id,
        name: userData.username,
        created: userData._meta.created,
      }));

      setUser(mappedUsers);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    setLoading(true);

    fetchData();
  }, []);

  async function handleDelete(userToDelete: User) {
    try {
      const res = await fetch(
        `http://localhost:8080/users/${userToDelete.id}`,
        {
          method: "DELETE",
          headers: {
            "X-Embarcadero-Session-Token":
              localStorage.getItem("sessionToken") || "",
          },
        }
      );
      if (!res.ok) throw new Error("Falha ao deletar usuário");

      setUser((prev) => prev.filter((u) => u.id !== userToDelete.id));
      fetchData();
      toast.success("Usuário deletado com sucesso!");
    } catch (err: any) {
      toast.error(err.message);
    }
  }

  async function handleUpdate(id: string, newUsername: User) {
    try {
      const res = await fetch(`http://localhost:8080/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Embarcadero-Session-Token":
            localStorage.getItem("sessionToken") || "",
        },
        body: JSON.stringify({ username: newUsername.name }),
      });
      if (!res.ok) throw new Error("Falha ao atualizar usuário");

      setUser((prev) =>
        prev.map((u) => (u.id === id ? { ...u, name: newUsername.name } : u))
      );
      fetchData();
      toast.success("Usuário atualizado com sucesso!");
    } catch (err: any) {
      toast.error(err.message);
    }
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar isAdmin={true} />
        <main className="flex flex-col items-start justify-start w-full p-6 overflow-y-auto">
          <SidebarTrigger />
          <Separator className="w-full my-4" orientation="horizontal" />
          <div className="w-full flex flex-col justify-center gap-y-18 items-center h-full">
            {" "}
            <Card className="w-full max-w-sm">
              <CardHeader>
                <CardTitle>Crie um usuario</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4"
                  >
                    <FormField
                      control={form.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Usuário</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Digite seu usuário"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Senha</FormLabel>
                          <FormControl>
                            <Input
                              type="password"
                              placeholder="Crie sua senha"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full" disabled={loading}>
                      {loading ? "Registrando..." : "Registrar"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
            <div className="w-full max-w-3xl">
              <DataTable
                data={user}
                onDelete={(user) => handleDelete(user)}
                onSave={(newUser) => handleUpdate(newUser.id, newUser)}
              />
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

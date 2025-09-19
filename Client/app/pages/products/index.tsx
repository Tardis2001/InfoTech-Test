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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "app/components/ui/select";
import DataTable from "~/components/dataProductTable";
import type { Product } from "app/types";
const productSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  price: z.coerce.number().min(0, "Preço deve ser positivo"),
  quantity: z.coerce.number().int().min(1, "Quantidade deve ser pelo menos 1"),
  units: z.string(),
});

type ProductFormValues = z.infer<typeof productSchema>;

export default function ProductsPage() {
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState<Product[]>([]);
  const [searchId, setSearchId] = useState<number>();
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
  });

  async function onSubmit(values: ProductFormValues) {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Embarcadero-Session-Token":
            localStorage.getItem("sessionToken") || "",
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("Falha em adicionar o produto");

      toast.success("Produto adicionado com sucesso!");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      fetchData();

      setLoading(false);
    }
  }
  const fetchProductById = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8080/products/${id}`, {
        method: "GET",
      });

      if (!res.ok) {
        throw new Error("Produto não encontrado");
      }

      const data = await res.json();
      const mappedProducts: Product = {
        id: data.id,
        name: data.name,
        price: data.price,
        quantity: data.quantity,
        units: data.units,
      };
      setProduct([mappedProducts]);
    } catch (err: any) {
      toast.error(err.message);
    }
  };
  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:8080/products", {
        method: "GET",
      });
      const data = await res.json();
      console.log(data);
      if (!res.ok) throw new Error("Falha em adicionar o produto");

      const mappedProduct: Product = data.map((item: any) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        units: item.units,
      }));
      setProduct(mappedProduct);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (!searchId) {
      setLoading(true);
      fetchData();
    }
  }, []);

  async function handleDelete(productToDelete: Product) {
    try {
      const res = await fetch(
        `http://localhost:8080/products/${productToDelete.id}`,
        {
          method: "DELETE",
          headers: {
            "X-Embarcadero-Session-Token":
              localStorage.getItem("sessionToken") || "",
          },
        }
      );
      if (!res.ok) throw new Error("Falha ao deletar produto");

      setProduct((prev) => prev.filter((u) => u.id !== productToDelete.id));
      fetchData();
      toast.success("Produto deletado com sucesso!");
    } catch (err: any) {
      toast.error(err.message);
    }
  }

  async function handleUpdate(id: number, newProduct: Product) {
    try {
      const res = await fetch(`http://localhost:8080/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Embarcadero-Session-Token":
            localStorage.getItem("sessionToken") || "",
        },
        body: JSON.stringify({
          name: newProduct.name,
          price: newProduct.price,
          quantity: newProduct.quantity,
          units: newProduct.units,
        }),
      });
      if (!res.ok) throw new Error("Falha ao atualizar produto");

      setProduct((prev) =>
        prev.map((u) =>
          u.id === id
            ? {
                ...u,
                name: newProduct.name,
                price: newProduct.price,
                quantity: newProduct.quantity,
                units: newProduct.units,
              }
            : u
        )
      );
      fetchData();
      toast.success("Produto atualizado com sucesso!");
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
                <CardTitle>Adicione um produto</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4"
                  >
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="Digite o nome do produto"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preço</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="Digite o preço do produto"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="quantity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Quantidade</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="Digite quantos produtos são"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="units"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Unidade</FormLabel>
                          <FormControl>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecione uma unidade" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Kg">Kg</SelectItem>
                                <SelectItem value="g">g</SelectItem>
                                <SelectItem value="Mg">Mg</SelectItem>
                              </SelectContent>
                            </Select>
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
            <div className="w-full max-w-5xl">
              <div className="flex gap-2 mb-4">
                <Input
                  type="text"
                  placeholder="Digite o ID do produto"
                  onChange={(e) => setSearchId(Number(e.target.value))}
                />
                <Button onClick={() => fetchProductById(searchId)}>
                  Pesquisar
                </Button>
                <Button
                  onClick={() => {
                    fetchData();
                    setSearchId(undefined);
                  }}
                >
                  Clear
                </Button>
              </div>
              <DataTable
                data={product}
                onDelete={(product) => handleDelete(product)}
                onSave={(newProduct) => handleUpdate(newProduct.id, newProduct)}
              />
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

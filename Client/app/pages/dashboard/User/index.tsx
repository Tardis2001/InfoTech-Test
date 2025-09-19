import { useEffect, useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { data, Link, useNavigate } from "react-router";
import { SidebarProvider, SidebarTrigger } from "~/components/ui/sidebar";
import { AppSidebar } from "~/components/appsidebar";
import { Separator } from "~/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import type { Product } from "app/types";
import { toast } from "sonner";

export default function dashboardUser() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>();
  const [searchId, setSearchId] = useState<number>();

  let countProds = 0;
  useEffect(() => {
    const token = localStorage.getItem("sessionToken");
    if (!token) {
      navigate("/login");
    }
    fetchData();
  }, [navigate]);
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
      setProducts([mappedProducts]);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/products", {
        method: "GET",
      });
      const data = await res.json();
      console.log(data);
      if (!res.ok) throw new Error("Falha em adicionar o produto");

      const mappedProducts: Product[] = data.map((item: any) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        units: item.units,
      }));

      setProducts(mappedProducts);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };
  const handleLogout = () => {
    localStorage.removeItem("sessionToken");
    navigate("/login");
  };
  useEffect(() => {
    if (!searchId) {
      setLoading(true);
      fetchData();
    }
  }, []);
  return (
    <SidebarProvider>
      {" "}
      <div className="flex h-screen w-full">
        <AppSidebar handleLogout={handleLogout} isAdmin={false} />

        <main className="flex-1 p-6 overflow-y-auto">
          <SidebarTrigger />
          <Separator className="w-full my-4" orientation="horizontal" />
          <div className="grid grid-cols-1  md:grid-rows-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Total de Produtos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{products.length}</p>
              </CardContent>
            </Card>
          </div>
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
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Quantidade</TableHead>
                <TableHead>Unidade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{product.price}</TableCell>
                  <TableCell>{product.quantity}</TableCell>
                  <TableCell>{product.units}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </main>
      </div>
    </SidebarProvider>
  );
}

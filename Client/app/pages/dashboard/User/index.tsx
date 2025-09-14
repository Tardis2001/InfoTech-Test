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
import type { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import type { Product } from "app/types";
import { toast } from "sonner";

export default function dashboardUser() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>();
  let countProds = 0;
  useEffect(() => {
    const token = localStorage.getItem("sessionToken");
    if (!token) {
      navigate("/login");
    }
    fetchData();
  }, [navigate]);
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

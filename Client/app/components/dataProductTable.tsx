import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "app/components/ui/table";
import { Input } from "app/components/ui/input";
import { Button } from "app/components/ui/button";
import {
  Pagination,
  PaginationNext,
  PaginationPrevious,
  PaginationContent,
} from "app/components/ui/pagination";

export type Product = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  units: string;
};

interface ProductsTableProps {
  data: Product[];
  onSave: (product: Product) => void;
  onDelete: (product: Product) => void;
  rowsPerPage?: number;
}

export default function ProductsTable({
  data,
  onSave,
  onDelete,
  rowsPerPage = 5,
}: ProductsTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / rowsPerPage);
  const paginatedData = data.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Nome</TableHead>
            <TableHead>Preço</TableHead>
            <TableHead>Quantidade</TableHead>
            <TableHead>Unidades</TableHead>
            <TableHead>Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedData.map((product) => (
            <TableRow key={product.id}>
              <TableCell>{product.id}</TableCell>
              <TableCell>
                {editingId === product.id ? (
                  <input
                    className="w-full font-mono bg-transparent border-none"
                    value={editProduct?.name || ""}
                    onChange={(e) =>
                      setEditProduct({ ...editProduct!, name: e.target.value })
                    }
                  />
                ) : (
                  product.name
                )}
              </TableCell>
              <TableCell>
                {editingId === product.id ? (
                  <input
                    className="w-full font-mono bg-transparent border-none"
                    value={editProduct?.price || 0}
                    onChange={(e) =>
                      setEditProduct({
                        ...editProduct!,
                        price: parseFloat(e.target.value),
                      })
                    }
                  />
                ) : (
                  product.price
                )}
              </TableCell>
              <TableCell>
                {editingId === product.id ? (
                  <input
                    className="w-full font-mono bg-transparent border-none"
                    value={editProduct?.quantity || 0}
                    onChange={(e) =>
                      setEditProduct({
                        ...editProduct!,
                        quantity: parseInt(e.target.value),
                      })
                    }
                  />
                ) : (
                  product.quantity
                )}
              </TableCell>
              <TableCell>
                {editingId === product.id ? (
                  <input
                    className="w-full font-mono bg-transparent border-none"
                    value={editProduct?.units || ""}
                    onChange={(e) =>
                      setEditProduct({
                        ...editProduct!,
                        units: e.target.value,
                      })
                    }
                  />
                ) : (
                  product.units
                )}
              </TableCell>
              <TableCell className="flex gap-2">
                {editingId === product.id ? (
                  <Button
                    onClick={() => {
                      onSave(editProduct!);
                      setEditingId(null);
                      setEditProduct(null);
                    }}
                  >
                    Salvar
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      setEditingId(product.id);
                      setEditProduct(product);
                    }}
                  >
                    Editar
                  </Button>
                )}
                <Button onClick={() => onDelete(product)} variant="destructive">
                  Deletar
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Pagination className="flex justify-center items-center gap-5 mt-10 mb-20">
        {currentPage > 1 && (
          <PaginationPrevious
            href="#"
            aria-disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
          />
        )}
        <PaginationContent>{currentPage}</PaginationContent>
        {currentPage < totalPages && (
          <PaginationNext
            href="#"
            onClick={() => handlePageChange(currentPage + 1)}
            aria-disabled={currentPage === totalPages}
          />
        )}
      </Pagination>
    </div>
  );
}

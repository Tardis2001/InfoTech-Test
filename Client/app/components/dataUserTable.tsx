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
  PaginationContent,
  PaginationPrevious,
} from "app/components/ui/pagination";
type User = {
  id: string;
  name: string;
  created: String;
};
interface DataTableProps {
  data: User[];
  onSave: (user: User) => void;
  onDelete: (user: User) => void;
  rowsPerPage?: number;
}

export default function DataTable({
  data,
  onSave,
  onDelete,
  rowsPerPage = 5,
}: DataTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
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
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Nome</TableHead>
            <TableHead>Criado</TableHead>
            <TableHead>Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedData.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.id}</TableCell>
              <TableCell>
                {editingId === user.id ? (
                  <input
                    className="w-full font-mono bg-transparent border-none"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                  />
                ) : (
                  user.name
                )}
              </TableCell>
              <TableCell>{user.created}</TableCell>
              <TableCell className="flex gap-2">
                {editingId === user.id ? (
                  <Button
                    onClick={() => {
                      onSave({ ...user, name: editValue });
                      setEditingId(null);
                    }}
                  >
                    Salvar
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      setEditingId(user.id);
                      setEditValue(user.name);
                    }}
                  >
                    Editar
                  </Button>
                )}
                <Button onClick={() => onDelete(user)} variant="destructive">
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

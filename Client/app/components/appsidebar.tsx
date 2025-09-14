import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "app/components/ui/sidebar";
import { Button } from "~/components/ui/button";
import { FaUser } from "react-icons/fa";
import { LuPackage } from "react-icons/lu";
import { IoIosLogOut } from "react-icons/io";
import { FaHome } from "react-icons/fa";
import { Link } from "react-router";
import { useEffect } from "react";

type SidebarProps = {
  handleLogout?: () => void;
  isAdmin?: boolean;
};
export function AppSidebar({ handleLogout, isAdmin }: SidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader className="text-xl font-bold mb-6">
        Admin Dashboard
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="h-full justify-around">
          {" "}
          {!isAdmin ? (
            <Link to={"/dashboardUser"}>
              <Button variant="ghost" className="w-full justify-start">
                <FaHome className="mr-2 w-4 h-4" /> Principal Usuarios
              </Button>
            </Link>
          ) : (
            <div>
              <Link to={"/dashboardAdmin"}>
                <Button variant="ghost" className="w-full justify-start">
                  <FaHome className="mr-2 w-4 h-4" /> Principal Admin
                </Button>
              </Link>
              <Link to={"/dashboardAdmin/users"}>
                <Button variant="ghost" className="w-full justify-start">
                  <FaUser className="mr-2 w-4 h-4" /> Usuários
                </Button>
              </Link>

              <Link to={"/dashboardAdmin/products"}>
                <Button variant="ghost" className="w-full justify-start">
                  <LuPackage className="mr-2 h-4 w-4" /> Produtos
                </Button>
              </Link>
            </div>
          )}
          <Button
            variant="destructive"
            className="w-full mt-auto justify-start"
            onClick={handleLogout}
          >
            <IoIosLogOut className="mr-2 h-4 w-4" /> Sair
          </Button>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
function getUsergroup(id: any, number: any) {
  throw new Error("Function not implemented.");
}

"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "./ui/button";

export function Logout() {
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  return (
    <Button
      onClick={handleLogout}
      variant="outline"
      className="hover:bg-red-600/50 hover:text-white  hover:border-red-600"
    >
      Logout <LogOut className="size-4" />
    </Button>
  );
}

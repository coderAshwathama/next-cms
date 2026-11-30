"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
export default function SignOut() {
  return (
    <div
      className="flex items-center gap-2 "
      onClick={() => signOut({ callbackUrl: "/sign-in" })}
    >
      <LogOut className="w-4 " /> Log out
    </div>
  );
}

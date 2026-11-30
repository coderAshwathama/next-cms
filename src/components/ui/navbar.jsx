import { Crown } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./button";

import { getAuthsession } from "@/lib/auth";
import Image from "next/image";
import SignOut from "../signout";

export default async function Navbar() {
  const session = await getAuthsession();
  console.log(session);
  const tempUser = {
    name: "Sam",
    username: "sam",
  };
  return (
    <div className="w-full flex justify-between px-8 h-12">
      <Link href="/" className="flex gap-2">
        <Crown />
        <span className="font-extrabold"> Next-CMS</span>
      </Link>
      {session ? (
        <UserModalComponent user={session?.user} />
      ) : (
        <Link href="/sign-in">Sign In </Link>
      )}
    </div>
  );
}

const UserModalComponent = ({ user }) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <Image
            className="rounded-full border-2 border-[greenyellow]"
            src={user.image}
            width={40}
            height={40}
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-gray-100">
            Hi, {user.name}{" "}
          </DropdownMenuLabel>
          <DropdownMenuItem>
            <Link href={`/profile/${user.username}`}>Go to profile</Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SignOut />
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

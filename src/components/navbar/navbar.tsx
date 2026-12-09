import { KeyIcon, Lock, MenuIcon, SearchIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Logo from "../logo/logo";
import ThemeToggle from "./theme-toggle";

const navigationData = [
  {
    title: "Home",
    href: "#",
  },
  {
    title: "Service",
    href: "#",
  },
  {
    title: "API",
    href: "#",
  },
  {
    title: "About Us",
    href: "#",
  },
  {
    title: "Contact Us",
    href: "#",
  },
  {
    title: "Blog",
    href: "#",
  },
];

const Navbar = () => {
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-black/10 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-6 sm:px-6 lg:px-0">
        <Link href="#" className="shrink-0 text-white">
          <Logo />
        </Link>
        <nav className="hidden flex-1 items-center justify-center gap-8 font-medium text-white/80 md:flex lg:gap-12">
          {navigationData.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="transition-colors hover:text-white font-geist text-sm text-white/80"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10 hover:text-white"
            >
              <Lock className="size-3.5" /> Sign Up
            </Button>
            <ThemeToggle />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger
              className="md:hidden"
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                />
              }
            >
              <MenuIcon />
              <span className="sr-only">Menu</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
              <DropdownMenuGroup>
                {navigationData.map((item) => (
                  <DropdownMenuItem
                    key={item.title}
                    render={<Link href={item.href} />}
                  >
                    {item.title}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

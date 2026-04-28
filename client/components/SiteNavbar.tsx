import type { ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import logo from "@/assets/logo/velakoda.svg";

const NAV_ITEMS = [
  { label: "Features", to: "/#features", hash: "#features" },
  { label: "How it Works", to: "/#how-it-works", hash: "#how-it-works" },
  { label: "Pricing", to: "/#pricing", hash: "#pricing" },
  { label: "Contact Us", to: "/#contact", hash: "#contact" },
] as const;

function NavItem({
  to,
  children,
  onClick,
  active,
}: {
  to: string;
  children: ReactNode;
  onClick?: () => void;
  active?: boolean;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        "text-sm font-medium transition-colors hover:text-slate-900",
        active ? "text-amber-500" : "text-slate-700",
      )}
    >
      {children}
    </Link>
  );
}

export default function SiteNavbar() {
  const location = useLocation();
  const activeHash = location.pathname === "/" ? location.hash : "";
  return (
    <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link to="/#home" className="flex items-center gap-2">
          <img src={logo} alt="VelaKoda" className="h-7 w-auto" />
        </Link>

        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavItem key={item.to} to={item.to} active={item.hash === activeHash}>
                {item.label}
              </NavItem>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button
              asChild
              size="sm"
              variant="outline"
              className="border-[rgb(199,157,7)] px-5 text-[rgb(199,157,7)] hover:bg-[rgb(199,157,7)] hover:text-white"
            >
              <NavLink to="/login">Login</NavLink>
            </Button>
            <Button
              asChild
              size="sm"
              className="bg-amber-500 px-5 text-white hover:bg-amber-500/90"
            >
              <Link to="/#contact">Book a Demo</Link>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] sm:w-[360px]">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <img src={logo} alt="VelaKoda" className="h-7 w-auto" />
                </SheetTitle>
              </SheetHeader>

              <div className="mt-8 flex flex-col gap-4">
                {NAV_ITEMS.map((item) => (
                  <SheetClose asChild key={item.to}>
                    <Link
                      to={item.to}
                      className={cn(
                        "text-sm font-medium transition-colors hover:text-slate-900",
                        item.hash === activeHash
                          ? "text-amber-500"
                          : "text-slate-700",
                      )}
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}

                <SheetClose asChild>
                  <NavLink
                    to="/login"
                    className={cn(
                      buttonVariants({ size: "default" }),
                      "mt-2",
                    )}
                  >
                    Login
                  </NavLink>
                </SheetClose>

                <SheetClose asChild>
                  <Link
                    to="/#contact"
                    className={cn(
                      buttonVariants({ size: "default" }),
                      "bg-amber-500 text-white hover:bg-amber-500/90",
                    )}
                  >
                    Book a Demo
                  </Link>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

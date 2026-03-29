"use client";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@heroui/react";
import { AcmeLogo } from "./AcmeLogo";
import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/src/lib/utils";
import DropdownCoustomComponent from "./Dropdown";
import { signOut, useSession } from "next-auth/react";
import ModeToggle from "../mode-toggle";
import { Loader } from "lucide-react";
const NavbarComponent = () => {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const {status} = useSession();
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "AboutUs", href: "#about-us" },
    { label: "ContactUs", href: "#contact-us" },
    { label: "Pricing", href: "#pricing" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((link) => link.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <Navbar
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      maxWidth="xl"
      className="fixed top-0 inset-x-0"
      classNames={{
        wrapper: "px-5 xl:px-0",
      }}
    >
      <NavbarContent>
        <NavbarBrand>
          <Link href="/" className="flex items-center">
            <AcmeLogo />
            <p className="font-bold text-inherit">ACME</p>
          </Link>
        </NavbarBrand>
      </NavbarContent>

      {/* Desktop Menu */}
      <NavbarContent className="hidden lg:flex gap-8" justify="center">
        {navLinks.map((link) => {
          const isActive = activeSection === link.href.replace("#", "");
          return (
            <NavbarItem
              key={link.href}
              className="relative flex flex-col items-center"
            >
              <Link
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-300 pb-1",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
              {/* Active/Hover Underline */}
              <div
                className={cn(
                  "absolute -bottom-1 h-0.5 bg-primary transition-all duration-300 rounded-full",
                  isActive
                    ? "w-full opacity-100"
                    : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100",
                )}
              />
            </NavbarItem>
          );
        })}
      </NavbarContent>

      <NavbarContent justify="end">
        {status === "loading" ? <Loader size={24} className="animate-spin text-center" /> : status === "authenticated" ? (
          <NavbarItem className="hidden lg:flex">
            <DropdownCoustomComponent />
          </NavbarItem>
        ) : (
          <>
            <NavbarItem className="hidden lg:flex">
              <Link href="/login" color="foreground">
                Login
              </Link>
            </NavbarItem>
            <NavbarItem className="hidden lg:flex">
              <Link href="/register" color="foreground">
                Sign Up
              </Link>
            </NavbarItem>
          </>
        )}

        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="lg:hidden"
        />
        <ModeToggle />
      </NavbarContent>

      {/* Mobile Menu */}
      <NavbarMenu>
        {navLinks.map((item, index) => {
          const isActive = activeSection === item.href.replace("#", "");
          return (
            <NavbarMenuItem key={`${item.label}-${index}`}>
              <Link
                className={cn(
                  "flex items-center gap-4 w-full py-2 text-lg font-medium transition-all duration-300",
                  isActive
                    ? "text-primary translate-x-2"
                    : "text-muted-foreground",
                )}
                href={item.href}
                onClick={closeMenu}
              >
                {/* Dot Indicator */}
                <span
                  className={cn(
                    "w-2 h-2 rounded-full transition-all duration-300",
                    isActive
                      ? "bg-primary scale-125 shadow-[0_0_10px_rgba(var(--primary),0.5)]"
                      : "bg-muted-foreground/30 scale-100",
                  )}
                />
                {item.label}
              </Link>
            </NavbarMenuItem>
          );
        })}
        <hr className="my-2 border-divider opacity-50" />
        {/* Mobile Auth Actions */}
        <div className="flex flex-col gap-2">
          {status !== "authenticated" ? (
            <>
              <NavbarMenuItem>
                <Link
                  href="/login"
                  className="flex items-center gap-4 w-full py-2 text-muted-foreground"
                >
                  <span className="w-2 h-2 rounded-full bg-muted-foreground/20" />{" "}
                  Login
                </Link>
              </NavbarMenuItem>
              <NavbarMenuItem>
                <Link
                  href="/register"
                  className="flex items-center gap-4 w-full py-2 text-muted-foreground"
                >
                  <span className="w-2 h-2 rounded-full bg-muted-foreground/20" />{" "}
                  Sign Up
                </Link>
              </NavbarMenuItem>
            </>
          ) : (
            <NavbarMenuItem>
              <button
                onClick={() => {closeMenu(); signOut()}}
                className="flex items-center gap-4 w-full py-3 text-danger"
              >
                <span className="w-2 h-2 rounded-full bg-danger/20" /> Log Out
              </button>
            </NavbarMenuItem>
          )}
        </div>
      </NavbarMenu>
    </Navbar>
  );
};

export default NavbarComponent;

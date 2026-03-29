"use client";
import { useTheme } from "next-themes";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/react";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const ModeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <Dropdown placement="bottom-end" className="mt-2">
      <DropdownTrigger>
        <button className="cursor-pointer p-2 rounded-full bg-gray-100 dark:bg-gray-800 transition-all border border-gray-200 dark:border-gray-700 shadow-md">
          {theme === "dark" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </DropdownTrigger>
      <DropdownMenu
        aria-label="Dropdown menu with icons" variant="faded"
        onAction={(key) => setTheme(key as string)}
      >
        <DropdownItem
          key="light"
          startContent={<Sun size={16} />}
        >
          Light
        </DropdownItem>
        <DropdownItem 
          key="dark" startContent={<Moon size={16} />}>
          Dark
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
};

export default ModeToggle;

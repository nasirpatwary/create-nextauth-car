"use client"
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "../components/theme-provider";
import { Toaster } from "sonner";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      enableColorScheme
    >
      {children}
      <Toaster
        position="top-center"
      />
    </ThemeProvider>
    </SessionProvider>
  );
};

export default Providers;
// <Loader size={24} className="animate-spin text-center" />
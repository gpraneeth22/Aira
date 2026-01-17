"use client";

import { LogoIcon } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  const pathname = usePathname();

  return (
    <main className="min-h-screen bg-neutral-100 dark:bg-neutral-900">
      {/* Top bar */}
      <header className="relative lg:absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2 lg:text-white ">
          <LogoIcon className="h-6 md:h-8 w-auto lg:text-white" />
          <span className="text-2xl font-bold">Aira</span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Button variant="secondary" asChild>
            {pathname === "/sign-in" ? (
              <Link href="/sign-up">Sign Up</Link>
            ) : (
              <Link href="/sign-in">Sign In</Link>
            )}
          </Button>
        </div>
      </header>

      {/* Main layout */}
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* Left panel */}
        <div className="hidden lg:flex items-center justify-start px-12 bg-blue-700 dark:bg-blue-800">
          <div className="max-w-md text-white">
            <h1 className="text-6xl font-semibold leading-tight">
              Plan. Track. Deliver — together.
            </h1>
            <p className="mt-4 text-lg text-blue-100">
              Everything your team needs to move work forward, in one place.
            </p>
          </div>
        </div>

        {/* Right panel */}
        <div className="flex items-center justify-center px-6 pb-6 lg:pb-0">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </main>
  );
};

export default AuthLayout;

import { AuthShell } from "@/features/auth/components/auth-shell";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      <AuthShell>{children}</AuthShell>
    </>
  );
}

import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

export default function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="bg-card dark:bg-background min-h-screen lg:flex lg:gap-4 lg:p-4">
      <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] w-60 shrink-0 lg:block">
        <Sidebar />
      </aside>
      <div className="bg-background min-w-0 flex-1 space-y-6 p-4 lg:rounded-3xl lg:p-6">
        <Topbar />
        {children}
      </div>
    </div>
  );
}

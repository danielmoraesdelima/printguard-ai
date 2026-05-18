import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { TopNav } from "./top-nav";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface DashboardShellProps {
  children: React.ReactNode;
  breadcrumbs?: Breadcrumb[];
}

export function DashboardShell({ children, breadcrumbs }: DashboardShellProps) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="flex flex-col min-h-screen overflow-hidden">
        <TopNav breadcrumbs={breadcrumbs} />
        <main className="flex-1 overflow-auto">
          <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

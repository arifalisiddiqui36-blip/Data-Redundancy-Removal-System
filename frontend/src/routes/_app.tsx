import { createFileRoute, Outlet } from "@tanstack/react-router";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

function AppLayout() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-border/60 bg-background/70 px-4 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <span className="hidden text-sm font-semibold text-foreground sm:inline">
                Cloud Data Redundancy Removal System
              </span>
              <span className="text-sm font-semibold text-foreground sm:hidden">
                CloudDedup
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-muted-foreground sm:flex">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
                </span>
                AWS RDS Connected
              </span>
              <ThemeToggle />
            </div>
          </header>
          <main className="relative flex-1 overflow-x-hidden">
            <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
            <div className="pointer-events-none absolute top-1/2 -left-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
            <div className="relative">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

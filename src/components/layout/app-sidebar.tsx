"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Printer,
  Package,
  Users,
  Sparkles,
  FileText,
  Settings,
  User,
  Shield,
  ChevronRight,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { MOCK_TONER_STOCK } from "@/mocks";

const criticalTonerCount = MOCK_TONER_STOCK.filter(
  (s) => s.quantity < s.min_alert_level,
).length;

const navMain = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Impressoras", href: "/impressoras", icon: Printer },
  { label: "Toners", href: "/toners", icon: Package, badge: criticalTonerCount },
  { label: "Cotas", href: "/cotas", icon: Users },
];

const navAi = [{ label: "IA Insights", href: "/ia/insights", icon: Sparkles }];

const navReports = [{ label: "Relatórios", href: "/relatorios", icon: FileText }];

const navAdmin = [{ label: "Configurações", href: "/configuracoes", icon: Settings }];

interface NavMenuItemProps {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  badge?: number;
  isActive: boolean;
}

function NavMenuItem({ href, icon: Icon, label, badge, isActive }: NavMenuItemProps) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        render={<Link href={href} />}
        isActive={isActive}
        tooltip={label}
      >
        <Icon className="size-4 shrink-0" />
        <span>{label}</span>
        {badge !== undefined && badge > 0 && (
          <Badge
            variant="destructive"
            className="ml-auto h-4 min-w-4 rounded-full px-1 text-[10px] font-semibold"
          >
            {badge > 9 ? "9+" : badge}
          </Badge>
        )}
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  function isActive(href: string) {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  }

  return (
    <Sidebar collapsible="icon" variant="inset">
      {/* Logo / Brand */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              render={<Link href="/dashboard" />}
              className="hover:bg-transparent active:bg-transparent"
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary">
                <Printer className="size-4 text-primary-foreground" />
              </div>
              <div
                className={cn(
                  "flex flex-col transition-opacity duration-200",
                  isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100",
                )}
              >
                <span className="text-sm font-semibold leading-none tracking-tight">
                  PrintGuard
                </span>
                <span className="text-[11px] text-muted-foreground leading-none mt-0.5">
                  AI Platform
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Plataforma</SidebarGroupLabel>
          <SidebarMenu>
            {navMain.map((item) => (
              <NavMenuItem
                key={item.href}
                href={item.href}
                icon={item.icon}
                label={item.label}
                badge={item.badge}
                isActive={isActive(item.href)}
              />
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarSeparator />

        {/* AI */}
        <SidebarGroup>
          <SidebarGroupLabel>Inteligência</SidebarGroupLabel>
          <SidebarMenu>
            {navAi.map((item) => (
              <NavMenuItem
                key={item.href}
                href={item.href}
                icon={item.icon}
                label={item.label}
                isActive={isActive(item.href)}
              />
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarSeparator />

        {/* Reports */}
        <SidebarGroup>
          <SidebarGroupLabel>Relatórios</SidebarGroupLabel>
          <SidebarMenu>
            {navReports.map((item) => (
              <NavMenuItem
                key={item.href}
                href={item.href}
                icon={item.icon}
                label={item.label}
                isActive={isActive(item.href)}
              />
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarSeparator />

        {/* Admin */}
        <SidebarGroup>
          <SidebarGroupLabel>Sistema</SidebarGroupLabel>
          <SidebarMenu>
            {navAdmin.map((item) => (
              <NavMenuItem
                key={item.href}
                href={item.href}
                icon={item.icon}
                label={item.label}
                isActive={isActive(item.href)}
              />
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      {/* User Footer */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                className={cn(
                  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm",
                  "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  "data-[popup-open]:bg-sidebar-accent data-[popup-open]:text-sidebar-accent-foreground",
                  "transition-colors",
                )}
              >
                <Avatar className="size-8 rounded-lg">
                  <AvatarFallback className="rounded-lg bg-primary/10 text-primary text-xs font-semibold">
                    AD
                  </AvatarFallback>
                </Avatar>
                <div
                  className={cn(
                    "flex flex-col text-left text-sm leading-tight transition-opacity duration-200",
                    isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100",
                  )}
                >
                  <span className="truncate font-medium">Admin</span>
                  <span className="truncate text-xs text-muted-foreground">
                    admin@empresa.com.br
                  </span>
                </div>
                {!isCollapsed && (
                  <ChevronRight className="ml-auto size-4 shrink-0 transition-transform data-[popup-open]:rotate-90" />
                )}
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="w-56 rounded-lg"
                side="right"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="p-0 font-normal">
                    <div className="flex items-center gap-2 px-1 py-1.5">
                      <Avatar className="size-8 rounded-lg">
                        <AvatarFallback className="rounded-lg bg-primary/10 text-primary text-xs font-semibold">
                          AD
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col text-left text-sm leading-tight">
                        <span className="truncate font-medium">Admin</span>
                        <span className="truncate text-xs text-muted-foreground">
                          admin@empresa.com.br
                        </span>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => router.push("/perfil")}>
                    <User className="size-4 mr-2" />
                    Meu Perfil
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/configuracoes")}>
                    <Shield className="size-4 mr-2" />
                    Configurações
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

"use client";

import { Bell, Search } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn, formatRelativeTime } from "@/lib/utils";
import { MOCK_NOTIFICATIONS } from "@/mocks";
import type { NotificationType } from "@/types";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface TopNavProps {
  breadcrumbs?: Breadcrumb[];
}

const NOTIF_TYPE_LABELS: Record<NotificationType, string> = {
  toner_critical: "Toner crítico",
  toner_low: "Toner baixo",
  printer_offline: "Impressora offline",
  printer_error: "Erro na impressora",
  quota_low: "Cota baixa",
  quota_exceeded: "Cota excedida",
};

// Show the 4 most recent unread notifications first, then read ones.
const displayNotifications = [
  ...MOCK_NOTIFICATIONS.filter((n) => !n.read),
  ...MOCK_NOTIFICATIONS.filter((n) => n.read),
]
  .slice(0, 4)
  .map((n) => ({
    id: n.id,
    title: NOTIF_TYPE_LABELS[n.type],
    description: n.message,
    time: formatRelativeTime(n.generated_at),
    read: n.read,
  }));

const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;

const notifTriggerClass = cn(
  "relative inline-flex size-8 items-center justify-center rounded-md",
  "text-muted-foreground hover:text-foreground hover:bg-muted",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  "transition-colors",
);

export function TopNav({ breadcrumbs }: TopNavProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
      {/* Sidebar trigger */}
      <SidebarTrigger className="-ml-1 size-8" />

      <Separator orientation="vertical" className="h-4 mx-1" />

      {/* Breadcrumbs */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="hidden md:flex items-center gap-1 text-sm">
          {breadcrumbs.map((crumb, index) => (
            <span key={index} className="flex items-center gap-1">
              {index > 0 && (
                <span className="text-muted-foreground/50 select-none">/</span>
              )}
              <span
                className={
                  index === breadcrumbs.length - 1
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                }
              >
                {crumb.label}
              </span>
            </span>
          ))}
        </nav>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search */}
      <div className="hidden md:flex relative w-64 lg:w-80">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
        <input
          type="search"
          placeholder="Buscar impressoras, toners..."
          className={cn(
            "flex h-8 w-full rounded-md border border-input bg-muted/40 px-3 py-1 pl-8 text-sm",
            "placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/50",
            "transition-colors",
          )}
        />
      </div>

      {/* Notifications — plain DropdownMenuTrigger (no Tooltip wrapper).
          Composing TooltipTrigger + DropdownMenuTrigger on the same button is
          unsupported in Base UI: both render their own <button>, causing invalid
          nested-button HTML. aria-label already covers accessibility. */}
      <DropdownMenu>
        <DropdownMenuTrigger
          className={notifTriggerClass}
          aria-label="Notificações"
        >
          <Bell className="size-4" />
          {unreadCount > 0 && (
            <Badge
              className="absolute -top-0.5 -right-0.5 h-4 min-w-4 rounded-full px-1 text-[10px] font-bold border-2 border-background pointer-events-none bg-destructive text-white"
            >
              {unreadCount}
            </Badge>
          )}
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-80" sideOffset={8}>
          <DropdownMenuGroup>
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Notificações</span>
              {unreadCount > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {unreadCount} novas
                </Badge>
              )}
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            {displayNotifications.map((notification) => (
              <DropdownMenuItem
                key={notification.id}
                className="flex flex-col items-start gap-0.5 p-3 cursor-pointer"
              >
                <div className="flex items-start justify-between w-full gap-2">
                  <span className="font-medium text-sm leading-tight flex items-center gap-1.5">
                    {!notification.read && (
                      <span className="inline-block size-1.5 rounded-full bg-primary shrink-0 mt-0.5" />
                    )}
                    {notification.title}
                  </span>
                  <span className="text-[11px] text-muted-foreground shrink-0 mt-0.5">
                    {notification.time}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-snug pl-3.5">
                  {notification.description}
                </p>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />
          <DropdownMenuItem className="justify-center text-sm text-primary font-medium">
            Ver todas as notificações
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}

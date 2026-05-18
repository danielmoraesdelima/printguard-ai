import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick?: () => void;
    href?: string;
  };
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
  size = "md",
}: EmptyStateProps) {
  const sizeConfig = {
    sm: {
      container: "py-8 gap-3",
      iconWrapper: "size-10",
      icon: "size-5",
      title: "text-sm font-medium",
      description: "text-xs",
    },
    md: {
      container: "py-12 gap-4",
      iconWrapper: "size-14",
      icon: "size-6",
      title: "text-base font-medium",
      description: "text-sm",
    },
    lg: {
      container: "py-20 gap-5",
      iconWrapper: "size-20",
      icon: "size-9",
      title: "text-lg font-semibold",
      description: "text-sm",
    },
  };

  const cfg = sizeConfig[size];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center w-full",
        cfg.container,
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-lg bg-muted/50 border border-border/50",
          cfg.iconWrapper,
        )}
      >
        <Icon className={cn("text-muted-foreground", cfg.icon)} />
      </div>

      <div className="flex flex-col gap-1 max-w-sm px-4">
        <p className={cn("text-foreground", cfg.title)}>{title}</p>
        {description && (
          <p className={cn("text-muted-foreground leading-relaxed", cfg.description)}>
            {description}
          </p>
        )}
      </div>

      {action && (
        <Button
          size={size === "sm" ? "sm" : "default"}
          variant="outline"
          onClick={action.onClick}
          render={action.href ? <a href={action.href} /> : undefined}
          className="mt-2"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}

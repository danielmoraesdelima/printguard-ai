import { Printer } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acesso",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      {/* Brand mark */}
      <div className="mb-8 flex flex-col items-center gap-3">
        <div className="flex size-12 items-center justify-center rounded-xl bg-primary">
          <Printer className="size-6 text-primary-foreground" />
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <span className="text-lg font-semibold tracking-tight">PrintGuard AI</span>
          <span className="text-xs text-muted-foreground">Plataforma de Gestão de Impressão</span>
        </div>
      </div>

      {/* Auth content */}
      <div className="w-full max-w-sm">{children}</div>

      {/* Footer */}
      <p className="mt-8 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} PrintGuard AI. Todos os direitos reservados.
      </p>
    </div>
  );
}

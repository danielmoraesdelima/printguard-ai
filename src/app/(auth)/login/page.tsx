import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Entrar",
};

export default function LoginPage() {
  return (
    <Card className="border-border/60">
      <CardHeader className="space-y-1">
        <CardTitle className="text-lg">Entrar na plataforma</CardTitle>
        <CardDescription>
          Use seu e-mail corporativo para acessar o PrintGuard AI
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">E-mail corporativo</Label>
          <Input
            id="email"
            type="email"
            placeholder="voce@empresa.com.br"
            autoComplete="email"
            className="h-9"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Senha</Label>
            <a
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Esqueci a senha
            </a>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            className="h-9"
          />
        </div>

        <Button className="w-full" size="sm">
          Entrar
        </Button>

        <Separator />

        <p className="text-center text-xs text-muted-foreground">
          Primeiro acesso?{" "}
          <a href="#" className="text-primary hover:underline font-medium">
            Solicite acesso ao administrador
          </a>
        </p>
      </CardContent>
    </Card>
  );
}

import type { Metadata } from "next";
import { Users, Bell, Wifi, Sparkles, Shield, Save, UserPlus, Mail } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { DataCard } from "@/components/shared/data-card";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { MOCK_USERS, MOCK_DEPARTMENTS } from "@/mocks";
import { initials } from "@/lib/utils";
import type { UserRole } from "@/types";

export const metadata: Metadata = {
  title: "Configurações",
};

const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Administrador",
  it_manager: "Gestor de TI",
  user: "Usuário",
};

const ROLE_BADGE_CLASS: Record<UserRole, string> = {
  admin: "border-violet-500/30 text-violet-400 bg-violet-500/10",
  it_manager: "border-blue-500/30 text-blue-400 bg-blue-500/10",
  user: "border-border/50 text-muted-foreground",
};

const deptMap = Object.fromEntries(MOCK_DEPARTMENTS.map((d) => [d.id, d]));

export default function ConfiguracoesPage() {
  return (
    <>
      <PageHeader
        title="Configurações do Sistema"
        description="Gerenciamento de usuários, permissões, integrações e parâmetros do sistema"
      >
        <Button size="sm" className="gap-1.5">
          <Save className="size-3.5" />
          Salvar Configurações
        </Button>
      </PageHeader>

      <Tabs defaultValue="users">
        <TabsList className="mb-4 h-9">
          <TabsTrigger value="users" className="gap-1.5 text-xs">
            <Users className="size-3.5" /> Usuários
          </TabsTrigger>
          <TabsTrigger value="snmp" className="gap-1.5 text-xs">
            <Wifi className="size-3.5" /> SNMP
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-1.5 text-xs">
            <Bell className="size-3.5" /> Notificações
          </TabsTrigger>
          <TabsTrigger value="ai" className="gap-1.5 text-xs">
            <Sparkles className="size-3.5" /> IA
          </TabsTrigger>
          <TabsTrigger value="audit" className="gap-1.5 text-xs">
            <Shield className="size-3.5" /> Auditoria
          </TabsTrigger>
        </TabsList>

        {/* ── Users tab ─────────────────────────────────────────────────────── */}
        <TabsContent value="users">
          <DataCard
            title="Perfis e Permissões"
            description={`${MOCK_USERS.length} usuários cadastrados no sistema`}
            action={
              <Button size="sm" className="gap-1.5">
                <UserPlus className="size-3.5" />
                Convidar Usuário
              </Button>
            }
          >
            {/* Table header */}
            <div className="hidden md:grid grid-cols-[1fr_140px_160px_100px_80px] gap-3 px-1 pb-2 mb-1 border-b border-border/30">
              {["Usuário", "Perfil", "Departamento", "Cota Mensal", ""].map((h, i) => (
                <span
                  key={i}
                  className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground/60"
                >
                  {h}
                </span>
              ))}
            </div>

            <div className="flex flex-col divide-y divide-border/30">
              {MOCK_USERS.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-col gap-2 py-3 md:grid md:grid-cols-[1fr_140px_160px_100px_80px] md:items-center md:gap-3 hover:bg-muted/20 transition-colors px-1 rounded-md"
                >
                  {/* Identity */}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar className="size-7 shrink-0">
                      <AvatarFallback className="text-[11px] font-semibold bg-primary/10 text-primary rounded-md">
                        {initials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-medium text-foreground truncate">
                        {user.name}
                      </span>
                      <span className="text-[11px] text-muted-foreground truncate flex items-center gap-1">
                        <Mail className="size-2.5 shrink-0" />
                        {user.email}
                      </span>
                    </div>
                  </div>

                  {/* Role badge */}
                  <div>
                    <Badge
                      variant="outline"
                      className={`text-[10px] h-5 px-1.5 font-medium ${ROLE_BADGE_CLASS[user.role]}`}
                    >
                      {ROLE_LABELS[user.role]}
                    </Badge>
                  </div>

                  {/* Department */}
                  <span className="text-xs text-muted-foreground hidden md:block truncate">
                    {deptMap[user.department_id ?? ""]?.name ?? "—"}
                  </span>

                  {/* Quota */}
                  <span className="text-xs tabular-nums text-muted-foreground hidden md:block">
                    {user.monthly_quota > 0 ? `${user.monthly_quota} pág.` : "Ilimitado"}
                  </span>

                  {/* Actions */}
                  <div className="flex items-center gap-1 justify-end hidden md:flex">
                    <Button size="sm" variant="ghost" className="h-6 px-2 text-[11px]">
                      Editar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </DataCard>
        </TabsContent>

        {/* ── SNMP tab ───────────────────────────────────────────────────────── */}
        <TabsContent value="snmp">
          <DataCard title="Configurações SNMP" description="Parâmetros de coleta de dados das impressoras">
            <div className="flex flex-col gap-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-foreground">
                    Comunidade SNMP Padrão
                  </label>
                  <input
                    type="text"
                    defaultValue="public"
                    className="h-9 w-full rounded-md border border-input bg-muted/40 px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/50 transition-colors"
                  />
                  <p className="text-[11px] text-muted-foreground">
                    Comunidade SNMP v2c padrão para polling automático
                  </p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-foreground">
                    Intervalo de Polling (segundos)
                  </label>
                  <input
                    type="number"
                    defaultValue={300}
                    min={60}
                    max={3600}
                    className="h-9 w-full rounded-md border border-input bg-muted/40 px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/50 transition-colors"
                  />
                  <p className="text-[11px] text-muted-foreground">
                    Frequência de coleta de dados (mínimo: 60s)
                  </p>
                </div>
              </div>
              <Separator className="opacity-30" />
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/20 border border-border/40">
                <span className="relative flex size-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                <span className="text-xs text-muted-foreground">
                  Polling SNMP ativo · último ciclo:{" "}
                  <span className="font-medium text-foreground">18/05/2026 às 13:45</span>
                </span>
              </div>
            </div>
          </DataCard>
        </TabsContent>

        {/* ── Notifications tab ──────────────────────────────────────────────── */}
        <TabsContent value="notifications">
          <DataCard
            title="Configurações de Notificação"
            description="Alertas e canais de comunicação"
          >
            <div className="flex flex-col gap-4">
              {[
                {
                  label: "Toner crítico (≤ 10%)",
                  description: "Notificar quando o nível de toner atingir nível crítico",
                  defaultChecked: true,
                },
                {
                  label: "Toner baixo (≤ 25%)",
                  description: "Notificar quando o nível de toner estiver baixo",
                  defaultChecked: true,
                },
                {
                  label: "Impressora offline",
                  description: "Notificar quando uma impressora parar de responder ao SNMP",
                  defaultChecked: true,
                },
                {
                  label: "Cota de impressão (80%)",
                  description: "Notificar usuários ao atingirem 80% da cota mensal",
                  defaultChecked: true,
                },
                {
                  label: "Estoque mínimo",
                  description: "Notificar quando o estoque de toners atingir o mínimo configurado",
                  defaultChecked: false,
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start justify-between gap-4 py-2 border-b border-border/20 last:border-0">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                    <span className="text-xs text-muted-foreground">{item.description}</span>
                  </div>
                  <div
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${item.defaultChecked ? "bg-primary" : "bg-muted/60"}`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-md transition-transform ${item.defaultChecked ? "translate-x-4" : "translate-x-0"}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </DataCard>
        </TabsContent>

        {/* ── AI tab ─────────────────────────────────────────────────────────── */}
        <TabsContent value="ai">
          <DataCard title="Integração com IA" description="Configuração da API de Inteligência Artificial">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-foreground">
                  Chave de API OpenAI / Gemini
                </label>
                <input
                  type="password"
                  placeholder="sk-••••••••••••••••••••••••••••••••"
                  className="h-9 w-full rounded-md border border-input bg-muted/40 px-3 text-sm font-mono text-foreground placeholder:text-muted-foreground/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/50 transition-colors"
                />
                <p className="text-[11px] text-muted-foreground">
                  Chave usada para gerar insights automáticos e resumos executivos
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-foreground">Modelo padrão</label>
                <select className="h-9 w-full rounded-md border border-input bg-muted/40 px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/50 transition-colors">
                  <option value="gpt-4o-mini">gpt-4o-mini (recomendado)</option>
                  <option value="gpt-4o">gpt-4o</option>
                  <option value="gemini-1.5-pro">gemini-1.5-pro</option>
                </select>
              </div>
              <Separator className="opacity-30" />
              <div className="flex items-center gap-3 p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
                <Sparkles className="size-4 text-amber-500 shrink-0" />
                <span className="text-xs text-muted-foreground">
                  Configure a chave de API para habilitar a geração automática de insights e
                  relatórios executivos com IA.
                </span>
              </div>
            </div>
          </DataCard>
        </TabsContent>

        {/* ── Audit tab ──────────────────────────────────────────────────────── */}
        <TabsContent value="audit">
          <DataCard
            title="Logs de Auditoria"
            description="Histórico de ações realizadas no sistema"
          >
            <EmptyState
              icon={Shield}
              title="Nenhum log registrado"
              description="O histórico de ações do sistema aparecerá aqui quando integrado ao Supabase"
              size="sm"
            />
          </DataCard>
        </TabsContent>
      </Tabs>
    </>
  );
}

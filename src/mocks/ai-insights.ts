import type { AiInsight } from "@/types";

// ─── AI Insights ──────────────────────────────────────────────────────────────
// metadata carries: severity, confidence_score, recommendation, affected_entity.
// insight_types: waste_detection | cost_reduction | esg_analysis |
//                anomaly_detection | executive_summary

export const MOCK_AI_INSIGHTS: AiInsight[] = [
  {
    id: "insight-01",
    insight_type: "anomaly_detection",
    title: "Impressora prn-19 consumindo toner cyan 4× acima da média",
    description:
      "A HP Color LaserJet M479fdw da Diretoria (prn-19) consumiu o cartucho cyan em 23 dias — ciclo médio esperado é de 90 dias para o volume de impressão do setor. Possível vazamento interno ou miscalibração de perfil de cor.",
    metadata: {
      severity: "critical",
      confidence_score: 0.94,
      recommendation:
        "Agendar manutenção preventiva imediata. Verificar calibração de perfil de cor e estado do fusor.",
      affected_entity: "prn-19",
      affected_department: "Diretoria",
      estimated_extra_cost_brl: 420,
    },
    generated_at: "2026-05-17T08:00:00Z",
  },
  {
    id: "insight-02",
    insight_type: "waste_detection",
    title: "3 usuários representam 42% do desperdício colorido no Comercial",
    description:
      "Carlos Mendes, Rafael Costa e outros 1 usuário do setor Comercial imprimiram 4.730 páginas coloridas desnecessárias neste mês — documentos internos e rascunhos que poderiam ser impressos em preto e branco, gerando um custo adicional estimado de R$ 991.",
    metadata: {
      severity: "high",
      confidence_score: 0.88,
      recommendation:
        "Implementar regra de impressão que force modo B&W para documentos internos. Notificar usuários sobre impacto de custo.",
      affected_department: "Comercial",
      affected_users: ["user-03", "user-07"],
      waste_pages: 4730,
      estimated_waste_cost_brl: 991,
    },
    generated_at: "2026-05-16T08:00:00Z",
  },
  {
    id: "insight-03",
    insight_type: "cost_reduction",
    title: "Consolidação de impressoras no Financeiro pode economizar R$ 780/mês",
    description:
      "O setor Financeiro opera 3 impressoras (prn-04, prn-05, prn-18) com taxa de utilização média de 31%. Consolidar para 2 dispositivos reduziria custos de consumíveis e manutenção sem impactar produtividade. Economia projetada: R$ 780/mês.",
    metadata: {
      severity: "medium",
      confidence_score: 0.82,
      recommendation:
        "Desativar prn-05 (menor volume) e redistribuir usuários para prn-04 e prn-18. Manter prn-05 em standby para picos.",
      affected_department: "Financeiro",
      affected_printers: ["prn-04", "prn-05", "prn-18"],
      estimated_savings_brl: 780,
      current_utilization_percent: 31,
    },
    generated_at: "2026-05-15T08:00:00Z",
  },
  {
    id: "insight-04",
    insight_type: "esg_analysis",
    title: "Meta ESG Q1 2026 superada: 17.8 árvores preservadas",
    description:
      "No primeiro trimestre de 2026, a frota de impressão preservou o equivalente a 17.8 árvores por meio da redução de 10% no consumo de papel vs. Q4 2025. Isso representa 123% da meta trimestral estabelecida de 14.5 árvores.",
    metadata: {
      severity: "info",
      confidence_score: 0.99,
      recommendation:
        "Manter iniciativas de duplex obrigatório e restrição de impressão colorida. Considerar aumentar meta para Q2 2026.",
      period: "Q1 2026",
      trees_target: 14.5,
      trees_achieved: 17.8,
      achievement_percent: 122.8,
      paper_reduction_percent: 10,
    },
    generated_at: "2026-04-05T08:00:00Z",
  },
  {
    id: "insight-05",
    insight_type: "cost_reduction",
    title: "Migração para impressão duplex pode reduzir papel em 35%",
    description:
      "Análise das últimas 4 semanas indica que 68% dos trabalhos de impressão são simplex (uma face). Ativar duplex obrigatório como padrão reduziria o consumo de papel em até 35%, gerando economia estimada de R$ 1.050/mês.",
    metadata: {
      severity: "medium",
      confidence_score: 0.85,
      recommendation:
        "Configurar driver padrão para duplex em todas as impressoras via GPO. Estimar impacto por setor antes do rollout.",
      simplex_percent: 68,
      estimated_paper_reduction_percent: 35,
      estimated_savings_brl: 1050,
    },
    generated_at: "2026-05-14T08:00:00Z",
  },
  {
    id: "insight-06",
    insight_type: "anomaly_detection",
    title: "Pico de impressão fora do horário comercial detectado no Operacional",
    description:
      "Entre 22h e 6h dos últimos 14 dias, foram registrados 1.840 trabalhos de impressão no setor Operacional (prn-12, prn-13). Volume 310% acima da média histórica noturna. Possível uso não autorizado ou processo automatizado não catalogado.",
    metadata: {
      severity: "high",
      confidence_score: 0.91,
      recommendation:
        "Auditar logs de autenticação das impressoras. Verificar se há processo de batch noturno legítimo. Avaliar restrição de horário.",
      affected_printers: ["prn-12", "prn-13"],
      affected_department: "Operacional",
      off_hours_jobs: 1840,
      baseline_off_hours_jobs: 449,
    },
    generated_at: "2026-05-13T08:00:00Z",
  },
  {
    id: "insight-07",
    insight_type: "waste_detection",
    title: "58% das impressões do Marketing são de alta saturação de cor",
    description:
      "O setor de Marketing imprime materiais com cobertura de toner acima de 80% em média, consumindo toner color 2.4× mais rápido que outros setores. Utilizar impressão em modo econômico ou terceirizar materiais gráficos de alta qualidade poderia reduzir custos em R$ 640/mês.",
    metadata: {
      severity: "medium",
      confidence_score: 0.79,
      recommendation:
        "Ativar modo EcoColor para provas e rascunhos. Usar gráfica externa apenas para materiais finais de alta qualidade.",
      affected_department: "Marketing",
      high_coverage_percent: 58,
      toner_consumption_multiplier: 2.4,
      estimated_savings_brl: 640,
    },
    generated_at: "2026-05-12T08:00:00Z",
  },
  {
    id: "insight-08",
    insight_type: "cost_reduction",
    title: "Negociação de contrato de toner pode gerar economia de 14%",
    description:
      "A empresa utiliza predominantemente cartuchos HP originais e Samsung originais. Com base no volume anual projetado de R$ 84.000 em consumíveis, uma licitação com 3 fornecedores alternativos certificados poderia gerar desconto médio de 14%, equivalente a R$ 11.760/ano.",
    metadata: {
      severity: "low",
      confidence_score: 0.74,
      recommendation:
        "Mapear consumo anual por modelo de toner. Solicitar cotações para Katun, Print-Rite e fornecedores locais certificados HP/Samsung.",
      annual_toner_spend_brl: 84000,
      estimated_discount_percent: 14,
      estimated_annual_savings_brl: 11760,
    },
    generated_at: "2026-05-10T08:00:00Z",
  },
  {
    id: "insight-09",
    insight_type: "executive_summary",
    title: "Resumo Executivo — Abril 2026",
    description:
      "Em abril de 2026, a frota de 20 impressoras processou 55.300 páginas (↓12% vs. março) com custo total de R$ 5.530. O setor Comercial manteve liderança em volume, com 11.250 páginas e 42% de impressões coloridas. 3 dos 4 KPIs de gestão de impressão ficaram dentro da meta. O KPI de 'custo por página colorida' ficou 8% acima do target (R$ 0,47 vs. meta de R$ 0,43).",
    metadata: {
      severity: "info",
      confidence_score: 1.0,
      period: "2026-04",
      total_pages: 55300,
      total_cost_brl: 5530,
      kpis_on_target: 3,
      kpis_total: 4,
      color_cost_per_page_actual: 0.47,
      color_cost_per_page_target: 0.43,
    },
    generated_at: "2026-05-02T08:00:00Z",
  },
  {
    id: "insight-10",
    insight_type: "anomaly_detection",
    title: "HP LaserJet M507dn (prn-04) com consumo de toner 2.8× acima da média",
    description:
      "A impressora prn-04 do Financeiro registrou troca de toner 4 vezes nos últimos 90 dias, enquanto o ciclo esperado para o volume do setor é de uma troca a cada 35 dias. A variação pode indicar desgaste no fusor ou cartuchos de baixo yield sendo utilizados.",
    metadata: {
      severity: "high",
      confidence_score: 0.87,
      recommendation:
        "Verificar se cartuchos CF287A (alta capacidade) estão sendo utilizados. Inspecionar fusor e rolo de transferência.",
      affected_entity: "prn-04",
      affected_department: "Financeiro",
      toner_changes_90d: 4,
      expected_changes_90d: 1.5,
    },
    generated_at: "2026-05-08T08:00:00Z",
  },
  {
    id: "insight-11",
    insight_type: "esg_analysis",
    title: "Projeção 2026: 75 árvores preservadas se tendência atual continuar",
    description:
      "Com base no desempenho YTD (Jan–Mai 2026) e ajuste sazonal, a frota está projetada para preservar o equivalente a 75 árvores até dezembro de 2026. Isso superaria a meta anual de 40 árvores em 87.5% e seria o melhor resultado desde a implantação do programa ESG em 2023.",
    metadata: {
      severity: "info",
      confidence_score: 0.78,
      recommendation:
        "Divulgar projeção para comitê ESG. Considerar revisão da meta anual para 60 árvores para manter o programa desafiador.",
      ytd_trees_preserved: 30.2,
      projected_annual_trees: 75,
      current_annual_target: 40,
      achievement_projection_percent: 187.5,
    },
    generated_at: "2026-05-06T08:00:00Z",
  },
  {
    id: "insight-12",
    insight_type: "cost_reduction",
    title: "Regras de impressão no Jurídico podem economizar R$ 1.200/mês",
    description:
      "O setor Jurídico imprime 68% dos documentos sem autenticação de usuário, impossibilitando auditoria de custos individuais. Implementar pull-printing (liberação por PIN) eliminaria impressões esquecidas na bandeja e permitiria alocação de custos por advogado.",
    metadata: {
      severity: "medium",
      confidence_score: 0.83,
      recommendation:
        "Implementar Papercut ou módulo de pull-printing nativo nas impressoras Brother MFC-L8900CDW e HP Color M479fdw do Jurídico.",
      affected_department: "Jurídico",
      unauthenticated_print_percent: 68,
      estimated_savings_brl: 1200,
      affected_printers: ["prn-08", "prn-09"],
    },
    generated_at: "2026-05-04T08:00:00Z",
  },
  {
    id: "insight-13",
    insight_type: "waste_detection",
    title: "Cota do setor Operacional atinge 92% — risco de estouro antes do fim do mês",
    description:
      "Gustavo Moura (552 de 600 páginas) e Bruno Santos (480 de 600 páginas) no setor Operacional estão no ritmo de exceder suas cotas mensais em 3 e 5 dias, respectivamente. O setor registra um aumento de 18% no volume vs. maio de 2025.",
    metadata: {
      severity: "high",
      confidence_score: 0.93,
      recommendation:
        "Notificar usuários sobre aproximação de cota. Revisar se cotas operacionais refletem necessidade real ou se devem ser ajustadas.",
      affected_users: ["user-13", "user-09"],
      affected_department: "Operacional",
      days_to_quota_breach_user13: 3,
      days_to_quota_breach_user09: 5,
      dept_volume_growth_yoy: 18,
    },
    generated_at: "2026-05-15T08:00:00Z",
  },
  {
    id: "insight-14",
    insight_type: "esg_analysis",
    title: "CO₂ evitado em maio: 231.9 kg equivalente",
    description:
      "As iniciativas de redução de impressão desnecessária e duplex evitaram a emissão de 231.9 kg de CO₂ equivalente em maio de 2026 (parcial até dia 18). Isso equivale a 1.159 km percorridos por um carro médio. A redução é de 4.8 toneladas anualizadas.",
    metadata: {
      severity: "info",
      confidence_score: 0.96,
      period: "2026-05 (parcial)",
      co2_saved_kg: 231.9,
      car_km_equivalent: 1159,
      annualized_tonnes: 4.8,
      methodology: "GHG Protocol Scope 3 — paper lifecycle",
    },
    generated_at: "2026-05-18T07:00:00Z",
  },
  {
    id: "insight-15",
    insight_type: "executive_summary",
    title: "Resumo Executivo — Q1 2026",
    description:
      "No primeiro trimestre de 2026, a plataforma PrintGuard AI gerenciou 149.100 páginas impressas em 20 impressoras, com custo total de R$ 14.910. Destaques: redução de 8% no custo por página vs. Q4 2025; programa de cotas evitou R$ 4.200 em impressões excessivas; 17.8 árvores preservadas via ações ESG — 23% acima da meta trimestral.",
    metadata: {
      severity: "info",
      confidence_score: 1.0,
      period: "Q1 2026",
      total_pages: 149100,
      total_cost_brl: 14910,
      cost_per_page_reduction_percent: 8,
      quota_savings_brl: 4200,
      trees_preserved: 17.8,
      trees_target: 14.5,
      trees_vs_target_percent: 122.8,
    },
    generated_at: "2026-04-03T08:00:00Z",
  },
];

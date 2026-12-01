"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Search,
  Calendar,
  Flame,
  ArrowRight,
  Trophy,
  CheckCircle,
} from "lucide-react";

interface CampaignItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  prizeValue: number;
  ticketPrice: number;
  totalTickets: number;
  soldTickets: number;
  percentSold: number;
  remainingTickets: number;
  drawDate: string;
  status: "ACTIVE" | "COMPLETED";
  coverImageUrl: string;
  galleryImages: string[];
  winner?: {
    winningTicketNumber: string;
    winnerName: string;
    awardedAt: string;
  } | null;
}

export default function HomePage() {
  const [heroCampaign, setHeroCampaign] = useState<CampaignItem | null>(null);
  const [campaigns, setCampaigns] = useState<CampaignItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterTab, setFilterTab] = useState<"all" | "active" | "completed">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const [cRes, uRes] = await Promise.all([
          fetch("/api/campaigns", { cache: "no-store" }),
          fetch("/api/auth/me", { cache: "no-store" }).catch(() => null),
        ]);
        const data = await cRes.json();
        setHeroCampaign(data.heroCampaign);
        setCampaigns(data.campaigns || []);

        if (uRes && uRes.ok) {
          const uData = await uRes.json();
          if (uData?.user?.role === "ADMIN") {
            setIsAdmin(true);
          }
        }
      } catch (err) {
        console.error("Error loading campaigns:", err);
      } finally {
        setLoading(false);
      }
    }
    loadInitialData();
  }, []);

  const filteredCampaigns = campaigns.filter((c) => {
    if (heroCampaign && c.id === heroCampaign.id && filterTab !== "completed") {
      return false;
    }

    if (filterTab === "active" && c.status !== "ACTIVE") return false;
    if (filterTab === "completed" && c.status !== "COMPLETED") return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = c.title.toLowerCase().includes(q);
      const matchDesc = c.description.toLowerCase().includes(q);
      const matchWinner = c.winner?.winnerName.toLowerCase().includes(q);
      return matchTitle || matchDesc || matchWinner;
    }

    return true;
  });

  return (
    <div className="flex flex-col w-full pb-20 bg-[#F5F5F7] dark:bg-[#000000] text-[#1D1D1F] dark:text-white min-h-screen transition-colors duration-200">
      {/* 0. Barra Rápida de Gestão exclusiva para Administrador logado */}
      {isAdmin && (
        <aside className="w-full bg-emerald-950 text-white border-b border-emerald-900/60 px-4 sm:px-6 py-2.5 shadow-md">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FACC15] animate-pulse"></span>
              <span className="font-black text-[#FACC15] uppercase tracking-wider text-[11px]">
                Modo Administrador Ativo
              </span>
              <span className="hidden md:inline text-emerald-200/80">• Acesso Rápido ao Painel</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/admin/dashboard"
                className="px-3 py-1 rounded-lg bg-emerald-900/80 hover:bg-emerald-800 text-emerald-100 font-bold border border-emerald-700/60 transition-colors flex items-center gap-1.5"
              >
                <span>📊 Dashboard</span>
              </Link>
              <Link
                href="/admin/desempenho"
                className="px-3 py-1 rounded-lg bg-emerald-900/80 hover:bg-emerald-800 text-emerald-100 font-bold border border-emerald-700/60 transition-colors flex items-center gap-1.5"
              >
                <span>📈 Desempenho</span>
              </Link>
              <Link
                href="/admin/campanhas"
                className="px-3 py-1 rounded-lg bg-emerald-900/80 hover:bg-emerald-800 text-emerald-100 font-bold border border-emerald-700/60 transition-colors flex items-center gap-1.5"
              >
                <span>🎫 Campanhas &amp; Fotos</span>
              </Link>
              <Link
                href="/admin/ganhadores"
                className="px-3 py-1 rounded-lg bg-emerald-900/80 hover:bg-emerald-800 text-emerald-100 font-bold border border-emerald-700/60 transition-colors flex items-center gap-1.5"
              >
                <span>🏆 Ganhadores</span>
              </Link>
            </div>
          </div>
        </aside>
      )}

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-10">
        {/* 1. HERO CARD — MAIOR PRÊMIO ATIVO */}
        {loading ? (
          <div className="w-full h-96 rounded-3xl bg-neutral-200 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 animate-pulse"></div>
        ) : heroCampaign ? (
          <section className="w-full relative rounded-3xl overflow-hidden shadow-xl dark:shadow-2xl bg-white dark:bg-[#0D1117] border border-slate-200/90 dark:border-neutral-800 transition-colors">
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px]">
              {/* Left Image Side */}
              <Link
                href={`/campanha/${heroCampaign.id}`}
                className="lg:col-span-7 relative min-h-[300px] sm:min-h-[400px] lg:min-h-full overflow-hidden bg-black group block"
              >
                <img
                  src={heroCampaign.coverImageUrl}
                  alt={heroCampaign.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent lg:hidden"></div>

                {/* Micro Floating Badges */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FACC15] text-neutral-950 text-xs shadow-lg uppercase tracking-wider font-black">
                    <Trophy className="w-3.5 h-3.5 text-neutral-950" />
                    MAIOR PRÊMIO ATIVO
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#10B981] text-white text-xs shadow-lg font-bold">
                    <Flame className="w-3.5 h-3.5" />
                    Adquira Já!
                  </span>
                </div>

                {/* Bottom image metadata for desktop */}
                <div className="hidden lg:flex absolute bottom-5 left-6 right-6 items-center justify-between text-white p-3.5 rounded-2xl bg-black/80 backdrop-blur-md border border-white/10 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider">
                        Auditoria Oficial
                      </p>
                      <p className="text-xs font-extrabold text-white">
                        Loteria Federal &bull; Números de 0000 a 9999
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-emerald-400 font-extrabold">
                      Edição Especial
                    </p>
                    <p className="text-[11px] text-neutral-300">
                      Cotas Instantâneas Ativas
                    </p>
                  </div>
                </div>
              </Link>

              {/* Right Content & Action Panel */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white dark:bg-[#0D1117]">
                <div className="space-y-4">
                  {/* Category & Date */}
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 text-xs font-bold uppercase tracking-wider">
                      {heroCampaign.subtitle || "Edição Especial"}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-[#10B981] font-bold bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-2.5 py-1 rounded-full">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(heroCampaign.drawDate).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  {/* Titles */}
                  <div>
                    <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                      {heroCampaign.title}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 mt-1.5 line-clamp-3 leading-relaxed">
                      {heroCampaign.description}
                    </p>
                  </div>

                  {/* Price & Highlight Box */}
                  <div className="p-4 rounded-2xl bg-[#F5F5F7] dark:bg-black border border-slate-200/80 dark:border-neutral-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase text-slate-500 dark:text-neutral-400 font-bold tracking-wider block">
                        Valor por Cota
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-sm font-bold text-slate-600 dark:text-neutral-400">R$</span>
                        <span className="text-3xl font-black text-[#0E7A3E] dark:text-[#10B981] tracking-tight">
                          {heroCampaign.ticketPrice.toFixed(2).replace(".", ",")}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center gap-1 text-amber-800 dark:text-amber-300 text-[11px] font-extrabold bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/60 px-2.5 py-1 rounded-lg">
                        <Sparkles className="w-3 h-3 text-amber-600 dark:text-amber-400" /> Cotas Premiadas
                      </span>
                      <p className="text-[11px] text-slate-500 dark:text-neutral-400 mt-1">
                        Até R$ 10.000 no Pix na hora
                      </p>
                    </div>
                  </div>

                  {/* Real-time Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-600 dark:text-neutral-400 flex items-center gap-1">
                        <Flame className="w-4 h-4 text-[#0E7A3E] dark:text-[#10B981]" />
                        Andamento das Vendas
                      </span>
                      <span className="text-[#0E7A3E] dark:text-[#10B981] font-extrabold">
                        {heroCampaign.percentSold}% Vendido
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-neutral-900 border border-slate-300/60 dark:border-neutral-800 overflow-hidden p-0.5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0E7A3E] to-[#10B981] transition-all duration-1000 shadow-sm"
                        style={{ width: `${Math.max(5, heroCampaign.percentSold)}%` }}
                      ></div>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-neutral-400 text-right">
                      Restam poucos bilhetes de 0000 a 9999!
                    </p>
                  </div>

                  {/* Quick Preset Buttons preview */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-bold text-slate-500 dark:text-neutral-400 uppercase tracking-wider block">
                      Escolha rápida de cotas
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <Link
                        href={`/campanha/${heroCampaign.id}?qty=50`}
                        className="py-2 rounded-xl bg-slate-100 dark:bg-neutral-900 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 hover:text-emerald-800 dark:hover:text-emerald-300 border border-slate-200 dark:border-neutral-800 text-xs font-bold text-slate-800 dark:text-neutral-200 text-center transition-all"
                      >
                        +50
                      </Link>
                      <Link
                        href={`/campanha/${heroCampaign.id}?qty=100`}
                        className="py-2 rounded-xl bg-slate-100 dark:bg-neutral-900 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 hover:text-emerald-800 dark:hover:text-emerald-300 border border-slate-200 dark:border-neutral-800 text-xs font-bold text-slate-800 dark:text-neutral-200 text-center transition-all"
                      >
                        +100
                      </Link>
                      <Link
                        href={`/campanha/${heroCampaign.id}?qty=500`}
                        className="py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 text-[#0E7A3E] dark:text-[#10B981] border border-emerald-300 dark:border-emerald-700/70 hover:bg-[#10B981] hover:text-white text-xs font-black text-center transition-all relative"
                      >
                        <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 py-0.2 rounded-full bg-amber-400 text-neutral-950 text-[8px] font-black uppercase">
                          TOP
                        </span>
                        +500
                      </Link>
                      <Link
                        href={`/campanha/${heroCampaign.id}?qty=1000`}
                        className="py-2 rounded-xl bg-slate-100 dark:bg-neutral-900 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 hover:text-emerald-800 dark:hover:text-emerald-300 border border-slate-200 dark:border-neutral-800 text-xs font-bold text-slate-800 dark:text-neutral-200 text-center transition-all"
                      >
                        +1.000
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Action CTA Button */}
                <div className="pt-6 space-y-2">
                  <Link
                    href={`/campanha/${heroCampaign.id}`}
                    className="w-full py-4 px-6 rounded-2xl bg-[#0E7A3E] hover:bg-[#16A34A] dark:bg-[#10B981] dark:hover:bg-[#0E7A3E] text-white text-base font-extrabold transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_8px_25px_rgba(16,185,129,0.3)] active:scale-[0.98]"
                  >
                    <span>Comprar agora / Participar do Sorteio</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>

                  <p className="text-[11px] text-slate-500 dark:text-neutral-400 text-center flex items-center justify-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-[#0E7A3E] dark:text-[#10B981]" />
                    <span>Pagamento instantâneo via Pix com confirmação automática.</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Micro-cards de Vantagens da Campanha */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/80 dark:divide-neutral-800 bg-slate-50 dark:bg-black/60 border-t border-slate-200/80 dark:border-neutral-800">
              <div className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-900 text-[#0E7A3E] dark:text-[#10B981] flex items-center justify-center shrink-0 border border-slate-200 dark:border-neutral-800">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    100% Auditado pela Loteria Federal
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-neutral-400">
                    Sorteio baseado na extração oficial da CEF
                  </p>
                </div>
              </div>

              <div className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-900 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 border border-slate-200 dark:border-neutral-800">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    Cotas Premiadas Instantâneas
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-neutral-400">
                    Comprou a cota premiada, recebeu o PIX na hora
                  </p>
                </div>
              </div>

              <div className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-900 text-[#0E7A3E] dark:text-[#10B981] flex items-center justify-center shrink-0 border border-slate-200 dark:border-neutral-800">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    Pagamento Instantâneo via PIX
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-neutral-400">
                    Seus números confirmados em menos de 10 segundos
                  </p>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {/* 2. BARRA DE BUSCA E FILTROS */}
        <section className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#0D1117] p-4 sm:p-5 rounded-2xl shadow-sm dark:shadow-xl border border-slate-200/90 dark:border-neutral-800 transition-colors">
          {/* Tabs Filter */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-black rounded-xl border border-slate-200 dark:border-neutral-800 shrink-0 overflow-x-auto">
            <button
              onClick={() => setFilterTab("all")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterTab === "all"
                  ? "bg-[#0E7A3E] dark:bg-[#10B981] text-white shadow-sm"
                  : "text-slate-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              Todas as Campanhas
            </button>
            <button
              onClick={() => setFilterTab("active")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                filterTab === "active"
                  ? "bg-[#0E7A3E] dark:bg-[#10B981] text-white shadow-sm"
                  : "text-slate-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              <span>Em Andamento</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            </button>
            <button
              onClick={() => setFilterTab("completed")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterTab === "completed"
                  ? "bg-slate-700 text-white shadow-sm"
                  : "text-slate-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              Concluídas / Encerradas
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-neutral-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por prêmio (Hilux, Ducati, Porsche, Pix)..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#10B981] transition-all placeholder:text-slate-400 dark:placeholder:text-neutral-500"
            />
          </div>
        </section>

        {/* 3. LISTAGEM SECUNDÁRIA DE SORTEIOS */}
        <section id="campanhas" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Sorteios Disponíveis &amp; Anteriores
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400">
                Escolha a sua sorte e garanta seus bilhetes antes que acabem
              </p>
            </div>
          </div>

          {filteredCampaigns.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-[#0D1117] rounded-3xl border border-slate-200 dark:border-neutral-800 shadow-sm space-y-2">
              <Trophy className="w-10 h-10 text-slate-400 dark:text-neutral-600 mx-auto" />
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Nenhuma campanha encontrada com esse filtro.
              </p>
              <p className="text-xs text-slate-500 dark:text-neutral-400">
                Tente alterar os termos da busca ou selecionar outra aba.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCampaigns.map((camp) => {
                const isCompleted = camp.status === "COMPLETED";

                return (
                  <article
                    key={camp.id}
                    className="flex flex-col bg-white dark:bg-[#0D1117] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl dark:shadow-xl transition-all duration-300 border border-slate-200/90 dark:border-neutral-800 hover:border-slate-300 dark:hover:border-neutral-700 group"
                  >
                    {/* Card Image */}
                    <Link
                      href={`/campanha/${camp.id}`}
                      className="relative h-56 bg-black overflow-hidden block"
                    >
                      <img
                        src={camp.coverImageUrl}
                        alt={camp.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Status Badges */}
                      <div className="absolute top-3 left-3 flex gap-2">
                        {isCompleted ? (
                          <span className="px-3 py-1 rounded-md bg-neutral-900/90 border border-neutral-700 text-neutral-200 text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-md">
                            <CheckCircle className="w-3.5 h-3.5" />
                            Concluído
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-md bg-[#0E7A3E] dark:bg-[#10B981] text-white text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-md">
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                            Adquira já!
                          </span>
                        )}
                      </div>

                      {/* Ticket price or Draw Date overlay */}
                      <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-black/85 backdrop-blur-md text-white font-extrabold text-xs shadow-md border border-white/10">
                        {isCompleted ? (
                          <span>Sorteio Realizado</span>
                        ) : (
                          <span>
                            R$ {camp.ticketPrice.toFixed(2).replace(".", ",")}{" "}
                            <span className="font-normal text-neutral-400 text-[10px]">
                              / cota
                            </span>
                          </span>
                        )}
                      </div>
                    </Link>

                    {/* Card Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-slate-500 dark:text-neutral-400 text-xs">
                          <span className="flex items-center gap-1 text-[#0E7A3E] dark:text-[#10B981] font-bold">
                            <Calendar className="w-3.5 h-3.5" />
                            Sorteio:{" "}
                            {new Date(camp.drawDate).toLocaleDateString("pt-BR", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                            })}
                          </span>
                          <span className="font-medium text-[11px]">Loteria Federal</span>
                        </div>

                        <h3 className="font-extrabold text-base text-slate-900 dark:text-white line-clamp-2 group-hover:text-[#0E7A3E] dark:group-hover:text-[#10B981] transition-colors">
                          {camp.title}
                        </h3>

                        <p className="text-xs text-slate-600 dark:text-neutral-400 line-clamp-2">
                          {camp.description}
                        </p>
                      </div>

                      {/* Progress or Winner Card */}
                      <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-neutral-800">
                        {isCompleted ? (
                          <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-900 border border-slate-200/80 dark:border-neutral-800 flex items-center gap-2.5">
                            <Trophy className="w-5 h-5 text-amber-500 dark:text-amber-400 shrink-0" />
                            <div className="overflow-hidden">
                              <p className="text-[10px] text-slate-500 dark:text-neutral-400 font-bold uppercase">
                                Ganhador Oficial
                              </p>
                              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {camp.winner?.winnerName || "Ganhador Homologado"}{" "}
                                <span className="text-[#0E7A3E] dark:text-[#10B981] font-mono font-normal">
                                  (Cota #{camp.winner?.winningTicketNumber || "0000"})
                                </span>
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <div className="flex justify-between text-xs font-bold mb-1">
                              <span className="text-slate-500 dark:text-neutral-400">Vendido</span>
                              <span className="text-[#0E7A3E] dark:text-[#10B981] font-extrabold">
                                {camp.percentSold}%
                              </span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-neutral-900 border border-slate-300/50 dark:border-neutral-800 overflow-hidden">
                              <div
                                className="h-full bg-[#0E7A3E] dark:bg-[#10B981] rounded-full transition-all duration-700"
                                style={{ width: `${Math.max(5, camp.percentSold)}%` }}
                              ></div>
                            </div>
                          </div>
                        )}

                        {/* Button */}
                        <Link
                          href={`/campanha/${camp.id}`}
                          className={`w-full py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95 ${
                            isCompleted
                              ? "bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-800 dark:text-neutral-200"
                              : "bg-[#0E7A3E] hover:bg-[#16A34A] dark:bg-[#10B981] dark:hover:bg-[#0E7A3E] text-white shadow-emerald-900/20"
                          }`}
                        >
                          <span>{isCompleted ? "Ver Resultado e Detalhes" : "Participar do Sorteio"}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Lock,
  Search,
  Calendar,
  Flame,
  ArrowRight,
  Trophy,
  CheckCircle,
  Plus,
  Minus,
  Award,
  ChevronDown,
  ChevronRight,
  QrCode,
  Copy,
  Check,
  Eye,
  Loader2,
  Phone,
  Ticket,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import PixModal from "@/components/PixModal";
import AuthModal from "@/components/AuthModal";
import { OFFICIAL_PIX_KEY_DISPLAY } from "@/lib/pix-emv";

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
  promoPackages?: number[];
  winner?: {
    winningTicketNumber: string;
    winnerName: string;
    awardedAt: string;
  } | null;
}

interface WinnerItem {
  id: string;
  campaignId: string;
  campaignTitle: string;
  winnerName: string;
  maskedPhone: string;
  winningTicketNumber: string;
  winnerPhotoUrl: string | null;
  awardedAt: string;
}

export default function LandingPage() {
  const [heroCampaign, setHeroCampaign] = useState<CampaignItem | null>(null);
  const [campaigns, setCampaigns] = useState<CampaignItem[]>([]);
  const [winners, setWinners] = useState<WinnerItem[]>([]);
  const [topBuyers, setTopBuyers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filtros da vitrine Bento Grid
  const [filterTab, setFilterTab] = useState<"all" | "active" | "completed">("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Mini-Carrinho Express
  const [selectedQty, setSelectedQty] = useState<number>(100);
  const [buyerPixKey, setBuyerPixKey] = useState<string>("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  // Modais de Checkout e Autenticação
  const [pixModalOpen, setPixModalOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<any>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // FAQ Acordeão state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Carregar dados das campanhas e dos ganhadores
  useEffect(() => {
    async function loadData() {
      try {
        const [cRes, wRes] = await Promise.all([
          fetch("/api/campaigns"),
          fetch("/api/winners").catch(() => null),
        ]);

        const cData = await cRes.json();
        setHeroCampaign(cData.heroCampaign || null);
        setCampaigns(cData.campaigns || []);

        if (wRes && wRes.ok) {
          const wData = await wRes.json();
          setWinners(wData.winners || []);
        }

        // Se houver campanha hero, carregar ranking de top compradores
        if (cData.heroCampaign?.id) {
          try {
            const detailRes = await fetch(`/api/campaigns/${cData.heroCampaign.id}`);
            const detailData = await detailRes.json();
            if (detailData.ranking) {
              setTopBuyers(detailData.ranking.slice(0, 3));
            }
          } catch {}
        }
      } catch (err) {
        console.error("Erro ao carregar dados da landing page:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Preço unitário e total dinâmico da Hero Campaign
  const ticketPrice = heroCampaign?.ticketPrice || 0.06;
  const totalAmount = parseFloat((selectedQty * ticketPrice).toFixed(2));

  // Pacotes rápidos de seleção
  const quickPackages = [30, 50, 100, 2000];

  // Ação de Checkout Direto no Mini-Carrinho Express
  const handleExpressCheckout = async () => {
    if (!heroCampaign) return;
    setCheckoutError(null);

    // Validação de chave Pix para premiações
    if (!buyerPixKey.trim()) {
      setCheckoutError("Informe sua chave Pix (telefone, CPF ou e-mail) para o recebimento de prêmios.");
      return;
    }

    setCheckoutLoading(true);
    try {
      const res = await fetch("/api/orders/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId: heroCampaign.id,
          quantity: selectedQty,
          pixKey: buyerPixKey.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.requireLogin) {
          setAuthModalOpen(true);
          return;
        }
        setCheckoutError(data.error || "Erro ao gerar cobrança Pix.");
        return;
      }

      // Pedido gerado com sucesso -> Abrir PixModal oficial direto na tela
      setCurrentOrder(data.order);
      setPixModalOpen(true);
    } catch {
      setCheckoutError("Erro de conexão com o gateway Pix. Tente novamente.");
    } finally {
      setCheckoutLoading(false);
    }
  };

  // Filtragem das campanhas para o Bento Grid
  const filteredCampaigns = campaigns.filter((c) => {
    if (filterTab === "active" && c.status !== "ACTIVE") return false;
    if (filterTab === "completed" && c.status !== "COMPLETED") return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="w-full flex flex-col overflow-x-hidden selection:bg-[#10B981] selection:text-white">
      {/* ========================================================================= */}
      {/* SEÇÃO 2: HERO SECTION CINEMATOGRÁFICA + MINI-CARRINHO EXPRESS            */}
      {/* ========================================================================= */}
      <section
        id="hero"
        className="relative w-full bg-[#000000] text-white pt-10 sm:pt-16 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        {/* Iluminação Radial Sutil em Verde Esmeralda */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.18),transparent_70%)] pointer-events-none"></div>

        <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center space-y-6 sm:space-y-8">
          {/* Badge Editorial Dourada */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-[11px] sm:text-xs font-black tracking-wider uppercase backdrop-blur-md shadow-lg shadow-amber-500/5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>★ MAIOR PRÊMIO ATIVO • LOTERIA FEDERAL</span>
          </motion.div>

          {/* Título Gigante com Estética Apple Brasil */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3 max-w-4xl"
          >
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] drop-shadow-sm">
              {heroCampaign ? heroCampaign.title : "Carregando premiação principal..."}
            </h1>
            <p className="text-sm sm:text-lg text-neutral-400 font-normal max-w-2xl mx-auto">
              Concorra a partir de{" "}
              <strong className="text-[#10B981] font-bold">
                R$ {ticketPrice.toFixed(2).replace(".", ",")}
              </strong>{" "}
              por bilhete. Números de{" "}
              <span className="font-mono text-neutral-200 font-semibold">0000</span> a{" "}
              <span className="font-mono text-neutral-200 font-semibold">9999</span>.
            </p>
          </motion.div>

          {/* Imagem Hero de Alta Definição */}
          {heroCampaign && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl border border-neutral-800/80 bg-neutral-950 relative group aspect-[16/10] sm:aspect-[16/9]"
            >
              <img
                src={heroCampaign.coverImageUrl || "/images/logo-bs.png"}
                alt={heroCampaign.title}
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
              />

              {/* Overlay Suave Inferior */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>

              {/* Tag Flutuante com Preço e Data */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-[#10B981] text-white text-xs font-black uppercase tracking-wider shadow-lg">
                  Adquira já!
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-neutral-200 text-xs font-semibold">
                  Sorteio:{" "}
                  {new Date(heroCampaign.drawDate).toLocaleDateString("pt-BR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </span>
              </div>
            </motion.div>
          )}

          {/* Mini-Carrinho Express Integrado (Vidro Fosco) */}
          {heroCampaign && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full max-w-4xl bg-white/10 dark:bg-[#161617]/90 backdrop-blur-2xl border border-white/20 dark:border-neutral-800 rounded-3xl p-5 sm:p-7 shadow-2xl -mt-8 sm:-mt-14 relative z-20 text-left space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-[#10B981] block">
                    ⚡ MINI-CARRINHO EXPRESS
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Selecione a quantidade de cotas para concorrer
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs text-neutral-400 block">Total a pagar:</span>
                  <span className="text-2xl sm:text-3xl font-black text-[#10B981] tracking-tight">
                    R$ {totalAmount.toFixed(2).replace(".", ",")}
                  </span>
                </div>
              </div>

              {/* Botões Rápidos Configuráveis (+30, +50, +100, +2000) */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-neutral-300 block">
                  Escolha um pacote rápido ou digite o valor desejado:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {quickPackages.map((qty) => {
                    const isSelected = selectedQty === qty;
                    const isPopular = qty === 100 || qty === 500;

                    return (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => setSelectedQty(qty)}
                        className={`relative py-3 px-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 cursor-pointer active:scale-95 ${
                          isSelected
                            ? "bg-[#10B981] text-white shadow-lg shadow-emerald-500/25 ring-2 ring-emerald-400"
                            : "bg-white/10 hover:bg-white/15 text-white border border-white/10"
                        }`}
                      >
                        {isPopular && (
                          <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-amber-400 text-neutral-950 text-[9px] font-black uppercase tracking-wider shadow-sm">
                            Popular
                          </span>
                        )}
                        +{qty.toLocaleString("pt-BR")} cotas
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contador Manual (- / +) e Barra de Progresso */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedQty((prev) => Math.max(1, prev - 10))}
                    className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold transition-all cursor-pointer"
                    aria-label="Diminuir cotas"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    min="1"
                    max="10000"
                    value={selectedQty}
                    onChange={(e) =>
                      setSelectedQty(Math.max(1, parseInt(e.target.value, 10) || 1))
                    }
                    className="flex-1 h-11 text-center font-mono font-bold text-base bg-white/10 border border-white/15 rounded-2xl text-white focus:outline-hidden focus:ring-2 focus:ring-[#10B981]"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedQty((prev) => prev + 10)}
                    className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold transition-all cursor-pointer"
                    aria-label="Aumentar cotas"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Chave Pix para Premiações */}
                <div>
                  <input
                    type="text"
                    value={buyerPixKey}
                    onChange={(e) => setBuyerPixKey(e.target.value)}
                    placeholder="Sua chave Pix (Telefone, CPF ou E-mail)..."
                    className="w-full h-11 px-4 bg-white/10 border border-white/15 rounded-2xl text-xs sm:text-sm text-white placeholder:text-neutral-400 focus:outline-hidden focus:ring-2 focus:ring-[#10B981]"
                  />
                </div>
              </div>

              {checkoutError && (
                <p className="text-xs text-amber-300 font-semibold bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-xl">
                  {checkoutError}
                </p>
              )}

              {/* Botão Pílula Principal Verde Esmeralda */}
              <button
                type="button"
                onClick={handleExpressCheckout}
                disabled={checkoutLoading}
                className="w-full py-4 px-6 rounded-full bg-[#10B981] hover:bg-[#0E7A3E] text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/25 transition-all duration-200 active:scale-98 cursor-pointer disabled:opacity-60"
              >
                {checkoutLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Gerando Pagamento Instantâneo Pix...</span>
                  </>
                ) : (
                  <>
                    <span>
                      Garantir {selectedQty.toLocaleString("pt-BR")} Cotas — R${" "}
                      {totalAmount.toFixed(2).replace(".", ",")}
                    </span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SEÇÃO 3: GRID BENTO EDITORIAL — VITRINE DE CAMPANHAS                     */}
      {/* ========================================================================= */}
      <section
        id="campanhas"
        className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F2F4F7] dark:bg-[#090D16] transition-colors"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Header da Seção com Filtros em Pílula */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-widest text-[#10B981] block">
                CATÁLOGO OFICIAL
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Sorteios Disponíveis
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400">
                Escolha a sua ação favorita e participe com extrações oficiais da Loteria Federal.
              </p>
            </div>

            {/* Filtros em Formato Pílula */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white dark:bg-[#161617] rounded-full border border-slate-200 dark:border-neutral-800 shadow-xs">
              <button
                type="button"
                onClick={() => setFilterTab("all")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  filterTab === "all"
                    ? "bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-sm"
                    : "text-slate-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                Todas
              </button>
              <button
                type="button"
                onClick={() => setFilterTab("active")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  filterTab === "active"
                    ? "bg-[#10B981] text-white shadow-sm"
                    : "text-slate-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                <span>Disponíveis</span>
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
              </button>
              <button
                type="button"
                onClick={() => setFilterTab("completed")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  filterTab === "completed"
                    ? "bg-slate-800 text-white shadow-sm"
                    : "text-slate-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                Concluídas
              </button>
            </div>
          </div>

          {/* Grid Bento Editorial (2 Colunas Amplas) */}
          {filteredCampaigns.length === 0 ? (
            <div className="p-14 text-center bg-white dark:bg-[#161617] rounded-3xl border border-slate-200 dark:border-neutral-800 shadow-sm space-y-2">
              <Trophy className="w-12 h-12 text-slate-300 dark:text-neutral-600 mx-auto" />
              <h4 className="text-base font-bold text-slate-700 dark:text-neutral-300">
                Nenhuma campanha encontrada neste filtro
              </h4>
              <p className="text-xs text-slate-500 dark:text-neutral-500">
                Selecione outra categoria ou volte a ver todas as ações.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCampaigns.map((camp) => {
                const isCompleted = camp.status === "COMPLETED";

                return (
                  <article
                    key={camp.id}
                    className="flex flex-col bg-white dark:bg-[#161617] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-neutral-800/80 shadow-sm hover:shadow-2xl transition-all duration-300 group"
                  >
                    {/* Imagem do Prêmio */}
                    <div className="relative aspect-[16/10] bg-neutral-900 overflow-hidden">
                      <img
                        src={camp.coverImageUrl || "/images/logo-bs.png"}
                        alt={camp.title}
                        className={`w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ${
                          isCompleted ? "grayscale" : ""
                        }`}
                      />

                      {/* Badge de Status */}
                      <div className="absolute top-4 left-4">
                        {isCompleted ? (
                          <span className="px-3.5 py-1.5 rounded-full bg-[#2D3133] text-white text-[11px] font-black uppercase tracking-wider shadow-md">
                            Concluído
                          </span>
                        ) : (
                          <span className="px-3.5 py-1.5 rounded-full bg-[#0E7A3E] text-white text-[11px] font-black uppercase tracking-wider shadow-md flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
                            Adquira já!
                          </span>
                        )}
                      </div>

                      {/* Preço Unitário Overlay */}
                      <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-black/85 backdrop-blur-md text-white text-xs font-black shadow-lg">
                        R$ {camp.ticketPrice.toFixed(2).replace(".", ",")} / cota
                      </div>
                    </div>

                    {/* Conteúdo do Card Bento */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-neutral-400">
                          <span className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-[#10B981]">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(camp.drawDate).toLocaleDateString("pt-BR", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                            })}
                          </span>
                          <span className="text-[11px] font-medium">Extração CEF</span>
                        </div>

                        <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#10B981] transition-colors leading-snug">
                          {camp.title}
                        </h3>

                        <p className="text-xs text-slate-500 dark:text-neutral-400 line-clamp-2">
                          {camp.description}
                        </p>
                      </div>

                      {/* Botões Pílula de Ação */}
                      <div className="pt-2 flex items-center gap-3">
                        <Link
                          href={`/campanha/${camp.id}`}
                          className="flex-1 py-3 px-5 rounded-full bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-neutral-200 text-white dark:text-slate-950 font-extrabold text-xs text-center transition-all shadow-sm active:scale-95"
                        >
                          Comprar Cotas
                        </Link>
                        <Link
                          href={`/campanha/${camp.id}`}
                          className="py-3 px-4 rounded-full border border-slate-200 dark:border-neutral-700 text-slate-700 dark:text-neutral-300 hover:text-slate-950 dark:hover:text-white text-xs font-bold transition-colors"
                        >
                          Cotas Premiadas &gt;
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SEÇÃO 4: "SIMPLES. INSTANTÂNEO. TRANSPARENTE." (3 PILARES COM MOCKUPS)     */}
      {/* ========================================================================= */}
      <section
        id="como-funciona"
        className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#000000] text-slate-900 dark:text-white border-y border-slate-200 dark:border-neutral-900 transition-colors"
      >
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#10B981] block">
              EXPERIÊNCIA REINVENTADA
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Simples. Instantâneo. Transparente.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400">
              Desenvolvido do zero para oferecer a compra mais rápida e auditável do Brasil.
            </p>
          </div>

          {/* Grid dos 3 Pilares com Elementos Visuais da Própria Plataforma */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pilar 1: Cotas de 0000 a 9999 */}
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-7 rounded-3xl bg-[#F5F5F7] dark:bg-[#161617] border border-slate-200/80 dark:border-neutral-800 space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-[#10B981] border border-emerald-500/20 flex items-center justify-center">
                  <Ticket className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Cotas de 0000 a 9999</h3>
                <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
                  Sem milhões de bilhetes inacessíveis. Trabalhamos exclusivamente com 10.000 cotas exatas por ação, garantindo chances muito maiores de vitória.
                </p>
              </div>

              {/* Ilustração dos Bilhetes Digitais */}
              <div className="p-3.5 bg-white dark:bg-black/60 rounded-2xl border border-slate-200 dark:border-neutral-800 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="px-2 py-1 rounded bg-slate-100 dark:bg-neutral-800 text-slate-800 dark:text-neutral-200 font-bold">
                    #0452
                  </span>
                  <span className="px-2 py-1 rounded bg-slate-100 dark:bg-neutral-800 text-slate-800 dark:text-neutral-200 font-bold">
                    #1893
                  </span>
                  <span className="px-2 py-1 rounded bg-slate-100 dark:bg-neutral-800 text-slate-800 dark:text-neutral-200 font-bold">
                    #7721
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-amber-400 text-neutral-950 font-black text-xs text-center shadow-sm flex items-center justify-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>#3045 🏆 R$ 10.000 no Pix</span>
                </div>
              </div>
            </motion.div>

            {/* Pilar 2: Pix Real com Baixa Automática */}
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-7 rounded-3xl bg-[#F5F5F7] dark:bg-[#161617] border border-slate-200/80 dark:border-neutral-800 space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-[#10B981] border border-emerald-500/20 flex items-center justify-center">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Pix Real com Baixa Automática</h3>
                <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
                  Sem necessidade de enviar comprovante. O pagamento é homologado em tempo real direto pela API oficial do banco e suas cotas são liberadas na hora.
                </p>
              </div>

              {/* Demonstração Visual do QR Code e Status */}
              <div className="p-3.5 bg-white dark:bg-black/60 rounded-2xl border border-slate-200 dark:border-neutral-800 flex items-center justify-between gap-3">
                <div className="w-12 h-12 p-1 bg-white rounded-lg shadow-sm border border-slate-200 flex items-center justify-center shrink-0">
                  <QRCodeSVG value="https://bolinhadasorte.com.br" size={40} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] text-slate-400 block truncate">
                    Chave: {OFFICIAL_PIX_KEY_DISPLAY}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#10B981]">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Aprovado pelo Banco
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Pilar 3: Segurança e Privacidade (LGPD) */}
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-7 rounded-3xl bg-[#F5F5F7] dark:bg-[#161617] border border-slate-200/80 dark:border-neutral-800 space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-[#10B981] border border-emerald-500/20 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Segurança e LGPD</h3>
                <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
                  Extração auditada pela Loteria Federal (CEF) e blindagem completa de dados. Seus dados nunca são expostos e os telefones são estritamente mascarados.
                </p>
              </div>

              {/* Demonstração Visual de Mascaramento */}
              <div className="p-3.5 bg-white dark:bg-black/60 rounded-2xl border border-slate-200 dark:border-neutral-800 space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-slate-500 dark:text-neutral-400 text-[10px]">
                  <span>PROTEÇÃO LGPD:</span>
                  <span className="text-[#10B981]">ATIVADA</span>
                </div>
                <p className="font-bold text-slate-800 dark:text-neutral-200">
                  Carlos M. • (43) *****-****
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SEÇÃO 5: MURAL DE GANHADORES REAIS & TOP COMPRADORES                     */}
      {/* ========================================================================= */}
      <section
        id="ganhadores"
        className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F2F4F7] dark:bg-[#090D16] transition-colors"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-widest text-[#10B981] block">
                TRANSPARÊNCIA TOTAL
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Ganhadores Oficiais
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400">
                Conheça quem já realizou o sonho com as extrações oficiais da Loteria Federal.
              </p>
            </div>

            <Link
              href="/ganhadores"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#10B981] hover:underline"
            >
              <span>Ver todos os ganhadores</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Faixa dos Top 3 Compradores da Campanha Principal */}
          {topBuyers.length > 0 && (
            <div className="p-5 sm:p-6 bg-white dark:bg-[#161617] rounded-3xl border border-slate-200 dark:border-neutral-800 shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
                  Top 3 Compradores da Edição Atual
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {topBuyers.map((tb, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-black/50 border border-slate-200/80 dark:border-neutral-800 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center font-black text-xs">
                        {idx + 1}º
                      </span>
                      <span className="font-bold text-slate-800 dark:text-white truncate max-w-[130px]">
                        {tb.userName || tb.user?.fullName || "Comprador"}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-emerald-700 dark:text-[#10B981]">
                      {tb.totalTickets || tb.quantity} cotas
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Grid de Cards de Ganhadores */}
          {winners.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-[#161617] rounded-3xl border border-slate-200 dark:border-neutral-800 shadow-sm space-y-2">
              <Trophy className="w-10 h-10 text-slate-300 dark:text-neutral-600 mx-auto" />
              <p className="text-sm font-bold text-slate-700 dark:text-neutral-300">
                Aguardando o sorteio da próxima campanha
              </p>
              <p className="text-xs text-slate-500 dark:text-neutral-500">
                Garanta suas cotas para ter seu nome estampado aqui!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {winners.slice(0, 3).map((w) => (
                <article
                  key={w.id}
                  className="bg-white dark:bg-[#161617] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-neutral-800/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Foto do Ganhador ou Avatar com Troféu Dourado */}
                  <div className="relative h-56 bg-neutral-950 flex items-center justify-center overflow-hidden">
                    {w.winnerPhotoUrl ? (
                      <img
                        src={w.winnerPhotoUrl}
                        alt={w.winnerName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-6 space-y-2">
                        <div className="w-16 h-16 rounded-full bg-linear-to-tr from-amber-500 to-yellow-300 flex items-center justify-center shadow-lg ring-4 ring-amber-400/30">
                          <Trophy className="w-8 h-8 text-neutral-950" />
                        </div>
                        <span className="text-white text-xs font-bold uppercase tracking-wider">
                          Ganhador Homologado
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-3 right-3 bg-black/85 backdrop-blur-md px-3 py-1 rounded-full text-white font-mono text-xs font-black shadow-md border border-white/10">
                      Cota: #{w.winningTicketNumber}
                    </div>
                  </div>

                  {/* Informações Protegidas por LGPD */}
                  <div className="p-5 space-y-3">
                    <div>
                      <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                        {w.winnerName}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-neutral-400 font-mono flex items-center gap-1.5 mt-0.5">
                        <Phone className="w-3.5 h-3.5 text-[#10B981]" />
                        <span>{w.maskedPhone}</span>
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-black/50 border border-slate-100 dark:border-neutral-800">
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">
                        Prêmio Conquistado
                      </span>
                      <span className="text-xs font-bold text-slate-800 dark:text-neutral-200 line-clamp-1">
                        {w.campaignTitle}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 text-right">
                      {new Date(w.awardedAt).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SEÇÃO 6: PERGUNTAS FREQUENTES (FAQ ACORDEÃO)                              */}
      {/* ========================================================================= */}
      <section
        id="duvidas"
        className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#000000] text-slate-900 dark:text-white border-t border-slate-200 dark:border-neutral-900 transition-colors"
      >
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#10B981] block">
              DÚVIDAS FREQUENTES
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Tudo o que você precisa saber
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400">
              Respostas claras e transparentes para você comprar com total tranquilidade.
            </p>
          </div>

          {/* Acordeão Minimalista com Divisórias Finas */}
          <div className="border-t border-slate-200 dark:border-neutral-800 divide-y divide-slate-200 dark:divide-neutral-800">
            {/* Tópico 1 Oficial */}
            <div className="py-5">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === 0 ? null : 0)}
                className="w-full flex items-center justify-between text-left gap-4 cursor-pointer group"
              >
                <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#10B981] transition-colors">
                  Acessando suas compras
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                    openFaq === 0 ? "rotate-180 text-[#10B981]" : ""
                  }`}
                />
              </button>
              {openFaq === 0 && (
                <div className="pt-3 text-xs sm:text-sm text-slate-600 dark:text-neutral-400 leading-relaxed">
                  Existem duas formas de você conseguir acessar suas compras, a primeira é logando no site, abrindo o menu do site e clicando em &apos;Entrar&apos; e a segunda forma é visitando o sorteio e clicando em &apos;Compras&apos; logo abaixo do nome &apos;Cotas&apos;.
                </div>
              )}
            </div>

            {/* Tópico 2 Oficial */}
            <div className="py-5">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
                className="w-full flex items-center justify-between text-left gap-4 cursor-pointer group"
              >
                <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#10B981] transition-colors">
                  Como envio o comprovante?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                    openFaq === 1 ? "rotate-180 text-[#10B981]" : ""
                  }`}
                />
              </button>
              {openFaq === 1 && (
                <div className="pt-3 text-xs sm:text-sm text-slate-600 dark:text-neutral-400 leading-relaxed">
                  Caso você tenha feito o pagamento via Pix QR Code ou copiando o código, não é necessário enviar o comprovante, aguardando até 5 minutos após o pagamento, o sistema irá dar baixa automaticamente, para mais dúvidas entre em contato conosco pelo whatsapp.
                </div>
              )}
            </div>

            {/* Tópico 3 Oficial */}
            <div className="py-5">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
                className="w-full flex items-center justify-between text-left gap-4 cursor-pointer group"
              >
                <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#10B981] transition-colors">
                  Como funciona a numeração dos bilhetes?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                    openFaq === 2 ? "rotate-180 text-[#10B981]" : ""
                  }`}
                />
              </button>
              {openFaq === 2 && (
                <div className="pt-3 text-xs sm:text-sm text-slate-600 dark:text-neutral-400 leading-relaxed">
                  Cada sorteio da Bolinha da Sorte possui exatamente 10.000 cotas disponíveis, numeradas no padrão oficial de 0000 a 9999. O resultado oficial é determinado diretamente pela extração da Loteria Federal (CEF), utilizando os 4 dígitos finais do 1º prêmio sorteado pela Caixa Econômica Federal.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pix Modal Oficial com QR Code e Verificação */}
      <PixModal
        isOpen={pixModalOpen}
        order={currentOrder}
        onClose={() => setPixModalOpen(false)}
        onPaymentConfirmed={() => {
          // Atualiza dados caso o cliente pague
        }}
      />

      {/* Auth Modal para login rápido caso o cliente queira logar */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode="login"
        onClose={() => setAuthModalOpen(false)}
        onSuccess={() => {
          setAuthModalOpen(false);
          handleExpressCheckout();
        }}
      />
    </div>
  );
}

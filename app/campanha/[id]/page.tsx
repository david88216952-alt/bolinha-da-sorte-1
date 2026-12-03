"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Zap,
  Calendar,
  Truck,
  Flame,
  Award,
  Trophy,
  Lock,
  ChevronDown,
  Check,
  Share2,
  Copy,
  Key,
  Plus,
  Minus,
  AlertCircle,
  HelpCircle,
  Sparkles,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import AuthModal from "@/components/AuthModal";
import PixModal from "@/components/PixModal";
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from "@/components/SocialIcons";
import {
  generatePixCopyPaste,
  OFFICIAL_PIX_KEY,
  OFFICIAL_PIX_KEY_DISPLAY,
  OFFICIAL_PIX_MERCHANT_NAME,
  OFFICIAL_PIX_MERCHANT_CITY,
} from "@/lib/pix-emv";

export default function CampaignPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const campaignId = params.id as string;

  const [campaign, setCampaign] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(100);

  // Configuração oficial do Pix Copia e Cola
  const [pixConfig, setPixConfig] = useState({
    receiverKey: OFFICIAL_PIX_KEY,
    receiverKeyDisplay: OFFICIAL_PIX_KEY_DISPLAY,
    merchantName: "BOLINHA DA SORTE OFICIAL",
    merchantCity: OFFICIAL_PIX_MERCHANT_CITY,
  });
  const [copiedPixKey, setCopiedPixKey] = useState(false);
  const [copiedPixCode, setCopiedPixCode] = useState(false);

  // Modais
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pixModalOpen, setPixModalOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<any>(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Link copy toast
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedInstagram, setCopiedInstagram] = useState(false);

  // Countdown timer state
  const [countdown, setCountdown] = useState("03h : 24m : 18s");

  useEffect(() => {
    // Cronômetro dinâmico de promoção
    const timer = setInterval(() => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      const diff = Math.max(0, Math.floor((endOfDay.getTime() - now.getTime()) / 1000));
      const hours = String(Math.floor(diff / 3600)).padStart(2, "0");
      const mins = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
      const secs = String(diff % 60).padStart(2, "0");
      setCountdown(`${hours}h : ${mins}m : ${secs}s`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Carregar dados da campanha
  const fetchCampaign = async () => {
    try {
      const res = await fetch(`/api/campaigns/${campaignId}`);
      const data = await res.json();
      if (res.ok) {
        setCampaign(data.campaign);
        setSelectedImage(data.campaign.coverImageUrl);

        // Se veio quantidade via URL (?qty=50)
        const queryQty = searchParams.get("qty");
        if (queryQty && !isNaN(parseInt(queryQty, 10))) {
          setQuantity(parseInt(queryQty, 10));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (campaignId) {
      fetchCampaign();
    }
  }, [campaignId]);

  useEffect(() => {
    fetch("/api/pix-config", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.receiverKey) {
          setPixConfig({
            receiverKey: data.receiverKey,
            receiverKeyDisplay: data.receiverKeyDisplay || data.receiverKey,
            merchantName: data.merchantName || OFFICIAL_PIX_MERCHANT_NAME,
            merchantCity: data.merchantCity || OFFICIAL_PIX_MERCHANT_CITY,
          });
        }
      })
      .catch(() => {});
  }, []);

  const ticketPrice = campaign?.ticketPrice || 0.06;
  const totalAmount = parseFloat((quantity * ticketPrice).toFixed(2));

  const pixCopyPasteCode = useMemo(() => {
    const safeTxId = (campaign?.id || "BOLINHA").replace(/[^a-zA-Z0-9]/g, "").slice(0, 20) || "BOLINHA";
    return generatePixCopyPaste(
      totalAmount,
      safeTxId,
      pixConfig.receiverKey,
      pixConfig.merchantName,
      pixConfig.merchantCity
    );
  }, [totalAmount, campaign?.id, pixConfig]);

  const handleCopyPixKey = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(pixConfig.receiverKeyDisplay);
      setCopiedPixKey(true);
      setTimeout(() => setCopiedPixKey(false), 3000);
    }
  };

  const handleCopyPixCode = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(pixCopyPasteCode);
      setCopiedPixCode(true);
      setTimeout(() => setCopiedPixCode(false), 3000);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="w-full h-96 bg-neutral-200 rounded-3xl animate-pulse"></div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white dark:bg-[#0D1117] rounded-3xl text-center shadow-sm dark:shadow-xl border border-slate-200 dark:border-neutral-800 space-y-4 text-slate-900 dark:text-white">
        <AlertCircle className="w-12 h-12 text-red-500 dark:text-red-400 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Campanha não encontrada</h2>
        <p className="text-xs text-slate-500 dark:text-neutral-400">
          A rifa solicitada não existe ou foi removida.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 py-3 px-6 bg-[#0E7A3E] hover:bg-[#16A34A] dark:bg-[#10B981] dark:hover:bg-[#0E7A3E] text-white rounded-xl text-xs font-bold transition-all shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para as Campanhas</span>
        </Link>
      </div>
    );
  }

  // Handler de compra / checkout
  const handleCheckout = async () => {
    setErrorMsg(null);
    setCheckoutLoading(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId: campaign.id,
          quantity,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.requireLogin) {
          setAuthModalOpen(true);
        } else {
          setErrorMsg(data.error || "Erro ao processar pedido.");
        }
        setCheckoutLoading(false);
        return;
      }

      // Pedido criado com sucesso -> Abrir modal Pix
      setCurrentOrder(data.order);
      setPixModalOpen(true);
    } catch {
      setErrorMsg("Erro de conexão ao gerar pedido.");
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleInstagramShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedInstagram(true);
      setTimeout(() => setCopiedInstagram(false), 3000);
      window.open("https://www.instagram.com/", "_blank");
    }
  };

  const isCompleted = campaign.status === "COMPLETED";

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Top Banner Ribbon */}
      <div className="w-full bg-[#16A34A] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-300 animate-bounce" />
            <p className="font-bold">
              <strong className="uppercase text-amber-300">
                {campaign.promoBannerText || "4x Mais Chances!"}
              </strong>
            </p>
          </div>
          <div className="flex items-center gap-2 bg-black/30 backdrop-blur px-3.5 py-1 rounded-full font-mono font-bold text-amber-300 shadow-inner">
            <span className="text-white text-[11px] font-sans">Termina em:</span>
            <span>{countdown}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6">
        {/* Navigation & Voltar Bar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-neutral-900 hover:bg-slate-50 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-neutral-200 hover:text-slate-950 dark:hover:text-white text-xs sm:text-sm font-bold shadow-sm transition-all group"
          >
            <ArrowLeft className="w-4 h-4 text-[#0E7A3E] dark:text-[#10B981] group-hover:-translate-x-1 transition-transform" />
            <span>Voltar para as Campanhas</span>
          </Link>

          <button
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 hover:bg-slate-50 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-200 hover:text-slate-950 dark:hover:text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4 text-[#0E7A3E] dark:text-[#10B981]" />
                <span className="text-[#0E7A3E] dark:text-[#10B981] font-bold">Link Copiado!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-slate-400 dark:text-neutral-400" />
                <span className="hidden sm:inline">Compartilhar Rifa</span>
                <span className="sm:hidden">Compartilhar</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: VISUALS, DETAILS, INSTANT PRIZES & PODIUM (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Main Image Showcase Card */}
            <div className="bg-white dark:bg-[#0D1117] rounded-3xl shadow-md dark:shadow-xl overflow-hidden border border-slate-200/90 dark:border-neutral-800">
              <div className="relative w-full aspect-[16/10] bg-neutral-950 overflow-hidden">
                <img
                  src={selectedImage || campaign.coverImageUrl}
                  alt={campaign.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />

                {/* Badges Over Image */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                  <span className="inline-flex items-center gap-1 bg-[#10B981] text-white text-xs px-3 py-1 rounded-full uppercase tracking-wider font-extrabold shadow-lg">
                    <Flame className="w-3.5 h-3.5" />
                    {isCompleted ? "Concluído" : "Adquira Já!"}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-black/80 backdrop-blur text-emerald-400 text-xs px-3 py-1 rounded-full uppercase tracking-wider font-bold shadow-lg">
                    <Award className="w-3.5 h-3.5" /> Cota Homologada
                  </span>
                </div>

                {/* Price highlight pill */}
                <div className="absolute bottom-4 right-4 bg-black/90 backdrop-blur text-white px-4 py-2 rounded-2xl shadow-xl flex flex-col items-end border border-neutral-800">
                  <span className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider">
                    Valor por Cota
                  </span>
                  <span className="text-2xl font-black text-[#10B981] leading-none">
                    R$ {ticketPrice.toFixed(2).replace(".", ",")}{" "}
                    <span className="text-xs text-neutral-400 font-normal">/ cota</span>
                  </span>
                </div>
              </div>

              {/* Thumbnails Row */}
              {campaign.galleryImages && campaign.galleryImages.length > 0 && (
                <div className="p-4 bg-slate-50 dark:bg-neutral-950 flex items-center gap-3 overflow-x-auto border-t border-slate-200/80 dark:border-neutral-800">
                  <button
                    onClick={() => setSelectedImage(campaign.coverImageUrl)}
                    className={`w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      selectedImage === campaign.coverImageUrl
                        ? "border-[#10B981] shadow-md scale-105"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={campaign.coverImageUrl}
                      alt="Capa"
                      className="w-full h-full object-cover"
                    />
                  </button>
                  {campaign.galleryImages.map((imgUrl: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                        selectedImage === imgUrl
                          ? "border-[#10B981] shadow-md scale-105"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`Galeria ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Campaign Presentation Details */}
            <div className="bg-white dark:bg-[#0D1117] rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-xl border border-slate-200/90 dark:border-neutral-800 space-y-6 text-slate-900 dark:text-white">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#0E7A3E] dark:text-[#10B981] text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{campaign.subtitle || "Edição Oficial"}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                  {campaign.title}
                </h1>
                <p className="text-sm text-slate-600 dark:text-neutral-400 leading-relaxed">
                  {campaign.description}
                </p>
              </div>

              {/* Schedule & Metadata Ribbon */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-neutral-900/80 p-4 rounded-2xl border border-slate-200/80 dark:border-neutral-800">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-[#0E7A3E] dark:text-[#10B981] border border-emerald-200 dark:border-emerald-800/60 flex items-center justify-center shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-neutral-400 uppercase font-bold tracking-wider block">
                      Extração Oficial
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white block">
                      {new Date(campaign.drawDate).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-neutral-400">Pela Loteria Federal</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center shrink-0">
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-neutral-400 uppercase font-bold tracking-wider block">
                      Frete &amp; Documentação
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white block">
                      100% Grátis no Brasil
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-neutral-400">Entregue na sua garagem</span>
                  </div>
                </div>
              </div>

              {/* Progress Bar & Velocity Metric */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-600 dark:text-neutral-400">Progresso das reservas</span>
                  <span className="text-[#0E7A3E] dark:text-[#10B981] font-extrabold">
                    {campaign.soldTickets.toLocaleString("pt-BR")} /{" "}
                    {campaign.totalTickets.toLocaleString("pt-BR")} cotas ({campaign.percentSold}%)
                  </span>
                </div>
                <div className="w-full h-3.5 bg-slate-200 dark:bg-neutral-900 rounded-full overflow-hidden p-0.5 border border-slate-300/60 dark:border-neutral-800">
                  <div
                    className="h-full bg-gradient-to-r from-[#0E7A3E] to-[#10B981] rounded-full transition-all duration-1000 shadow-sm"
                    style={{ width: `${Math.max(5, campaign.percentSold)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center text-[11px] text-slate-500 dark:text-neutral-400">
                  <span>Ritmo acelerado de vendas</span>
                  <span className="text-[#0E7A3E] dark:text-[#10B981] font-bold flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> Sorteio antecipado caso esgote
                  </span>
                </div>
              </div>
            </div>

            {/* SECTION: COTAS PREMIADAS (BILHETES INSTANTÂNEOS) */}
            <div className="bg-white dark:bg-[#0D1117] rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-xl border border-slate-200/90 dark:border-neutral-800 space-y-6 text-slate-900 dark:text-white">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100 dark:border-neutral-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                      Cotas Premiadas Instantâneas
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-neutral-400">
                      Comprou o número premiado, recebeu o Pix direto na hora!
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-slate-100 dark:bg-neutral-900 text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800 text-xs font-bold px-3 py-1.5 rounded-full self-start sm:self-auto">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
                  Premiação Instantânea
                </span>
              </div>

              {/* Cards Matrix of Instant Prizes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {campaign.instantPrizes && campaign.instantPrizes.length > 0 ? (
                  campaign.instantPrizes.map((ip: any) => {
                    return (
                      <div
                        key={ip.id}
                        className={`p-4 rounded-2xl flex items-center justify-between shadow-sm border transition-all ${
                          ip.isClaimed
                            ? "bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60"
                            : "bg-slate-50 dark:bg-neutral-900/80 border-slate-200/80 dark:border-neutral-800"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${
                              ip.isClaimed
                                ? "bg-[#0E7A3E] dark:bg-[#10B981] text-white shadow-sm"
                                : "bg-slate-200 dark:bg-neutral-800 text-slate-600 dark:text-neutral-400"
                            }`}
                          >
                            {ip.isClaimed ? (
                              <Trophy className="w-4 h-4" />
                            ) : (
                              <Lock className="w-4 h-4" />
                            )}
                          </div>
                          <div>
                            <span
                              className={`font-mono font-black text-sm block ${
                                ip.isClaimed ? "text-emerald-800 dark:text-emerald-400" : "text-slate-900 dark:text-white"
                              }`}
                            >
                              #{ip.ticketNumber}
                            </span>
                            <span className="text-xs font-bold text-[#0E7A3E] dark:text-[#10B981]">
                              R$ {Number(ip.prizeValue).toLocaleString("pt-BR")},00 no PIX
                            </span>
                          </div>
                        </div>

                        <div>
                          {ip.isClaimed ? (
                            <div className="text-right">
                              <span className="bg-[#0E7A3E] dark:bg-[#10B981] text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase inline-block">
                                Resgatada
                              </span>
                              <p className="text-[11px] font-bold text-slate-700 dark:text-neutral-200 mt-0.5 truncate max-w-[110px]">
                                {ip.claimedByName || "Ganhador"} 🏆
                              </p>
                            </div>
                          ) : (
                            <span className="bg-slate-200 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 border border-slate-300 dark:border-neutral-700 text-[11px] font-bold px-3 py-1 rounded-full">
                              Disponível
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-xs text-slate-500 dark:text-neutral-400 col-span-2">
                    Nenhuma cota premiada configurada para esta campanha.
                  </p>
                )}
              </div>
            </div>

            {/* SECTION: RANKING DE COMPRADORES (PODIUM) */}
            <div className="bg-white dark:bg-[#0D1117] rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-xl border border-slate-200/90 dark:border-neutral-800 space-y-6 text-slate-900 dark:text-white">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-neutral-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center shrink-0">
                    <Trophy className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                      Top Compradores da Campanha
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-neutral-400">
                      Bônus e prêmios garantidos para os líderes da rodada!
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-3 py-1 rounded-full border border-amber-200 dark:border-amber-800/60">
                  Prêmio Extra p/ Líderes
                </span>
              </div>

              {/* Podium: 2º, 1º, 3º */}
              {campaign.ranking && campaign.ranking.length >= 3 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4">
                  {/* 2nd Place */}
                  <div className="order-2 md:order-1 bg-slate-50 dark:bg-neutral-900 border border-slate-200/80 dark:border-neutral-800 rounded-2xl p-4 flex flex-col items-center text-center relative shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 border border-slate-300 dark:border-neutral-700 flex items-center justify-center font-black text-base -mt-7 shadow-md">
                      🥈
                    </div>
                    <span className="text-[10px] text-slate-500 dark:text-neutral-400 uppercase font-black tracking-wider mt-2">
                      2º Lugar
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white mt-1 truncate max-w-[150px]">
                      {campaign.ranking[1].fullName}
                    </span>
                    <span className="text-xs font-extrabold text-[#0E7A3E] dark:text-[#10B981] mt-0.5">
                      {campaign.ranking[1].quantity.toLocaleString("pt-BR")} cotas
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-neutral-400">
                      R$ {campaign.ranking[1].totalAmount.toFixed(2)}
                    </span>
                    <div className="mt-3 w-full bg-slate-200/70 dark:bg-neutral-800 py-1 rounded-lg text-[10px] font-bold text-slate-700 dark:text-neutral-300">
                      🎁 Ganha R$ 2.500 no Pix
                    </div>
                  </div>

                  {/* 1st Place (Champion) */}
                  <div className="order-1 md:order-2 bg-gradient-to-b from-amber-50 via-white to-amber-50/40 dark:from-amber-950/40 dark:via-neutral-900 dark:to-neutral-900 border-2 border-amber-400 dark:border-amber-500/60 rounded-2xl p-4 flex flex-col items-center text-center relative shadow-xl transform md:-translate-y-2">
                    <div className="w-12 h-12 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center font-black text-lg -mt-8 shadow-lg ring-4 ring-white dark:ring-neutral-900">
                      🥇
                    </div>
                    <span className="text-[10px] text-amber-800 dark:text-amber-300 uppercase font-black tracking-wider mt-2">
                      1º Lugar &bull; Campeão
                    </span>
                    <span className="text-sm font-black text-slate-900 dark:text-white mt-1 truncate max-w-[160px]">
                      {campaign.ranking[0].fullName}
                    </span>
                    <span className="text-sm font-black text-[#0E7A3E] dark:text-[#10B981] mt-0.5">
                      {campaign.ranking[0].quantity.toLocaleString("pt-BR")} cotas
                    </span>
                    <span className="text-xs text-slate-500 dark:text-neutral-400">
                      R$ {campaign.ranking[0].totalAmount.toFixed(2)}
                    </span>
                    <div className="mt-3 w-full bg-amber-400/30 dark:bg-amber-950/60 border border-amber-400/50 dark:border-amber-800/80 py-1.5 rounded-lg text-xs font-extrabold text-amber-900 dark:text-amber-300 shadow-sm">
                      🏆 Bônus: iPhone 16 Pro Max
                    </div>
                  </div>

                  {/* 3rd Place */}
                  <div className="order-3 bg-slate-50 dark:bg-neutral-900 border border-slate-200/80 dark:border-neutral-800 rounded-2xl p-4 flex flex-col items-center text-center relative shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 border border-slate-300 dark:border-neutral-700 flex items-center justify-center font-black text-base -mt-7 shadow-md">
                      🥉
                    </div>
                    <span className="text-[10px] text-slate-500 dark:text-neutral-400 uppercase font-black tracking-wider mt-2">
                      3º Lugar
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white mt-1 truncate max-w-[150px]">
                      {campaign.ranking[2].fullName}
                    </span>
                    <span className="text-xs font-extrabold text-[#0E7A3E] dark:text-[#10B981] mt-0.5">
                      {campaign.ranking[2].quantity.toLocaleString("pt-BR")} cotas
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-neutral-400">
                      R$ {campaign.ranking[2].totalAmount.toFixed(2)}
                    </span>
                    <div className="mt-3 w-full bg-slate-200/70 dark:bg-neutral-800 py-1 rounded-lg text-[10px] font-bold text-slate-700 dark:text-neutral-300">
                      🎁 Ganha R$ 1.000 no Pix
                    </div>
                  </div>
                </div>
              )}

              {/* 4th and beyond rows */}
              {campaign.ranking && campaign.ranking.length > 3 && (
                <div className="space-y-2 pt-2">
                  {campaign.ranking.slice(3, 6).map((buyer: any) => (
                    <div
                      key={buyer.userId}
                      className="flex items-center justify-between p-3 bg-slate-50 dark:bg-neutral-900 rounded-xl text-xs border border-slate-200/80 dark:border-neutral-800"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-black text-slate-400 dark:text-neutral-500 w-5 text-center">
                          {buyer.position}º
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">{buyer.fullName}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-slate-500 dark:text-neutral-400">
                          {buyer.quantity.toLocaleString("pt-BR")} cotas
                        </span>
                        <span className="font-extrabold text-[#0E7A3E] dark:text-[#10B981]">
                          R$ {buyer.totalAmount.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* SECTION: RULES ACCORDION */}
            <div className="bg-white dark:bg-[#0D1117] rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-xl border border-slate-200/90 dark:border-neutral-800 space-y-4 text-slate-900 dark:text-white">
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                Regulamento e Informações
              </h2>

              <div className="space-y-3">
                <details className="group bg-slate-50 dark:bg-neutral-900 rounded-2xl p-4 border border-slate-200/80 dark:border-neutral-800 cursor-pointer" open>
                  <summary className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-900 dark:text-white list-none">
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#0E7A3E] dark:text-[#10B981]" />
                      Como funciona a apuração pela Loteria Federal?
                    </span>
                    <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-xs text-slate-600 dark:text-neutral-300 mt-3 pt-3 border-t border-slate-200/80 dark:border-neutral-800 leading-relaxed">
                    O sorteio terá como base os 5 números premiados da extração oficial da Loteria Federal na data estipulada. O número contemplado é apurado diretamente pela combinação das dezenas finais, garantindo total transparência e auditoria pública.
                  </p>
                </details>

                <details className="group bg-slate-50 dark:bg-neutral-900 rounded-2xl p-4 border border-slate-200/80 dark:border-neutral-800 cursor-pointer">
                  <summary className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-900 dark:text-white list-none">
                    <span className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#0E7A3E] dark:text-[#10B981]" />
                      Entrega do Prêmio e Custos de Envio
                    </span>
                    <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-xs text-slate-600 dark:text-neutral-300 mt-3 pt-3 border-t border-slate-200/80 dark:border-neutral-800 leading-relaxed">
                    O prêmio é entregue diretamente no endereço residencial do vencedor em qualquer cidade do Brasil, com transporte em caminhão fechado, documentação e IPVA 100% quitados, sem nenhum custo para o ganhador.
                  </p>
                </details>

                <details className="group bg-slate-50 dark:bg-neutral-900 rounded-2xl p-4 border border-slate-200/80 dark:border-neutral-800 cursor-pointer">
                  <summary className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-900 dark:text-white list-none">
                    <span className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-[#0E7A3E] dark:text-[#10B981]" />
                      Pagamento via Pix e Atribuição dos Números
                    </span>
                    <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-xs text-slate-600 dark:text-neutral-300 mt-3 pt-3 border-t border-slate-200/80 dark:border-neutral-800 leading-relaxed">
                    Após pagar o Pix com código dinâmico gerado na tela, o sistema confirma a transação automaticamente em menos de 10 segundos, emitindo seus números oficiais na sua conta.
                  </p>
                </details>
              </div>

              {/* Social Share Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-neutral-300 mr-1">
                  Compartilhar:
                </span>

                {/* WhatsApp */}
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                    `Participe da rifa ${campaign.title} na Bolinha da Sorte! Acesse: `
                  )}${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95 cursor-pointer"
                  title="Compartilhar no WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>WhatsApp</span>
                </a>

                {/* Instagram */}
                <button
                  type="button"
                  onClick={handleInstagramShare}
                  className="px-3.5 py-2 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-95 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95 cursor-pointer"
                  title="Compartilhar no Instagram"
                >
                  <InstagramIcon className="w-4 h-4 fill-white" />
                  <span>{copiedInstagram ? "Link Copiado!" : "Instagram"}</span>
                </button>

                {/* Facebook */}
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    typeof window !== "undefined" ? window.location.href : ""
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition-all active:scale-95 cursor-pointer"
                  title="Compartilhar no Facebook"
                >
                  <FacebookIcon className="w-4 h-4 fill-white" />
                  <span>Facebook</span>
                </a>

                {/* Copiar Link */}
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-slate-800 dark:text-neutral-200 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors border border-slate-200 dark:border-neutral-800 cursor-pointer"
                  title="Copiar Link da Rifa"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-[#0E7A3E] dark:text-[#10B981]" /> : <Copy className="w-3.5 h-3.5 text-slate-500 dark:text-neutral-400" />}
                  <span>{copiedLink ? "Link Copiado!" : "Copiar Link"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: STICKY INTERACTIVE CART WIDGET (5 cols) */}
          <div className="lg:col-span-5 sticky top-24 space-y-6">
            <div className="bg-white dark:bg-[#0D1117] rounded-3xl shadow-lg dark:shadow-xl p-6 sm:p-7 border border-slate-200/90 dark:border-neutral-800 space-y-6 text-slate-900 dark:text-white">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-extrabold uppercase text-[#0E7A3E] dark:text-[#10B981] tracking-wider">
                    Passo 1 de 2: Escolha sua quantia
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                    Selecione suas Cotas
                  </h2>
                </div>
                <div className="bg-emerald-50 dark:bg-emerald-950/70 text-[#0E7A3E] dark:text-[#10B981] border border-emerald-200 dark:border-emerald-800/80 px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1">
                  <Zap className="w-3 h-3 text-[#0E7A3E] dark:text-[#10B981]" /> PIX Automático
                </div>
              </div>

              {/* Preset Packages Grid */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-neutral-400">
                  <span className="font-semibold">Pacotes populares:</span>
                  <span className="text-[#0E7A3E] dark:text-[#10B981] font-bold">Quanto mais cotas, mais chances!</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                  {/* +30 cotas */}
                  <button
                    type="button"
                    onClick={() => setQuantity(30)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                      quantity === 30
                        ? "border-[#0E7A3E] dark:border-[#10B981] bg-emerald-50 dark:bg-emerald-950/60 shadow-sm ring-2 ring-emerald-500/30"
                        : "border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900 hover:bg-slate-100 dark:hover:bg-neutral-800"
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="text-lg font-black text-slate-900 dark:text-white">+30</span>
                      <span className="text-[11px] text-slate-500 dark:text-neutral-400">cotas</span>
                    </div>
                    <span className="text-xs font-bold text-slate-700 dark:text-neutral-300 mt-1">
                      R$ {(30 * ticketPrice).toFixed(2).replace(".", ",")}
                    </span>
                  </button>

                  {/* +50 cotas */}
                  <button
                    type="button"
                    onClick={() => setQuantity(50)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                      quantity === 50
                        ? "border-[#0E7A3E] dark:border-[#10B981] bg-emerald-50 dark:bg-emerald-950/60 shadow-sm ring-2 ring-emerald-500/30"
                        : "border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900 hover:bg-slate-100 dark:hover:bg-neutral-800"
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="text-lg font-black text-slate-900 dark:text-white">+50</span>
                      <span className="text-[11px] text-slate-500 dark:text-neutral-400">cotas</span>
                    </div>
                    <span className="text-xs font-bold text-slate-700 dark:text-neutral-300 mt-1">
                      R$ {(50 * ticketPrice).toFixed(2).replace(".", ",")}
                    </span>
                  </button>

                  {/* +100 cotas (Popular) */}
                  <button
                    type="button"
                    onClick={() => setQuantity(100)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer relative ${
                      quantity === 100
                        ? "border-[#0E7A3E] dark:border-[#10B981] bg-emerald-50 dark:bg-emerald-950/60 shadow-sm ring-2 ring-emerald-500/30"
                        : "border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900 hover:bg-slate-100 dark:hover:bg-neutral-800"
                    }`}
                  >
                    <span className="absolute -top-2 right-2 bg-amber-400 text-neutral-950 text-[9px] font-black uppercase px-2 py-0.5 rounded-full shadow-sm">
                      Popular
                    </span>
                    <div className="flex justify-between items-center w-full">
                      <span className="text-lg font-black text-slate-900 dark:text-white">+100</span>
                      <span className="text-[11px] text-slate-500 dark:text-neutral-400">cotas</span>
                    </div>
                    <span className="text-xs font-bold text-slate-700 dark:text-neutral-300 mt-1">
                      R$ {(100 * ticketPrice).toFixed(2).replace(".", ",")}
                    </span>
                  </button>

                  {/* +2000 cotas (4x mais chances) */}
                  <button
                    type="button"
                    onClick={() => setQuantity(2000)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer relative ${
                      quantity === 2000
                        ? "border-[#0E7A3E] dark:border-[#10B981] bg-emerald-50 dark:bg-emerald-950/60 shadow-sm ring-2 ring-emerald-500/30"
                        : "border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900 hover:bg-slate-100 dark:hover:bg-neutral-800"
                    }`}
                  >
                    <span className="absolute -top-2 right-2 bg-[#0E7A3E] dark:bg-[#10B981] text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full shadow-sm">
                      4x Chances
                    </span>
                    <div className="flex justify-between items-center w-full">
                      <span className="text-lg font-black text-slate-900 dark:text-white">+2.000</span>
                      <span className="text-[11px] text-slate-500 dark:text-neutral-400">cotas</span>
                    </div>
                    <span className="text-xs font-bold text-slate-700 dark:text-neutral-300 mt-1">
                      R$ {(2000 * ticketPrice).toFixed(2).replace(".", ",")}
                    </span>
                  </button>
                </div>
              </div>

              {/* Manual Counter Input */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-neutral-300 uppercase tracking-wider">
                  Ou digite a quantidade desejada:
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => Math.max(10, prev - 10))}
                    className="w-12 h-12 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-white flex items-center justify-center font-black transition-colors cursor-pointer"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setQuantity(isNaN(val) ? 0 : Math.max(1, val));
                    }}
                    className="flex-1 h-12 text-center text-xl font-black bg-slate-50 dark:bg-neutral-900 border-2 border-slate-200 dark:border-neutral-800 rounded-2xl focus:outline-none focus:border-[#10B981] text-slate-900 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => prev + 10)}
                    className="w-12 h-12 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-white flex items-center justify-center font-black transition-colors cursor-pointer"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Order Calculation Preview */}
              <div className="p-4 bg-slate-50 dark:bg-neutral-900/90 rounded-2xl border border-slate-200/80 dark:border-neutral-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600 dark:text-neutral-400">
                  <span>Quantidade selecionada:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{quantity} bilhetes</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-neutral-400">
                  <span>Preço unitário:</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    R$ {ticketPrice.toFixed(2).replace(".", ",")}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-neutral-800 flex justify-between items-baseline">
                  <span className="font-black text-sm text-slate-900 dark:text-white">Total a Pagar:</span>
                  <span className="text-2xl font-black text-[#0E7A3E] dark:text-[#10B981]">
                    R$ {totalAmount.toFixed(2).replace(".", ",")}
                  </span>
                </div>
              </div>

              {/* Pagamento via Pix Copia e Cola */}
              <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-black text-emerald-950 dark:text-emerald-300 uppercase tracking-wider">
                    <Zap className="w-3.5 h-3.5 text-[#0E7A3E] dark:text-[#10B981] shrink-0" />
                    <span>Pagamento Pix Copia e Cola</span>
                  </div>
                  <span className="text-[10px] bg-emerald-200/80 dark:bg-emerald-800/80 text-emerald-900 dark:text-emerald-100 px-2 py-0.5 rounded-full font-extrabold shrink-0">
                    Copia e Cola
                  </span>
                </div>

                {/* Chave Pix Oficial */}
                <div className="p-3 bg-white dark:bg-neutral-900/90 rounded-xl border border-slate-200 dark:border-neutral-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-[#0E7A3E] dark:text-[#10B981] flex items-center justify-center shrink-0">
                      <Key className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400 block">
                        Chave Pix
                      </span>
                      <div className="font-mono font-black text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                        {pixConfig.receiverKeyDisplay}
                      </div>
                      <span className="text-[10px] font-semibold text-[#0E7A3E] dark:text-emerald-400 truncate block">
                        {pixConfig.merchantName}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPixKey}
                    className={`px-3 py-2 rounded-lg text-[11px] font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer active:scale-95 border ${
                      copiedPixKey
                        ? "bg-[#0E7A3E] dark:bg-[#10B981] text-white border-transparent"
                        : "bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-slate-800 dark:text-neutral-100 border-slate-200 dark:border-neutral-700"
                    }`}
                  >
                    {copiedPixKey ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copiada!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar Chave</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Código Pix Copia e Cola */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-neutral-400 block">
                    Código Pix Copia e Cola (R$ {totalAmount.toFixed(2).replace(".", ",")})
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={pixCopyPasteCode}
                    onFocus={(e) => e.target.select()}
                    aria-label="Código Pix Copia e Cola"
                    className="w-full px-3 py-2 bg-white dark:bg-neutral-900 border border-slate-300 dark:border-neutral-800 rounded-xl font-mono text-[11px] font-semibold text-slate-800 dark:text-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  />
                  <button
                    type="button"
                    onClick={handleCopyPixCode}
                    className={`w-full py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98] border ${
                      copiedPixCode
                        ? "bg-emerald-700 text-white border-emerald-600"
                        : "bg-white hover:bg-emerald-50 dark:bg-neutral-900 dark:hover:bg-emerald-950/60 text-[#0E7A3E] dark:text-[#10B981] border-emerald-300 dark:border-emerald-700/80"
                    }`}
                  >
                    {copiedPixCode ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Código Pix Copia e Cola Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copiar Pix Copia e Cola</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[10px] text-slate-600 dark:text-neutral-400 leading-tight">
                  Copie a chave Pix ou o código Copia e Cola acima, cole no app do seu banco para pagar{" "}
                  <strong className="text-slate-900 dark:text-white">
                    R$ {totalAmount.toFixed(2).replace(".", ",")}
                  </strong>{" "}
                  e clique em Participar do Sorteio para registrar seu pedido.
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 rounded-xl text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Green Action Checkout Button */}
              {isCompleted ? (
                <div className="w-full py-4 rounded-2xl bg-slate-200 dark:bg-neutral-900 text-slate-600 dark:text-neutral-400 border border-slate-300 dark:border-neutral-800 font-bold text-center text-sm">
                  Campanha Concluída / Vendas Encerradas
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleCheckout}
                  disabled={checkoutLoading || quantity <= 0}
                  className="w-full py-4 px-6 rounded-2xl bg-[#0E7A3E] hover:bg-[#16A34A] dark:bg-[#10B981] dark:hover:bg-[#0E7A3E] text-white font-extrabold text-base transition-all duration-200 flex items-center justify-between shadow-[0_8px_25px_rgba(16,185,129,0.35)] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                >
                  <span>
                    {checkoutLoading ? "Gerando Pix..." : "Participar do Sorteio"}
                  </span>
                  <span className="text-emerald-100 font-black">
                    R$ {totalAmount.toFixed(2).replace(".", ",")}
                  </span>
                </button>
              )}

              <p className="text-[11px] text-slate-500 dark:text-neutral-400 text-center flex items-center justify-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#0E7A3E] dark:text-[#10B981]" />
                <span>Ambiente Seguro • Seus números chegam em segundos</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Voltar Navigation Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white dark:bg-neutral-900 hover:bg-slate-50 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-neutral-200 hover:text-slate-950 dark:hover:text-white text-xs sm:text-sm font-bold shadow-sm transition-all group"
          >
            <ArrowLeft className="w-4 h-4 text-[#0E7A3E] dark:text-[#10B981] group-hover:-translate-x-1 transition-transform" />
            <span>Voltar para todas as campanhas</span>
          </Link>
          <p className="text-xs text-slate-500 dark:text-neutral-400 font-medium text-center sm:text-right">
            Quer ver outros prêmios da Bolinha da Sorte? Confira nossa vitrine completa.
          </p>
        </div>
      </div>

      {/* Auth Modal if checkout requires login */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={() => {
          setAuthModalOpen(false);
          handleCheckout(); // Resume checkout
        }}
      />

      {/* Pix Modal when order is created */}
      <PixModal
        isOpen={pixModalOpen}
        order={currentOrder}
        onClose={() => setPixModalOpen(false)}
        onPaymentConfirmed={() => {
          fetchCampaign();
        }}
      />
    </div>
  );
}

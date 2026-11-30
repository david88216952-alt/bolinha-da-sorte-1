"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Lock,
  Calendar,
  ArrowRight,
  Trophy,
  CheckCircle,
  Award,
  ChevronDown,
  ChevronRight,
  Ticket,
  Truck,
  Phone,
  Eye,
  Check,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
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
  drawDate: string;
  status: "ACTIVE" | "COMPLETED";
  coverImageUrl: string;
}

interface WinnerItem {
  id: string;
  campaignTitle: string;
  winnerName: string;
  maskedPhone: string;
  winningTicketNumber: string;
  winnerPhotoUrl: string | null;
  awardedAt: string;
}

export default function EditorialLandingPage() {
  const [heroCampaign, setHeroCampaign] = useState<CampaignItem | null>(null);
  const [campaigns, setCampaigns] = useState<CampaignItem[]>([]);
  const [winners, setWinners] = useState<WinnerItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterTab, setFilterTab] = useState<"all" | "active" | "completed">("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
      } catch (err) {
        console.error("Erro ao carregar dados institucionais:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredCampaigns = campaigns.filter((c) => {
    if (filterTab === "active" && c.status !== "ACTIVE") return false;
    if (filterTab === "completed" && c.status !== "COMPLETED") return false;
    return true;
  });

  const faqs = [
    {
      title: "Acessando suas compras",
      content:
        "Existem duas formas de você conseguir acessar suas compras, a primeira é logando no site, abrindo o menu do site e clicando em 'Entrar' e a segunda forma é visitando o sorteio e clicando em 'Compras' logo abaixo do nome 'Cotas'.",
    },
    {
      title: "Como envio o comprovante?",
      content:
        "Caso você tenha feito o pagamento via Pix QR Code ou copiando o código, não é necessário enviar o comprovante, aguardando até 5 minutos após o pagamento, o sistema irá dar baixa automaticamente, para mais dúvidas entre em contato conosco pelo whatsapp.",
    },
    {
      title: "Como funciona a numeração dos bilhetes de 0000 a 9999?",
      content:
        "Cada ação da Bolinha da Sorte possui exatamente 10.000 cotas disponíveis, numeradas de 0000 até 9999. O resultado oficial é determinado diretamente pela extração oficial da Loteria Federal (CEF), utilizando os 4 dígitos finais do 1º prêmio sorteado pela Caixa Econômica Federal na data programada.",
    },
    {
      title: "Quem paga o frete e a documentação do veículo?",
      content:
        "O ganhador não paga absolutamente nada! O veículo é transportado em caminhão cegonha com seguro total até a porta da sua residência em qualquer município do Brasil, com frete, emplacamento, IPVA e transferência de titularidade 100% pagos pelo Bolinha da Sorte.",
    },
  ];

  return (
    <div className="w-full flex flex-col transition-colors duration-200">
      {/* ========================================================================= */}
      {/* 1. HERO INSTITUCIONAL CINEMATOGRÁFICO (ESTILO APPLE BRASIL)              */}
      {/* ========================================================================= */}
      <section className="relative w-full bg-[#F5F5F7] dark:bg-[#000000] text-[#1D1D1F] dark:text-white pt-12 sm:pt-20 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80 dark:border-neutral-900 overflow-hidden transition-colors duration-200">
        {/* Iluminação Radial Sutil em Verde Esmeralda */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] sm:w-[900px] h-[400px] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12),transparent_70%)] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center text-center space-y-6 sm:space-y-8">
          {/* Kicker Editorial */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
            <span>A plataforma oficial de sorteios auditados</span>
          </motion.div>

          {/* Título Gigante Apple */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#1D1D1F] dark:text-white leading-[1.08] max-w-4xl"
          >
            A nova era dos sorteios online. Simples, auditado e real.
          </motion.h1>

          {/* Subtítulo Amplo com Respiro Visual */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-xl text-slate-600 dark:text-slate-400 font-normal max-w-2xl leading-relaxed"
          >
            Criamos o <strong>Bolinha da Sorte</strong> para elevar a transparência das rifas no Brasil: exatamente 10.000 cotas por ação, extrações públicas pela Loteria Federal e baixa imediata via Pix sem precisar enviar comprovante.
          </motion.p>

          {/* Botões Pílula Limpos de Ação */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <a
              href="#campanhas"
              className="px-7 py-3.5 rounded-full bg-[#10B981] hover:bg-[#0E7A3E] text-white font-extrabold text-sm sm:text-base transition-all shadow-md hover:shadow-lg shadow-emerald-500/20 active:scale-95 inline-flex items-center gap-2"
            >
              <span>Ver Campanhas Abertas</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#como-funciona"
              className="px-6 py-3.5 rounded-full bg-white dark:bg-[#16181D] hover:bg-slate-100 dark:hover:bg-[#20232A] text-[#1D1D1F] dark:text-white border border-slate-200 dark:border-neutral-800 font-bold text-sm sm:text-base transition-all shadow-xs inline-flex items-center gap-1.5"
            >
              <span>Como Funciona</span>
            </a>
          </motion.div>

          {/* Card Destaque Cinematográfico da Campanha Principal */}
          {heroCampaign && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="w-full mt-6 rounded-3xl overflow-hidden bg-white dark:bg-[#16181D] border border-slate-200/90 dark:border-neutral-800 shadow-xl dark:shadow-2xl text-left"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                {/* Imagem do Prêmio */}
                <div className="lg:col-span-7 relative aspect-[16/10] sm:aspect-[16/9] bg-neutral-900 overflow-hidden">
                  <img
                    src={heroCampaign.coverImageUrl || "/images/logo-bs.png"}
                    alt={heroCampaign.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 rounded-full bg-amber-400 text-neutral-950 text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5" />
                      Prêmio em Destaque
                    </span>
                  </div>
                </div>

                {/* Conteúdo Institucional do Prêmio */}
                <div className="lg:col-span-5 p-6 sm:p-8 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#10B981] block">
                      EDIÇÃO ATUAL • NÚMEROS DE 0000 A 9999
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] dark:text-white leading-snug">
                      {heroCampaign.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
                      {heroCampaign.description}
                    </p>
                  </div>

                  {/* Informações de Preço e Extração */}
                  <div className="p-4 rounded-2xl bg-[#F5F5F7] dark:bg-[#000000] border border-slate-200/80 dark:border-neutral-800 space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 dark:text-slate-400">Valor da Cota:</span>
                      <span className="font-extrabold text-base text-emerald-700 dark:text-[#10B981]">
                        R$ {heroCampaign.ticketPrice.toFixed(2).replace(".", ",")}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 dark:text-slate-400">Data do Sorteio:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {new Date(heroCampaign.drawDate).toLocaleDateString("pt-BR")} (Loteria Federal)
                      </span>
                    </div>
                  </div>

                  {/* Botão Pílula Limpo para a Página de Compra */}
                  <Link
                    href={`/campanha/${heroCampaign.id}`}
                    className="w-full py-3.5 px-6 rounded-full bg-[#10B981] hover:bg-[#0E7A3E] text-white font-extrabold text-sm sm:text-base text-center transition-all shadow-md hover:shadow-lg active:scale-98 inline-flex items-center justify-center gap-2"
                  >
                    <span>Participar Desta Edição</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. OS 3 NÚMEROS QUE DEFINEM O BOLINHA DA SORTE                             */}
      {/* ========================================================================= */}
      <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0B0F19] border-b border-slate-200/80 dark:border-neutral-900 transition-colors duration-200">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-neutral-800">
            <div className="pt-6 md:pt-0 md:pr-8 space-y-2">
              <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#10B981]">
                10.000
              </span>
              <h4 className="text-base font-bold text-[#1D1D1F] dark:text-white">
                Cotas Exatas de 0000 a 9999
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Sem sorteios com milhões de números impossíveis. Limite rigoroso de cotas para maximizar sua chance real de vitória.
              </p>
            </div>

            <div className="pt-6 md:pt-0 md:px-8 space-y-2">
              <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#10B981]">
                3 seg
              </span>
              <h4 className="text-base font-bold text-[#1D1D1F] dark:text-white">
                Baixa Automática via Pix
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Integração direta com o Banco Central e Mercado Pago. Você paga no app do banco e suas cotas são liberadas na hora, sem envio de comprovante.
              </p>
            </div>

            <div className="pt-6 md:pt-0 md:pl-8 space-y-2">
              <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#10B981]">
                100%
              </span>
              <h4 className="text-base font-bold text-[#1D1D1F] dark:text-white">
                Auditado pela Loteria Federal
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Resultados públicos e transparentes atrelados diretamente à extração oficial da Caixa Econômica Federal (CEF).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. OS 4 PILARES DE SEGURANÇA E CONFIANÇA (ESTILO APPLE)                   */}
      {/* ========================================================================= */}
      <section
        id="como-funciona"
        className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F5F5F7] dark:bg-[#000000] text-[#1D1D1F] dark:text-white border-b border-slate-200/80 dark:border-neutral-900 transition-colors duration-200"
      >
        <div className="max-w-5xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#10B981] block">
              COMO FUNCIONA O BOLINHA DA SORTE
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              Construído com base na transparência e tecnologia.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Conheça os pilares que garantem a legitimidade de cada sorteio do início ao fim.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Pilar 1: Numeração de 4 Dígitos */}
            <div className="p-7 sm:p-9 rounded-3xl bg-white dark:bg-[#16181D] border border-slate-200/90 dark:border-neutral-800 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-[#10B981] border border-emerald-500/20 flex items-center justify-center">
                  <Ticket className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">1. Numeração de 0000 a 9999</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Toda campanha possui um teto de exatamente 10.000 bilhetes. Não existem números com 7 ou 8 dígitos: cada participante concorre em uma faixa palpável e auditável de 0000 até 9999.
                </p>
              </div>

              {/* Mockup Interativo dos Bilhetes */}
              <div className="p-4 rounded-2xl bg-[#F5F5F7] dark:bg-[#000000] border border-slate-200/80 dark:border-neutral-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono font-bold">
                  <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-neutral-800 text-slate-800 dark:text-neutral-200 shadow-2xs">
                    #0145
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-neutral-800 text-slate-800 dark:text-neutral-200 shadow-2xs">
                    #3890
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-neutral-800 text-slate-800 dark:text-neutral-200 shadow-2xs">
                    #7124
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-400 text-neutral-950 font-black text-xs text-center shadow-sm flex items-center justify-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>#5042 🏆 Cota Premiada Instantânea no Pix</span>
                </div>
              </div>
            </div>

            {/* Pilar 2: Baixa Automática Instantânea */}
            <div className="p-7 sm:p-9 rounded-3xl bg-white dark:bg-[#16181D] border border-slate-200/90 dark:border-neutral-800 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-[#10B981] border border-emerald-500/20 flex items-center justify-center">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">2. Baixa Automática sem Comprovante</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Esqueça a dor de cabeça de enviar prints no WhatsApp. O sistema se conecta via Webhook oficial à rede bancária do Pix: no momento em que seu banco confirma o pagamento, suas cotas são homologadas instantaneamente.
                </p>
              </div>

              {/* Mockup do QR Code e Confirmação */}
              <div className="p-4 rounded-2xl bg-[#F5F5F7] dark:bg-[#000000] border border-slate-200/80 dark:border-neutral-800 flex items-center justify-between gap-3">
                <div className="w-11 h-11 p-1 bg-white rounded-lg shadow-xs flex items-center justify-center shrink-0">
                  <QRCodeSVG value="https://bolinhadasorte.com.br" size={38} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate font-mono">
                    Chave: {OFFICIAL_PIX_KEY_DISPLAY}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#10B981]">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Compensação em Tempo Real
                  </span>
                </div>
              </div>
            </div>

            {/* Pilar 3: Auditoria pela Loteria Federal */}
            <div className="p-7 sm:p-9 rounded-3xl bg-white dark:bg-[#16181D] border border-slate-200/90 dark:border-neutral-800 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-[#10B981] border border-emerald-500/20 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">3. Auditoria pela Loteria Federal</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Não utilizamos globos caseiros ou sorteadores aleatórios internos. O bilhete premiado é extraído diretamente dos 4 dígitos finais do 1º prêmio oficial divulgado pela Caixa Econômica Federal na data informada.
                </p>
              </div>

              {/* Mockup da Extração CEF */}
              <div className="p-4 rounded-2xl bg-[#F5F5F7] dark:bg-[#000000] border border-slate-200/80 dark:border-neutral-800 space-y-1">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase block">
                  Regra Oficial de Apuração
                </span>
                <p className="text-xs font-mono font-bold text-slate-800 dark:text-neutral-200">
                  1º Prêmio CEF: 4<strong>8921</strong> ➔ Cota Ganhadora: #8921
                </p>
              </div>
            </div>

            {/* Pilar 4: Proteção LGPD Rigorosa */}
            <div className="p-7 sm:p-9 rounded-3xl bg-white dark:bg-[#16181D] border border-slate-200/90 dark:border-neutral-800 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-[#10B981] border border-emerald-500/20 flex items-center justify-center">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">4. Privacidade e Blindagem LGPD</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Sua segurança é nossa prioridade. Todos os telefones são estritamente mascarados no servidor antes de qualquer exibição pública no formato (XX) *****-****, e o CPF do comprador jamais é divulgado.
                </p>
              </div>

              {/* Mockup do Mascaramento LGPD */}
              <div className="p-4 rounded-2xl bg-[#F5F5F7] dark:bg-[#000000] border border-slate-200/80 dark:border-neutral-800 space-y-1 text-xs font-mono">
                <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400">
                  <span>TELEFONE SANITIZADO:</span>
                  <span className="text-[#10B981] font-bold">LGPD COMPLIANT</span>
                </div>
                <p className="font-bold text-slate-800 dark:text-neutral-200">
                  Nome do Ganhador • (75) *****-****
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. VITRINE DE CAMPANHAS ATIVAS (FORMATO EDITORIAL MINIMALISTA)            */}
      {/* ========================================================================= */}
      <section
        id="campanhas"
        className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0B0F19] text-[#1D1D1F] dark:text-white border-b border-slate-200/80 dark:border-neutral-900 transition-colors duration-200"
      >
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header com Filtros em Pílula */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-widest text-[#10B981] block">
                PREMIAÇÕES DISPONÍVEIS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Escolha a sua cota da sorte
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Acesse a página da campanha e garanta sua reserva em poucos segundos.
              </p>
            </div>

            {/* Filtros em Pílula */}
            <div className="flex items-center gap-1 p-1 bg-[#F5F5F7] dark:bg-[#16181D] rounded-full border border-slate-200 dark:border-neutral-800 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setFilterTab("all")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  filterTab === "all"
                    ? "bg-[#1D1D1F] dark:bg-white text-white dark:text-slate-950 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                Todas
              </button>
              <button
                type="button"
                onClick={() => setFilterTab("active")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  filterTab === "active"
                    ? "bg-[#10B981] text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                Disponíveis
              </button>
              <button
                type="button"
                onClick={() => setFilterTab("completed")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  filterTab === "completed"
                    ? "bg-slate-700 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                Concluídas
              </button>
            </div>
          </div>

          {/* Grid Editorial das Ações */}
          {filteredCampaigns.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-[#F5F5F7] dark:bg-[#16181D] border border-slate-200 dark:border-neutral-800 space-y-2">
              <Trophy className="w-10 h-10 text-slate-400 dark:text-slate-600 mx-auto" />
              <p className="text-sm font-bold">Nenhuma campanha neste filtro no momento.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {filteredCampaigns.map((camp) => {
                const isCompleted = camp.status === "COMPLETED";

                return (
                  <article
                    key={camp.id}
                    className="flex flex-col rounded-3xl overflow-hidden bg-[#F5F5F7] dark:bg-[#16181D] border border-slate-200/90 dark:border-neutral-800 shadow-sm hover:shadow-xl transition-all duration-300 group"
                  >
                    <div className="relative aspect-[16/10] bg-neutral-900 overflow-hidden">
                      <img
                        src={camp.coverImageUrl || "/images/logo-bs.png"}
                        alt={camp.title}
                        className={`w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 ${
                          isCompleted ? "grayscale" : ""
                        }`}
                      />
                      <div className="absolute top-4 left-4">
                        {isCompleted ? (
                          <span className="px-3 py-1 rounded-full bg-[#2D3133] text-white text-[11px] font-black uppercase tracking-wider shadow-sm">
                            Concluído
                          </span>
                        ) : (
                          <span className="px-3.5 py-1 rounded-full bg-[#0E7A3E] text-white text-[11px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
                            Adquira já!
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-4 right-4 px-3.5 py-1 rounded-full bg-black/85 backdrop-blur-md text-white text-xs font-black shadow-md">
                        R$ {camp.ticketPrice.toFixed(2).replace(".", ",")} / cota
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                          <span className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-[#10B981]">
                            <Calendar className="w-3.5 h-3.5" />
                            Sorteio: {new Date(camp.drawDate).toLocaleDateString("pt-BR")}
                          </span>
                          <span>Loteria Federal</span>
                        </div>

                        <h3 className="text-xl font-bold text-[#1D1D1F] dark:text-white group-hover:text-[#10B981] transition-colors">
                          {camp.title}
                        </h3>

                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                          {camp.description}
                        </p>
                      </div>

                      <div className="pt-2">
                        <Link
                          href={`/campanha/${camp.id}`}
                          className="w-full py-3.5 px-5 rounded-full bg-[#1D1D1F] hover:bg-black dark:bg-white dark:hover:bg-slate-200 text-white dark:text-[#1D1D1F] font-extrabold text-xs text-center transition-all shadow-sm active:scale-98 flex items-center justify-center gap-2"
                        >
                          <span>{isCompleted ? "Ver Resultado do Sorteio" : "Participar Desta Ação"}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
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
      {/* 5. MURAL DE GANHADORES COM PROTEÇÃO LGPD                                  */}
      {/* ========================================================================= */}
      <section
        id="ganhadores"
        className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F5F5F7] dark:bg-[#000000] text-[#1D1D1F] dark:text-white border-b border-slate-200/80 dark:border-neutral-900 transition-colors duration-200"
      >
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-widest text-[#10B981] block">
                HISTÓRICO REAL
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Galeria de Ganhadores
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Pessoas reais contempladas em sorteios públicos e auditados pela Loteria Federal.
              </p>
            </div>

            <Link
              href="/ganhadores"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-[#10B981] hover:underline self-start sm:self-auto"
            >
              <span>Ver todos os resultados oficiais</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {winners.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-white dark:bg-[#16181D] border border-slate-200 dark:border-neutral-800 space-y-2">
              <Trophy className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
              <p className="text-sm font-bold">Os próximos ganhadores serão exibidos aqui após a apuração.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {winners.slice(0, 3).map((w, idx) => (
                <article
                  key={idx}
                  className="rounded-3xl overflow-hidden bg-white dark:bg-[#16181D] border border-slate-200/90 dark:border-neutral-800 shadow-sm flex flex-col justify-between"
                >
                  <div className="relative h-48 bg-neutral-950 flex items-center justify-center overflow-hidden">
                    {w.winnerPhotoUrl ? (
                      <img
                        src={w.winnerPhotoUrl}
                        alt={w.winnerName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-4 space-y-2">
                        <div className="w-14 h-14 rounded-full bg-linear-to-tr from-amber-500 to-yellow-300 flex items-center justify-center shadow-md">
                          <Trophy className="w-7 h-7 text-neutral-950" />
                        </div>
                        <span className="text-white text-[11px] font-bold uppercase tracking-wider">
                          Ganhador Homologado
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-3 right-3 bg-black/85 backdrop-blur-md px-3 py-1 rounded-full text-white font-mono text-xs font-black shadow-md border border-white/10">
                      Cota: #{w.winningTicketNumber}
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <h4 className="font-extrabold text-base text-[#1D1D1F] dark:text-white">
                        {w.winnerName}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono flex items-center gap-1.5 mt-0.5">
                        <Phone className="w-3.5 h-3.5 text-[#10B981]" />
                        <span>{w.maskedPhone}</span>
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-[#F5F5F7] dark:bg-[#000000] border border-slate-100 dark:border-neutral-800 text-xs">
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">
                        Prêmio Entregue
                      </span>
                      <span className="font-bold text-slate-800 dark:text-slate-200 line-clamp-1">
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
      {/* 6. FAQ OFICIAL MINIMALISTA COM OS TEXTOS OBRIGATÓRIOS                      */}
      {/* ========================================================================= */}
      <section
        id="duvidas"
        className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0B0F19] text-[#1D1D1F] dark:text-white transition-colors duration-200"
      >
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#10B981] block">
              DÚVIDAS FREQUENTES
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Tudo o que você precisa saber
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Respostas claras e oficiais para participar com total segurança.
            </p>
          </div>

          <div className="border-t border-slate-200 dark:border-neutral-800 divide-y divide-slate-200 dark:divide-neutral-800">
            {faqs.map((faq, idx) => (
              <div key={idx} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left gap-4 cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-bold text-[#1D1D1F] dark:text-white group-hover:text-[#10B981] transition-colors">
                    {faq.title}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                      openFaq === idx ? "rotate-180 text-[#10B981]" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="pt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {faq.content}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Final Institucional */}
          <div className="pt-8 text-center">
            <a
              href="#campanhas"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#10B981] hover:bg-[#0E7A3E] text-white font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
            >
              <span>Explorar Campanhas Disponíveis</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

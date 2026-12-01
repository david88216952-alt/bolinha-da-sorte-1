"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HelpCircle,
  ChevronDown,
  ShoppingBag,
  Receipt,
  ShieldCheck,
  Truck,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";

export default function AjudaPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      title: "Acessando suas compras",
      icon: ShoppingBag,
      content:
        "Existem duas formas de você conseguir acessar suas compras, a primeira é logando no site, abrindo o menu do site e clicando em 'Entrar' e a segunda forma é visitando o sorteio e clicando em 'Compras' logo abaixo do nome 'Cotas'.",
      isMandatory: true,
    },
    {
      title: "Como envio o comprovante?",
      icon: Receipt,
      content:
        "Caso você tenha feito o pagamento via Pix QR Code ou copiando o código, não é necessário enviar o comprovante, aguardando até 5 minutos após o pagamento, o sistema irá dar baixa automaticamente, para mais dúvidas entre em contato conosco pelo whatsapp.",
      isMandatory: true,
    },
    {
      title: "Como funciona o sorteio pela Loteria Federal?",
      icon: ShieldCheck,
      content:
        "Todos os nossos sorteios oficiais são diretamente atrelados aos 5 prêmios da extração oficial da Loteria Federal (CEF) do dia indicado. O bilhete contemplado utiliza a combinação direta dos dígitos finais divulgados publicamente pela Caixa, garantindo 100% de segurança e impossibilidade de qualquer manipulação.",
    },
    {
      title: "O que são as Cotas Premiadas e como recebo?",
      icon: Sparkles,
      content:
        "As Cotas Premiadas são bilhetes da sorte especiais com valores instantâneos (como R$ 2.500, R$ 5.000 ou R$ 10.000). Caso você selecione ou receba um desses números na sua compra, o sistema identifica na hora e nossa equipe realiza a transferência Pix instantaneamente para a sua chave cadastrada sem burocracia.",
    },
    {
      title: "Quem paga o frete e a documentação do veículo?",
      icon: Truck,
      content:
        "O ganhador não paga absolutamente nada! O veículo é transportado em caminhão cegonha fechado com seguro total até a porta da sua casa em qualquer estado ou município do Brasil, com frete, emplacamento, IPVA e transferência de titularidade 100% pagos pela Bolinha da Sorte.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-20">
      {/* Navigation / Back Bar */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-neutral-900 hover:bg-slate-50 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-neutral-200 hover:text-slate-950 dark:hover:text-white text-xs sm:text-sm font-bold shadow-sm transition-all group"
        >
          <ArrowLeft className="w-4 h-4 text-[#0E7A3E] dark:text-[#10B981] group-hover:-translate-x-1 transition-transform" />
          <span>Voltar ao Início</span>
        </Link>
        <span className="text-xs text-slate-500 dark:text-neutral-400 font-medium">
          Central de Suporte
        </span>
      </div>

      {/* Header Banner */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 text-xs font-black uppercase tracking-wider">
          <HelpCircle className="w-4 h-4 text-[#0E7A3E] dark:text-[#10B981]" />
          <span>Central de Ajuda e Suporte</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Perguntas Frequentes (FAQ)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 leading-relaxed">
          Tire suas dúvidas sobre acesso a compras, confirmação do Pix, cotas premiadas e entrega de prêmios.
        </p>
      </section>

      {/* Accordion Component */}
      <section className="bg-white dark:bg-[#0D1117] rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-xl border border-slate-200/90 dark:border-neutral-800 space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const Icon = faq.icon;

          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isOpen
                  ? "bg-emerald-50/40 dark:bg-neutral-900 border-emerald-300 dark:border-emerald-500/60 shadow-sm"
                  : "bg-slate-50/70 dark:bg-neutral-950/80 border-slate-200/80 dark:border-neutral-800/80 hover:border-slate-300 dark:hover:border-neutral-700"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#0E7A3E] dark:bg-[#10B981] text-white"
                        : "bg-white dark:bg-neutral-900 text-slate-600 dark:text-neutral-400 border border-slate-200 dark:border-neutral-800"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    {faq.title}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                    isOpen ? "rotate-180 text-[#0E7A3E] dark:text-[#10B981]" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-slate-700 dark:text-neutral-300 leading-relaxed border-t border-slate-200/70 dark:border-neutral-800/80 mt-1">
                  <p>{faq.content}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* WhatsApp Support Card */}
      <section className="p-6 sm:p-8 bg-gradient-to-br from-neutral-950 via-neutral-900 to-black text-white rounded-3xl border border-neutral-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div className="space-y-1.5 max-w-md">
          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
            Ainda precisa de ajuda?
          </span>
          <h3 className="text-xl font-black text-white">
            Fale com a nossa equipe no WhatsApp
          </h3>
          <p className="text-xs text-neutral-400">
            Atendimento disponível todos os dias para esclarecer dúvidas sobre seus bilhetes e pagamentos.
          </p>
        </div>

        <a
          href="https://api.whatsapp.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-sm rounded-2xl shadow-lg transition-all active:scale-95 shrink-0"
        >
          <WhatsAppIcon className="w-5 h-5 fill-white" />
          <span>Chamar no WhatsApp</span>
        </a>
      </section>

      {/* Bottom Back Button */}
      <div className="pt-2 flex justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white dark:bg-neutral-900 hover:bg-slate-50 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-neutral-200 hover:text-slate-950 dark:hover:text-white text-sm font-bold shadow-sm transition-all group"
        >
          <ArrowLeft className="w-4 h-4 text-[#0E7A3E] dark:text-[#10B981] group-hover:-translate-x-1 transition-transform" />
          <span>Voltar para a Página Inicial</span>
        </Link>
      </div>
    </div>
  );
}

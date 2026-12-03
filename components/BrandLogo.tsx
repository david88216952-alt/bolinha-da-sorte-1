"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  variant?: "default" | "admin";
  contrast?: "auto" | "light" | "dark";
  href?: string;
  badgeClassName?: string;
  textClassName?: string;
}

export default function BrandLogo({
  className = "",
  size = "md",
  showText = true,
  variant = "default",
  contrast = "auto",
  href,
  badgeClassName = "",
  textClassName = "",
}: BrandLogoProps) {
  // Configuração de tamanhos do emblema BS sem caixa de fundo
  const sizeConfig = {
    sm: {
      badge: "w-8 h-8",
      image: 34,
      title: "text-[13px] tracking-[0.04em]",
      sub: "text-[8.5px] tracking-[0.24em]",
      adminBadge: "text-[9px] px-1.5 py-0.5",
    },
    md: {
      badge: "w-10 h-10 sm:w-11 sm:h-11",
      image: 44,
      title: "text-[15px] sm:text-[17px] tracking-[0.04em]",
      sub: "text-[9.5px] sm:text-[10px] tracking-[0.24em]",
      adminBadge: "text-[10px] px-1.5 py-0.5",
    },
    lg: {
      badge: "w-12 h-12 sm:w-13 sm:h-13",
      image: 52,
      title: "text-lg sm:text-xl tracking-[0.04em]",
      sub: "text-[10.5px] sm:text-[11px] tracking-[0.24em]",
      adminBadge: "text-[11px] px-2 py-0.5",
    },
    xl: {
      badge: "w-14 h-14 sm:w-16 sm:h-16",
      image: 64,
      title: "text-xl sm:text-2xl tracking-[0.04em]",
      sub: "text-xs tracking-[0.26em]",
      adminBadge: "text-xs px-2 py-0.5",
    },
  };

  const currentSize = sizeConfig[size] || sizeConfig.md;

  // Definição de contraste absoluto:
  // - "dark": força texto branco (ex: cabeçalhos ou rodapés pretos)
  // - "light": força texto ultra escuro slate-950
  // - "auto": slate-950 no tema claro e branco puro no tema escuro
  const titleColor =
    contrast === "dark"
      ? "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
      : contrast === "light"
      ? "text-slate-950"
      : "text-slate-950 dark:text-white";

  const subColor =
    contrast === "dark"
      ? "text-[#FACC15]"
      : contrast === "light"
      ? "text-emerald-700"
      : "text-emerald-700 dark:text-[#FACC15]";

  const content = (
    <div
      className={`inline-flex items-center gap-3 select-none transition-transform duration-200 ${className}`}
    >
      {/* Emblema BS oficial sem fundo em alta nitidez */}
      <div
        className={`flex items-center justify-center shrink-0 ${currentSize.badge} ${badgeClassName}`}
      >
        <Image
          src="/images/logo-bs-pro.png"
          alt="BS — Bolinha da Sorte"
          width={currentSize.image}
          height={currentSize.image}
          unoptimized
          className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
          priority
        />
      </div>

      {/* Tipografia Oficial Executiva */}
      {showText && (
        <div className={`flex flex-col justify-center gap-0.5 leading-none ${textClassName}`}>
          <div className="flex items-center gap-1.5">
            <span
              className={`font-black uppercase ${currentSize.title} ${titleColor}`}
            >
              BOLINHA
            </span>
            {variant === "admin" && (
              <span
                className={`font-mono font-bold uppercase rounded-md bg-emerald-500/15 text-[#10B981] border border-emerald-500/30 ${currentSize.adminBadge}`}
              >
                ADMIN
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-[2px] w-3 rounded-full bg-linear-to-r from-[#059669] to-[#EAB308] shrink-0" />
            <span
              className={`font-extrabold uppercase ${currentSize.sub} ${subColor}`}
            >
              DA SORTE
            </span>
          </div>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="group inline-flex items-center hover:opacity-95 transition-opacity"
      >
        {content}
      </Link>
    );
  }

  return content;
}

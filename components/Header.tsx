"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  User as UserIcon,
  ShoppingBag,
  Trophy,
  HelpCircle,
  LogOut,
  Home,
  Flame,
  Zap,
} from "lucide-react";
import AuthModal from "./AuthModal";
import ThemeToggle from "./ThemeToggle";
import BrandLogo from "./BrandLogo";

interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: string;
}

export default function Header() {
  const pathname = usePathname();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Carregar sessão do usuário
  const fetchSession = async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      const data = await res.json();
      setUser(data.user || null);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    fetchSession();
  }, []);

  // Fechar menu ao mudar de rota
  useEffect(() => {
    setUserMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setUserMenuOpen(false);
      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  // Links suaves de navegação desktop
  const desktopNavLinks = [
    { href: "/", label: "Início" },
    { href: pathname === "/" ? "#campanhas" : "/#campanhas", label: "Campanhas" },
    { href: pathname === "/" ? "#como-funciona" : "/#como-funciona", label: "Como Funciona" },
    { href: "/ganhadores", label: "Ganhadores" },
    { href: pathname === "/" ? "#duvidas" : "/ajuda", label: "Dúvidas" },
  ];

  // 4 Links rápidos na linha secundária mobile (< 640px)
  const mobileNavLinks = [
    { href: "/", label: "Início", icon: Home },
    { href: "/minhas-compras", label: "Compras", icon: ShoppingBag },
    { href: "/ganhadores", label: "Ganhadores", icon: Trophy },
    { href: "/ajuda", label: "Ajuda", icon: HelpCircle },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-colors duration-200">
        {/* Barra Superior Principal Translúcida */}
        <div className="w-full bg-white/85 dark:bg-[#000000]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-neutral-800/80 shadow-xs">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
            {/* 1. Logotipo Oficial Bolinha da Sorte */}
            <BrandLogo href="/" size="md" />

            {/* 2. Menu Desktop e Tablet (>= 640px) */}
            <nav className="hidden sm:flex items-center gap-1 sm:gap-2 md:gap-4">
              {desktopNavLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`text-xs md:text-sm font-medium transition-colors px-2.5 py-1.5 rounded-full ${
                      active
                        ? "text-[#10B981] font-bold bg-emerald-50 dark:bg-emerald-950/40"
                        : "text-slate-600 dark:text-neutral-300 hover:text-slate-950 dark:hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* 3. Ações à Direita: Tema + Botão Pílula */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <ThemeToggle />

              {user ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-bold transition-all hover:shadow-sm cursor-pointer"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#10B981] text-white flex items-center justify-center text-[10px] font-black">
                      {user.fullName.substring(0, 1).toUpperCase()}
                    </div>
                    <span className="truncate max-w-[100px] sm:max-w-[130px]">
                      {user.fullName.split(" ")[0]}
                    </span>
                  </button>

                  {/* Dropdown Menu Usuário */}
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-2xl shadow-2xl p-2 z-50 text-slate-900 dark:text-white">
                      <div className="px-3 py-2 border-b border-slate-100 dark:border-neutral-800">
                        <p className="text-xs font-bold truncate">{user.fullName}</p>
                        <p className="text-[11px] text-slate-500 dark:text-neutral-400 truncate">
                          {user.email}
                        </p>
                      </div>

                      <Link
                        href="/minhas-compras"
                        onClick={() => setUserMenuOpen(false)}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-xl transition-colors mt-1"
                      >
                        <ShoppingBag className="w-4 h-4 text-[#10B981]" />
                        <span>Minhas Compras</span>
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors mt-1 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sair da Conta</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    setAuthModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#10B981] hover:bg-[#0E7A3E] text-white font-extrabold text-xs transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  <span>Entrar</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Faixa Fina "AO VIVO" (Ticker Discreto Abaixo do Cabeçalho com Suporte Perfeito Dual-Theme) */}
        <div className="w-full bg-[#F5F5F7] dark:bg-[#0D1117] text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-neutral-800/80 py-1 px-3 overflow-hidden transition-colors">
          <div className="max-w-6xl mx-auto flex items-center justify-center text-[10px] sm:text-xs font-medium gap-2 truncate">
            <span className="flex items-center gap-1 text-emerald-700 dark:text-[#10B981] font-bold shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
              AO VIVO
            </span>
            <span className="text-slate-400 dark:text-slate-600">•</span>
            <span className="truncate">
              ⚡ Cotas de 0000 a 9999 • Baixa automática via Pix em tempo real • Auditoria oficial pela Loteria Federal
            </span>
          </div>
        </div>

        {/* Linha Secundária Mobile (< 640px): 4 Links Visíveis sem cortes */}
        <div className="sm:hidden w-full bg-white/95 dark:bg-[#000000]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-neutral-800/80 px-2 py-1.5">
          <div className="grid grid-cols-4 text-center">
            {mobileNavLinks.map((link) => {
              const active = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`flex flex-col items-center justify-center py-1 rounded-lg text-[10px] font-bold transition-colors ${
                    active
                      ? "text-[#10B981]"
                      : "text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 mb-0.5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* Auth Modal Global */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authMode}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(loggedUser) => {
          setUser(loggedUser);
          setAuthModalOpen(false);
          if (loggedUser.role === "ADMIN") {
            window.location.href = "/admin/dashboard";
          }
        }}
      />
    </>
  );
}

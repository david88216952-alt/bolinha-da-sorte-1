import type { Metadata } from "next";
import "./globals.css";
import ClientLayoutShell from "@/components/ClientLayoutShell";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ConfirmDialogProvider } from "@/components/ConfirmDialogProvider";

export const metadata: Metadata = {
  title: "Bolinha da Sorte — Plataforma Oficial de Rifas e Sorteios",
  description:
    "Participe dos melhores sorteios com cotas a partir de R$ 0,02, pagamento instantâneo via Pix, baixa automática e sorteio 100% auditado pela Loteria Federal.",
  icons: {
    icon: "/images/logo-bs.png",
    shortcut: "/images/logo-bs.png",
    apple: "/images/logo-bs.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark h-full antialiased" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                localStorage.setItem('theme', 'dark');
                document.documentElement.classList.add('dark');
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#000000] text-white transition-colors duration-200 overflow-x-hidden">
        <ThemeProvider>
          <ConfirmDialogProvider>
            <ClientLayoutShell>{children}</ClientLayoutShell>
          </ConfirmDialogProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const onlyIfEmpty = process.argv.includes("--if-empty");

  if (onlyIfEmpty) {
    const [userCount, campaignCount] = await Promise.all([
      prisma.user.count(),
      prisma.campaign.count(),
    ]);
    if (userCount > 0 && campaignCount > 0) {
      console.log(
        `Banco já populado (${userCount} usuários, ${campaignCount} campanhas). Seed ignorado.`
      );
      return;
    }
  }

  console.log("Iniciando seed do banco de dados...");

  // Limpar tabelas existentes
  await prisma.winner.deleteMany();
  await prisma.instantPrize.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.order.deleteMany();
  await prisma.campaign.deleteMany();
  await prisma.user.deleteMany();

  // 1. Criar Usuários
  const adminPassword = await bcrypt.hash("admin123", 10);
  const userPassword = await bcrypt.hash("cliente123", 10);

  const admin = await prisma.user.create({
    data: {
      fullName: "Carlos Eduardo Silveira",
      email: "admin@bolinhadasorte.com.br",
      cpf: "000.111.222-33",
      phone: "(11) 99876-5432",
      passwordHash: adminPassword,
      role: "ADMIN",
    },
  });

  const lucas = await prisma.user.create({
    data: {
      fullName: "Lucas Matheus Nogueira",
      email: "lucas@cliente.com.br",
      cpf: "123.456.789-00",
      phone: "(43) 99123-4567",
      passwordHash: userPassword,
      role: "USER",
    },
  });

  const ricardo = await prisma.user.create({
    data: {
      fullName: "Ricardo Silveira P.",
      email: "ricardo@cliente.com.br",
      cpf: "234.567.890-11",
      phone: "(11) 98111-2233",
      passwordHash: userPassword,
      role: "USER",
    },
  });

  const amanda = await prisma.user.create({
    data: {
      fullName: "Amanda Vasconcelos",
      email: "amanda@cliente.com.br",
      cpf: "345.678.901-22",
      phone: "(21) 97222-3344",
      passwordHash: userPassword,
      role: "USER",
    },
  });

  const felipe = await prisma.user.create({
    data: {
      fullName: "Felipe Augusto D.",
      email: "felipe@cliente.com.br",
      cpf: "456.789.012-33",
      phone: "(31) 99333-4455",
      passwordHash: userPassword,
      role: "USER",
    },
  });

  const marcos = await prisma.user.create({
    data: {
      fullName: "Marcos Vinicius S.",
      email: "marcos@cliente.com.br",
      cpf: "567.890.123-44",
      phone: "(43) 98444-5566",
      passwordHash: userPassword,
      role: "USER",
    },
  });

  const juliana = await prisma.user.create({
    data: {
      fullName: "Juliana C. Vasques",
      email: "juliana@cliente.com.br",
      cpf: "678.901.234-55",
      phone: "(61) 99555-6677",
      passwordHash: userPassword,
      role: "USER",
    },
  });

  console.log("Usuários criados!");

  // Pacotes promocionais padrão
  const heroPackages = JSON.stringify([
    { qty: 30, price: 1.8, label: "+30 cotas" },
    { qty: 50, price: 3.0, label: "+50 cotas" },
    { qty: 100, price: 6.0, label: "+100 cotas", popular: true },
    { qty: 2000, price: 120.0, label: "+2.000 cotas", bonus: "4x Mais Chances" },
  ]);

  // 2. Campanhas Ativas (Destaque Principal #1 = Hilux CS + Quadriciclo Honda FourTrax com imagem original)
  const hiluxAgro = await prisma.campaign.create({
    data: {
      id: "hilux-cs-quadriciclo-honda",
      title: "HILUX CS + QUADRICICLO HONDA FOURTRAX OU 250 MIL",
      subtitle: "Participe Agora!",
      description:
        "🚜 KIT AGRO – HILUX + QUADRICICLO HONDA! 🔥 Prepare-se! Nesta ação você concorre a dois superprêmios ZERO KM: 1º PRÊMIO: Toyota Hilux Cabine Simples Automática, modelo 2026, ZERO KM! 2º PRÊMIO: Quadriciclo Honda FourTrax 420, modelo 2027, ZERO KM, versão KIT AGRO — ou R$ 250.000,00 no PIX! Sorteio 100% auditado pela Loteria Federal.",
      prizeValue: 250000.0,
      ticketPrice: 0.06,
      totalTickets: 10000,
      promoPackages: heroPackages,
      promoBannerText:
        "4x MAIS CHANCES! Reserve acima de 2.000 números no KIT AGRO Hilux + Quadriciclo Honda!",
      drawDate: new Date("2026-12-17T18:23:56.287Z"),
      status: "ACTIVE",
      coverImageUrl: "/uploads/premio-1795025553691-439081.webp",
      galleryImages: JSON.stringify([
        "/uploads/premio-1795025553691-439081.webp",
        "/uploads/premio-1794939739698-597969.png",
      ]),
    },
  });

  // Cotas Premiadas (Instant Prizes) da Campanha Destaque (Hilux + Quadriciclo)
  await prisma.instantPrize.createMany({
    data: [
      {
        campaignId: hiluxAgro.id,
        ticketNumber: "8422",
        prizeValue: 10000.0,
        isClaimed: false,
      },
      {
        campaignId: hiluxAgro.id,
        ticketNumber: "9210",
        prizeValue: 5000.0,
        isClaimed: true,
        claimedByName: "Carlos Eduardo M.",
        claimedAt: new Date("2026-11-10T14:20:00Z"),
      },
      {
        campaignId: hiluxAgro.id,
        ticketNumber: "8194",
        prizeValue: 10000.0,
        isClaimed: false,
      },
      {
        campaignId: hiluxAgro.id,
        ticketNumber: "4091",
        prizeValue: 2500.0,
        isClaimed: true,
        claimedByName: "Renata F. Silva",
        claimedAt: new Date("2026-11-11T16:45:00Z"),
      },
      {
        campaignId: hiluxAgro.id,
        ticketNumber: "1994",
        prizeValue: 10000.0,
        isClaimed: false,
      },
    ],
  });

  // Campanha Ativa #2: Moto Ducati Panigale V4S 2026
  const ducati = await prisma.campaign.create({
    data: {
      id: "moto-ducati-panigale-v4s",
      title: "MOTO DUCATI PANIGALE V4S 2026",
      subtitle: "Participe Agora!",
      description:
        "Superbike italiana de 214cv vermelha 0km ou R$ 180.000 no PIX!",
      prizeValue: 180000.0,
      ticketPrice: 0.05,
      totalTickets: 10000,
      promoPackages: heroPackages,
      promoBannerText: "Compre 100 cotas e concorra com mais chances!",
      drawDate: new Date("2026-12-12T20:00:11.638Z"),
      status: "ACTIVE",
      coverImageUrl: "/images/premios/moto-bmw.jpg",
      galleryImages: JSON.stringify(["/images/premios/moto-bmw.jpg"]),
    },
  });

  // Campanha Ativa #3: Pix Premiado 50k
  const pixCamp = await prisma.campaign.create({
    data: {
      id: "pix-premiado-50k",
      title: "Pix Premiado R$ 50.000,00 na Hora",
      subtitle: "Adquira já!",
      description:
        "Dinheiro livre de impostos transferido direto na sua chave Pix no momento do sorteio oficial!",
      prizeValue: 50000.0,
      ticketPrice: 0.02,
      totalTickets: 10000,
      promoPackages: heroPackages,
      promoBannerText: "Apenas R$ 0,02 a cota! O sorteio mais rápido do Brasil!",
      drawDate: new Date("2026-12-25T19:00:00Z"),
      status: "ACTIVE",
      coverImageUrl: "/images/premios/pix-50k.jpg",
      galleryImages: JSON.stringify(["/images/premios/pix-50k.jpg"]),
    },
  });

  // 3. Campanhas Concluídas (com imagens originais locais)
  const porsche = await prisma.campaign.create({
    data: {
      id: "porsche-911-s",
      title: "Porsche 911 S",
      subtitle: "Concluído",
      description:
        "Porsche 911 Carrera S entregue com documentação 100% paga. Sorteio oficial auditado e baseado na extração da Loteria Federal.",
      prizeValue: 350000.0,
      ticketPrice: 0.06,
      totalTickets: 10000,
      promoPackages: heroPackages,
      promoBannerText: null,
      drawDate: new Date("2026-11-16T18:34:47.402Z"),
      status: "COMPLETED",
      coverImageUrl: "/uploads/premio-1794854060492-779560.webp",
      galleryImages: JSON.stringify([
        "/uploads/premio-1794854060492-779560.webp",
        "/uploads/premio-1794854371526-733000.jpg",
      ]),
    },
  });

  const fordF4000 = await prisma.campaign.create({
    data: {
      id: "caminhao-ford-f4000",
      title: "CAMINHÃO FORD F4000 CUSTOMIZADO",
      subtitle: "Concluído",
      description:
        "Caminhão Ford F-4000 Customizado completo + Tanque Cheio + R$ 50.000 no Pix, ou R$ 500.000,00 limpos e livres de impostos diretamente na conta bancária via Pix.",
      prizeValue: 500000.0,
      ticketPrice: 0.06,
      totalTickets: 10000,
      promoPackages: heroPackages,
      promoBannerText:
        "4x MAIS CHANCES! Reserve acima de 2.000 números e ganhe 4x mais chances no Caminhão F4000!",
      drawDate: new Date("2026-11-10T19:30:00Z"),
      status: "COMPLETED",
      coverImageUrl: "/images/premios/ford-f4000.jpg",
      galleryImages: JSON.stringify(["/images/premios/ford-f4000.jpg"]),
    },
  });

  await prisma.campaign.create({
    data: {
      id: "toyota-hilux-gr-sport",
      title: "Toyota Hilux GR-Sport 4x4 2026 Turbo Diesel 0km",
      subtitle: "Concluído",
      description:
        "A picape mais cobiçada do Brasil com pacote esportivo GR completo, tração 4x4, interior em couro com costuras vermelhas ou R$ 350.000,00 no PIX!",
      prizeValue: 350000.0,
      ticketPrice: 0.06,
      totalTickets: 10000,
      promoPackages: heroPackages,
      promoBannerText: "Super combo: Leve 100 cotas e concorra!",
      drawDate: new Date("2026-11-05T23:03:00Z"),
      status: "COMPLETED",
      coverImageUrl: "/images/premios/toyota.jpg",
      galleryImages: JSON.stringify(["/images/premios/toyota.jpg"]),
    },
  });

  await prisma.campaign.create({
    data: {
      id: "bmw-r-1250-gs-adventure",
      title: "BMW R 1250 GS Adventure Triple Black 0km + R$ 20.000 no PIX",
      subtitle: "Concluído",
      description:
        "A big trail definitiva com tanque de 30L, baús originais inclusos, quickshifter, painel TFT conectável e R$ 20.000,00 extras na conta!",
      prizeValue: 140000.0,
      ticketPrice: 0.05,
      totalTickets: 10000,
      promoPackages: heroPackages,
      promoBannerText: "Quase esgotado! Garanta suas cotas da BMW R 1250 GS!",
      drawDate: new Date("2026-10-30T19:00:00Z"),
      status: "COMPLETED",
      coverImageUrl: "/images/premios/moto-bmw.jpg",
      galleryImages: JSON.stringify(["/images/premios/moto-bmw.jpg"]),
    },
  });

  const corvette = await prisma.campaign.create({
    data: {
      id: "chevrolet-corvette-stingray",
      title: "Chevrolet Corvette Stingray Coupe V8",
      subtitle: "Concluído",
      description:
        "Superesportivo americano V8 de 495 cavalos, vermelho tocha com interior em couro esportivo.",
      prizeValue: 850000.0,
      ticketPrice: 0.08,
      totalTickets: 10000,
      promoPackages: heroPackages,
      promoBannerText: null,
      drawDate: new Date("2026-03-15T19:00:00Z"),
      status: "COMPLETED",
      coverImageUrl: "/images/premios/corvette.jpg",
      galleryImages: JSON.stringify(["/images/premios/corvette.jpg"]),
    },
  });

  const iphones = await prisma.campaign.create({
    data: {
      id: "lote-5x-iphone-16-pro-max",
      title: "Lote de 5x iPhone 16 Pro Max 512GB",
      subtitle: "Concluído",
      description:
        "5 aparelhos Apple iPhone 16 Pro Max 512GB lacrados em titânio natural com nota fiscal e garantia oficial Apple.",
      prizeValue: 60000.0,
      ticketPrice: 0.03,
      totalTickets: 10000,
      promoPackages: heroPackages,
      promoBannerText: null,
      drawDate: new Date("2026-03-10T19:00:00Z"),
      status: "COMPLETED",
      coverImageUrl: "/images/premios/iphones.jpg",
      galleryImages: JSON.stringify(["/images/premios/iphones.jpg"]),
    },
  });

  // 4. Registrar Ganhadores Oficiais (3 contemplados com foto local e LGPD)
  await prisma.winner.createMany({
    data: [
      {
        campaignId: porsche.id,
        userId: admin.id,
        winningTicketNumber: "3090",
        winnerPhotoUrl: null,
        awardedAt: new Date("2026-11-17T00:00:00Z"),
      },
      {
        campaignId: corvette.id,
        userId: marcos.id,
        winningTicketNumber: "8912",
        winnerPhotoUrl: "/images/premios/winner-marcos.jpg",
        awardedAt: new Date("2026-03-15T20:00:00Z"),
      },
      {
        campaignId: iphones.id,
        userId: juliana.id,
        winningTicketNumber: "0627",
        winnerPhotoUrl: null,
        awardedAt: new Date("2026-03-10T20:00:00Z"),
      },
    ],
  });

  // 5. Criar Pedidos Pagos para gerar o Ranking / Podium na campanha principal (Hilux Agro)
  await prisma.order.create({
    data: {
      userId: ricardo.id,
      campaignId: hiluxAgro.id,
      quantity: 2500,
      totalAmount: 150.0,
      paymentStatus: "PAID",
      pixQrCode: "data:image/png;base64,mock",
      pixCopyPaste: "00020101021226580014br.gov.bcb.pix...",
      externalPaymentId: "PIX-RICARDO-001",
      paidAt: new Date("2026-11-10T10:00:00Z"),
      expiresAt: new Date("2026-11-10T10:15:00Z"),
    },
  });

  await prisma.order.create({
    data: {
      userId: amanda.id,
      campaignId: hiluxAgro.id,
      quantity: 1450,
      totalAmount: 87.0,
      paymentStatus: "PAID",
      pixQrCode: "data:image/png;base64,mock",
      pixCopyPaste: "00020101021226580014br.gov.bcb.pix...",
      externalPaymentId: "PIX-AMANDA-001",
      paidAt: new Date("2026-11-11T11:30:00Z"),
      expiresAt: new Date("2026-11-11T11:45:00Z"),
    },
  });

  await prisma.order.create({
    data: {
      userId: felipe.id,
      campaignId: hiluxAgro.id,
      quantity: 980,
      totalAmount: 58.8,
      paymentStatus: "PAID",
      pixQrCode: "data:image/png;base64,mock",
      pixCopyPaste: "00020101021226580014br.gov.bcb.pix...",
      externalPaymentId: "PIX-FELIPE-001",
      paidAt: new Date("2026-11-11T15:00:00Z"),
      expiresAt: new Date("2026-11-11T15:15:00Z"),
    },
  });

  const orderLucas1 = await prisma.order.create({
    data: {
      userId: lucas.id,
      campaignId: hiluxAgro.id,
      quantity: 100,
      totalAmount: 6.0,
      paymentStatus: "PAID",
      pixQrCode: "data:image/png;base64,mock",
      pixCopyPaste: "00020101021226580014br.gov.bcb.pix...",
      externalPaymentId: "PIX-LUCAS-001",
      paidAt: new Date("2026-11-12T09:00:00Z"),
      expiresAt: new Date("2026-11-12T09:15:00Z"),
    },
  });

  // Gerar bilhetes de 4 dígitos (0000 a 9999) para o Lucas
  for (let i = 1; i <= 10; i++) {
    await prisma.ticket.create({
      data: {
        campaignId: hiluxAgro.id,
        orderId: orderLucas1.id,
        userId: lucas.id,
        ticketNumber: (3060 + i).toString().padStart(4, "0"),
        isInstantPrize: i === 5,
        instantPrizeValue: i === 5 ? 500.0 : null,
      },
    });
  }

  // Pedido pendente de teste na Ducati para testar o modal Pix em Minhas Compras
  await prisma.order.create({
    data: {
      userId: lucas.id,
      campaignId: ducati.id,
      quantity: 50,
      totalAmount: 2.5,
      paymentStatus: "PENDING",
      pixQrCode: "data:image/png;base64,mock",
      pixCopyPaste: "00020101021226580014br.gov.bcb.pix...",
      externalPaymentId: "PIX-LUCAS-PENDING",
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
    },
  });

  // Pedido pago na Ford F4000 concluída e Pix 50k ativa
  await prisma.order.create({
    data: {
      userId: ricardo.id,
      campaignId: fordF4000.id,
      quantity: 500,
      totalAmount: 30.0,
      paymentStatus: "PAID",
      pixQrCode: "data:image/png;base64,mock",
      pixCopyPaste: "00020101021226580014br.gov.bcb.pix...",
      externalPaymentId: "PIX-RICARDO-F4000",
      paidAt: new Date("2026-11-08T10:00:00Z"),
      expiresAt: new Date("2026-11-08T10:15:00Z"),
    },
  });

  await prisma.order.create({
    data: {
      userId: amanda.id,
      campaignId: pixCamp.id,
      quantity: 200,
      totalAmount: 4.0,
      paymentStatus: "PAID",
      pixQrCode: "data:image/png;base64,mock",
      pixCopyPaste: "00020101021226580014br.gov.bcb.pix...",
      externalPaymentId: "PIX-AMANDA-50K",
      paidAt: new Date("2026-11-14T10:00:00Z"),
      expiresAt: new Date("2026-11-14T10:15:00Z"),
    },
  });

  // 6. Configurações Oficiais do Pix Recebedor
  const defaultSettings = [
    { key: "pix_receiver_type", value: "LINK" },
    { key: "pix_receiver_key", value: "+5575991638134" },
    { key: "pix_merchant_name", value: "BOLINHA DA SORTE OFICIAL" },
    { key: "pix_merchant_city", value: "SAO PAULO" },
  ];

  for (const s of defaultSettings) {
    await prisma.systemSetting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: { key: s.key, value: s.value },
    });
  }

  console.log("Banco de dados populado com sucesso!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

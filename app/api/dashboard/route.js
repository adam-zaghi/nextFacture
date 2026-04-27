import { prisma } from "@/lib/prisma";

export async function GET() {
  const factures = await prisma.facture.findMany();

  // 📊 KPIs
  const totalFactures = factures.length;

  const totalEncaisse = factures
    .filter((f) => f.statut === "PAYEE")
    .reduce((sum, f) => sum + f.totalTTC, 0);

  const enAttente = factures.filter(
    (f) => f.statut === "EN_ATTENTE"
  ).length;

  const rejetees = factures.filter(
    (f) => f.statut === "REJETEE"
  ).length;

  const moyenne =
    totalFactures > 0
      ? factures.reduce((sum, f) => sum + f.totalTTC, 0) /
        totalFactures
      : 0;

  // 📈 Graph mensuel
  const monthly = {};

  factures.forEach((f) => {
    const date = new Date(f.dateCreation);
    const key = `${date.getFullYear()}-${date.getMonth() + 1}`;

    if (!monthly[key]) monthly[key] = 0;

    monthly[key] += f.totalTTC;
  });

  const monthlyData = Object.keys(monthly).map((key) => ({
    month: key,
    total: monthly[key],
  }));

  return Response.json({
    totalFactures,
    totalEncaisse,
    enAttente,
    rejetees,
    moyenne,
    monthlyData,
  });
}
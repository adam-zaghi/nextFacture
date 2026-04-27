import { prisma } from "@/lib/prisma";

// GET all factures
export async function GET() {
  const factures = await prisma.facture.findMany({
    include: {
      client: true,
      items: {
        include: {
          article: true,
        },
      },
    },
    orderBy: { id: "desc" },
  });

  return Response.json(factures);
}
export async function POST(req) {
  const data = await req.json();

  /*
    data = {
      numero,
      clientId,
      items: [
        { articleId, quantite }
      ],
      statut,
      typeVirement,
      dateDepot
    }
  */

  // 1. récupérer articles complets
  const articles = await prisma.article.findMany({
    where: {
      id: { in: data.items.map(i => i.articleId) },
    },
  });

  // 2. construire items + calculs
  let totalHT = 0;

  const items = data.items.map(item => {
    const article = articles.find(a => a.id === item.articleId);

    const prix = article.prix;
    const quantite = item.quantite;

    totalHT += prix * quantite;

    return {
      articleId: article.id,
      quantite,
      prix,
    };
  });

  const tva = totalHT * 0.2;
  const totalTTC = totalHT + tva;

  // 3. create facture
  const facture = await prisma.facture.create({
    data: {
      numero: data.numero,
      clientId: parseInt(data.clientId),
      statut: data.statut || "EN_ATTENTE",
      typeVirement: data.typeVirement,

      totalHT,
      tva,
      totalTTC,

      dateDepot: data.dateDepot ? new Date(data.dateDepot) : null,

      items: {
        create: items,
      },
    },
    include: {
      client: true,
      items: true,
    },
  });

  return Response.json(facture);
}
import { prisma } from "@/lib/prisma";

// GET all articles
export async function GET() {
  const articles = await prisma.article.findMany({
    include: {
      categorie: true,
    },
    orderBy: { id: "desc" },
  });

  return Response.json(articles);
}

// POST article
export async function POST(req) {
  const data = await req.json();

  const article = await prisma.article.create({
    data: {
      nom: data.nom,
      prix: parseFloat(data.prix),
      categorieId: parseInt(data.categorieId),
    },
  });

  return Response.json(article);
}
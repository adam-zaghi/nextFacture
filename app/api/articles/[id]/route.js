import { prisma } from "@/lib/prisma";

// GET ONE ARTICLE
export async function GET(_, { params }) {
  const { id } = await params;

  const article = await prisma.article.findUnique({
    where: { id: parseInt(id) },
    include: {
      categorie: true,
    },
  });

  return Response.json(article);
}

// UPDATE ARTICLE
export async function PUT(req, { params }) {
  const { id } = await params;
  const data = await req.json();

  const updated = await prisma.article.update({
    where: { id: parseInt(id) },
    data: {
      nom: data.nom,
      prix: parseFloat(data.prix),
      categorieId: parseInt(data.categorieId),
    },
  });

  return Response.json(updated);
}

// DELETE ARTICLE
export async function DELETE(_, { params }) {
  const { id } = await params;

  await prisma.article.delete({
    where: { id: parseInt(id) },
  });

  return Response.json({ message: "Article supprimé" });
}
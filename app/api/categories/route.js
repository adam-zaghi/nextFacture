import { prisma } from "@/lib/prisma";

// GET all categories
export async function GET() {
  const categories = await prisma.categorie.findMany({
    orderBy: { id: "desc" },
  });

  return Response.json(categories);
}

// POST create category
export async function POST(req) {
  const data = await req.json();

  const category = await prisma.categorie.create({
    data: {
      nom: data.nom,
    },
  });

  return Response.json(category);
}

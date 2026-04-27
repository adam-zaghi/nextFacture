import { prisma } from "@/lib/prisma";


export async function GET(_, { params }) {
  const categorie = await prisma.categorie.findUnique({
    where: { id: parseInt(params.id) },
    
  });

  return Response.json(categorie);
}


export async function PUT(req, { params }) {
  const data = await req.json();
  const updated = await prisma.categorie.update({
    where: { id: parseInt(params.id) },
    data: {
      nom: data.nom,
    },
  });

  return Response.json(updated);
}


export async function DELETE(_, context) {
  const id = parseInt((await context.params).id);

  await prisma.categorie.delete({
    where: { id },
  });

  return Response.json({ message: "Deleted" });
}
import { prisma } from "@/lib/prisma";

// GET ONE CLIENT
export async function GET(_, { params }) {
  const { id } = await params;

  const client = await prisma.client.findUnique({
    where: { id: parseInt(id) },
  });

  return Response.json(client);
}

// UPDATE CLIENT
export async function PUT(req, { params }) {
  const { id } = await params;
  const data = await req.json();

  const updated = await prisma.client.update({
    where: { id: parseInt(id) },
    data: {
      nom: data.nom,
      email: data.email,
      telephone: data.telephone,
    },
  });

  return Response.json(updated);
}

// DELETE CLIENT
export async function DELETE(_, { params }) {
  const { id } = await params;

  await prisma.client.delete({
    where: { id: parseInt(id) },
  });

  return Response.json({ message: "Deleted" });
}
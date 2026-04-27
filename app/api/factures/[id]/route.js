import { prisma } from "@/lib/prisma";

// GET ONE FACTURE
export async function GET(_, { params }) {
  const { id } = await params;

  const facture = await prisma.facture.findUnique({
    where: { id: parseInt(id) },
    include: {
      client: true,
      items: {
        include: {
          article: true,
        },
      },
    },
  });

  return Response.json(facture);
}
export async function PUT(req, { params }) {
  const { id } = await params;
  const data = await req.json();

  const updateData = {};

  if (data.statut !== undefined) {
    updateData.statut = data.statut;
  }

  if (data.typeVirement !== undefined) {
    updateData.typeVirement = data.typeVirement;
  }

  if (data.dateDepot !== undefined) {
    updateData.dateDepot = data.dateDepot
      ? new Date(data.dateDepot)
      : null;
  }

  if (data.dateEncaissement !== undefined) {
    updateData.dateEncaissement = data.dateEncaissement
      ? new Date(data.dateEncaissement)
      : null;
  }

  if (data.validatedByAdmin !== undefined) {
    updateData.validatedByAdmin = data.validatedByAdmin;
  }

  const updated = await prisma.facture.update({
    where: { id: parseInt(id) },
    data: updateData,
  });

  return Response.json(updated);
}
export async function DELETE(_, { params }) {
  const { id } = await params;

  // supprimer items d'abord (important)
  await prisma.factureItem.deleteMany({
    where: { factureId: parseInt(id) },
  });

  await prisma.facture.delete({
    where: { id: parseInt(id) },
  });

  return Response.json({ message: "Facture supprimée" });
}

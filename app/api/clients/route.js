// src/app/api/clients/route.js
import { prisma } from "@/lib/prisma";

export async function GET() {
  const clients = await prisma.client.findMany({
    orderBy: { id: "desc" },
  });

  return Response.json(clients);
}

export async function POST(req) {
  const data = await req.json();

  const client = await prisma.client.create({
    data: {
      nom: data.nom,
      email: data.email,
      telephone: data.telephone,
    },
  });

  return Response.json(client);
}
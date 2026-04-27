import { prisma } from "@/lib/prisma";

import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// CREATE USER (ADMIN ONLY)
export async function POST(req) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    return new Response("Unauthorized", { status: 403 });
  }

  const data = await req.json();

 

  const user = await prisma.user.create({
    data: {
      email: data.email,
      password: data.password,
      role: data.role || "AGENT",
    },
  });

  return Response.json(user);
}
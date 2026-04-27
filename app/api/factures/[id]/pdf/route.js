import { prisma } from "@/lib/prisma";
import { PDFDocument, StandardFonts } from "pdf-lib";

export async function GET(_, { params }) {
  const { id } = await params;

  // 🔎 récupérer facture complète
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

  if (!facture) {
    return new Response("Not found", { status: 404 });
  }

  // 📄 créer PDF
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([600, 800]);

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  let y = 750;

  // 🧾 Titre
  page.drawText(`FACTURE`, { x: 250, y, size: 20, font });
  y -= 40;

  // Infos facture
  page.drawText(`Numero: ${facture.numero}`, { x: 50, y, font });
  y -= 20;

  page.drawText(`Client: ${facture.client.nom}`, { x: 50, y, font });
  y -= 20;

  page.drawText(`Date: ${new Date().toLocaleDateString()}`, {
    x: 50,
    y,
    font,
  });

  y -= 40;

  // 📦 Articles
  page.drawText("Articles:", { x: 50, y, font });
  y -= 20;

  facture.items.forEach((item) => {
    page.drawText(
      `${item.article.nom} - ${item.quantite} x ${item.prix} DH`,
      { x: 50, y, font }
    );
    y -= 20;
  });

  y -= 20;

  // 💰 Totaux
  page.drawText(`Total HT: ${facture.totalHT} DH`, {
    x: 50,
    y,
    font,
  });
  y -= 20;

  page.drawText(`TVA (20%): ${facture.tva} DH`, {
    x: 50,
    y,
    font,
  });
  y -= 20;

  page.drawText(`Total TTC: ${facture.totalTTC} DH`, {
    x: 50,
    y,
    font,
  });

  // 📥 export
  const pdfBytes = await pdfDoc.save();

  return new Response(pdfBytes, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=facture-${facture.numero}.pdf`,
    },
  });
}
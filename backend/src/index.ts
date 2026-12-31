import "dotenv/config";
import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import nodemailer from "nodemailer";
import { z } from "zod";

const app = express();
const prisma = new PrismaClient();
const port = Number(process.env.PORT || 4000);

app.use(cors({ origin: process.env.FRONTEND_ORIGIN?.split(",") || true }));
app.use(express.json({ limit: "20kb" }));

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().min(2).max(200),
  message: z.string().trim().min(5).max(5000),
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.post("/api/contact", async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ ok: false, error: "Invalid data", details: parsed.error.flatten() });
  const data = parsed.data;
  try {
    const saved = await prisma.contactMessage.create({ data });
    let emailSent = false;
    if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
      });
      await transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: process.env.CONTACT_TO_EMAIL || "ziaeldeep84@gmail.com",
        replyTo: data.email,
        subject: `[Portfolio Contact] ${data.subject}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
      });
      emailSent = true;
      await prisma.contactMessage.update({ where: { id: saved.id }, data: { emailSent: true } });
    }
    return res.status(201).json({ ok: true, id: saved.id, emailSent });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, error: "Server error. Check DATABASE_URL and Gmail app password." });
  }
});

if (process.env.VERCEL !== "1") {
  app.listen(port, () => console.log(`Contact backend running on http://localhost:${port}`));
}

export default app;

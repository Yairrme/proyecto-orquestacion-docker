import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// 📂 Configurar __dirname para usar rutas absolutas (import.meta.url no lo da directamente)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware para leer JSON
app.use(express.json());

// 📡 Conexión a MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch((err) => console.error("❌ Error de conexión:", err.message));

// 🗒️ Modelo de ejemplo
const NotaSchema = new mongoose.Schema(
  { titulo: String, contenido: String },
  { timestamps: true }
);
const Nota = mongoose.model("Nota", NotaSchema);

// 🌍 Servir el frontend desde "public"
app.use(express.static(path.join(__dirname, "../public")));

// 🚀 Rutas API
app.get("/api/notas", async (req, res) => {
  const notas = await Nota.find().sort({ createdAt: -1 });
  res.json(notas);
});

app.post("/api/notas", async (req, res) => {
  try {
    const nota = await Nota.create(req.body);
    res.status(201).json(nota);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 🟢 Ruta raíz → muestra index.html automáticamente
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// 🌐 Iniciar servidor
app.listen(PORT, () =>
  console.log(`🌐 Servidor corriendo en http://localhost:${PORT}`)
);

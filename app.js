// app.js
// Punto de entrada: registra rutas y arranca servidor

import express from "express";
import cors from "cors";

// import rutas
import activosRouter from "./src/routes/activos.routes.js";
import totalesRouter from "./src/routes/totales.routes.js";
import entregasRouter from "./src/routes/entregas.routes.js";
import convertirRouter from "./src/routes/convertir.routes.js";
import inventarioRouter from "./src/routes/inventario.routes.js";

const app = express();
const PORT = 9876;

app.use(cors());           // permitir peticiones desde el navegador
app.use(express.json());   // parsear cuerpos JSON

// montar rutas bajo /api
app.use("/api", activosRouter);
app.use("/api", totalesRouter);
app.use("/api", entregasRouter);
app.use("/api", convertirRouter);
app.use("/api", inventarioRouter);

// middleware 404
app.use((req, res) => {
  res.status(404).json({ mensaje: "Ruta no encontrada" });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutando en http://localhost:${PORT}/api`);
});

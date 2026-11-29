import express from "express";
import cors from "cors";
import Envio from "./models/Envio.js";
import { inicializarEnvios } from "../scripts/envioSeeder.js";
import { Op } from "sequelize";

const app = express();
app.use(cors());
const port = 3000;

await Envio.sync(); // crea la tabla si no existe
await inicializarEnvios(); // inicializa la tabla con valores

app.get("/", (req, res) => {
  res.send("<h1>hola</h1>");
});

app.get("/api/envios", async (req, res, next) => {
  try {
    const { estado, direccion } = req.query;
    const where = {};

    if (typeof estado === "string") where.estado = estado;
    if (typeof direccion === "string") where.direccion = direccion;

    const envios = await Envio.findAll({ 
        where , order: [['fecha', 'DESC'], ['id', 'ASC']]        
     });
    res.json(envios);
  } catch (error) {
    console.error(error);
    next(error);
  }
});

app.listen(port, () => {
  console.log("Escuchando en puerto: " + port);
});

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
      where,
      order: [
        ["fecha", "DESC"],
        ["id", "ASC"],
      ],
    });
    res.status(200).json(envios);
  } catch (error) {
    console.error(error);
    next(error);
  }
});

app.put("/api/envios/:id", async (req, res, next) => {
  try {
    const envio = await Envio.findByPk(req.params.id);
    if (!envio)
      return res.status(404).json({
        mensaje: "No existe el envío con dicho id",
      });
    if (envio.estado === "cancelado") {
      return res.status(404).json({
        message: "El envio ya se encuentra cancelado",
      });
    }
    envio.estado = "cancelado";
    await envio.save();
    res.status(200).json(envio);
  } catch (error) {
    console.error(error);
    next(error);
  }
});

app.listen(port, () => {
  console.log("Escuchando en puerto: " + port);
});

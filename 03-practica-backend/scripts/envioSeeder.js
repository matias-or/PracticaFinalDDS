import Envio from "../src/models/Envio.js";

export async function inicializarEnvios() {
  const cantidadFilas = await Envio.count();
  if (cantidadFilas > 0) {
    console.log("Ya existen envios, no se inicializa");
    return;
  }

  await Envio.bulkCreate([
    {
      fecha: "7-11",
      dni: "1",
      direccion: "Cordoba",
      estado: "pendiente",
      importe: "2500",
    },
    {
      fecha: "18-12",
      dni: "2",
      direccion: "Buenos Aires",
      estado: "empaquetado",
      importe: "2700",
    },
    {
      fecha: "20-11",
      dni: "3",
      direccion: "Cordoba",
      estado: "empaquetado",
      importe: "4000",
    },
  ]);

  console.log("Perfiles inicializados");
}

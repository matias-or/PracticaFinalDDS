import sequelize from "./db.js";
import Usuario from "./modelos/Usuario.js";

async function main() {
    try {
    await sequelize.authenticate();
    console.log("Conexión establecida con la base de datos");
    } catch (error) {
        console.error("No se pudo conectar a la base de datos:", error);
    }
}

main();

await Usuario.sync(); // crear la tabla si no existe

const nuevoUsuario = await Usuario.create({
    nombre: "Juan",
    apellido: "Pérez",
    usuario: "juanperez",
});

console.log("Nuevo usuario creado:", nuevoUsuario.toJSON());
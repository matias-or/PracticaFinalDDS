/* aca se suele colocar la configuración
de sequelize y la inicialización de conexión a la base
de datos, luego reutilizar esto en app.js*/

import { Sequelize } from "sequelize";

const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: "./datos/db.sqlite",
});

export default sequelize;
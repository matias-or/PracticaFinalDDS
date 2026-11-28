// Genero un modelo de base de datos para la tabla usuarios

import { DataTypes, Model } from "sequelize";
import sequelize from "../db.js";

class Usuario extends Model {}

Usuario.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    apellido: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    usuario: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Usuario",
    tableName: "Usuarios",
    timestamps: false,
  },
);

/* ahora el modelo usuario puede importarse desde 
cualquier lugar y así crear por ejemplo un array 
de usuarios */

export default Usuario;

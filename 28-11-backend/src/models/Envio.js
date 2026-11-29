import {DataTypes, Model} from 'sequelize';
import sequelize from '../db.js';

class Envio extends Model {}
    Envio.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        }, 
        fecha: {
            type: DataTypes.STRING,
        },
        dni: {
            type: DataTypes.INTEGER
        },
        direccion: {
            type: DataTypes.STRING,
        },
        estado: {
            type: DataTypes.STRING,
        },
        importe: {
            type: DataTypes.FLOAT,
        }

    },
    {   sequelize,
        modelName: 'Envio',
        tableName: 'Envios',
        timestamp: false 
});

export default Envio;
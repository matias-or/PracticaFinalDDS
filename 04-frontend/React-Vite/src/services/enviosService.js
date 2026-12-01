import axios from "axios";

const API_URL = 'http://localhost:3000/api/envios';

async function getEnvios(filtros) {
    try {
        return await axios.get(API_URL, { params: filtros });
    } catch (error) {
        console.error("Error al obtener envíos:", error);
        throw error;
    }
}

export const enviosService = {
    getEnvios,
};
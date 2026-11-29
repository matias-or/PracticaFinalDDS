import express from 'express';
import cors from 'cors';
import sequelize from './db.js';
import Envio from './models/Envio.js'; 

const app = express();
app.use(cors());
const port = 3000

await Envio.sync(); // crea la tabla si no existe

const nuevo = await Envio.create({
    fecha: '28-11-2025', dni: 205, direccion: 'avenida', estado: 'entregado', importe: '3000' 
})

app.get('/', (req,res)=>{
    res.send('<h1>hola</h1>')
})

app.get('/envios', (req, res)=> {
    try {
        res.json(nuevo);
    } catch {
        throw console.error(error);
        
    }
})

app.listen(port, () => {
    console.log('Escuchando en puerto: ' + port)
});
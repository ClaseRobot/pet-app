// Archivo principal para iniciar el servidor
import connectDB from './config/db';
import express from 'express';
import cors from 'cors'

import petRoutes from './routes/petRoutes'
import userRoutes from './routes/userRoutes'
import chatRoutes from './routes/chatRoutes'
import authRoutes from './routes/authRoutes'

const app = express();
const PORT = process.env.PORT || 3000;

// const petRoutes = require('./routes/petRoutes')
// const userRoutes = require('./routes/userRoutes')
// const chatRoutes = require('./routes/chatRoutes')
// const authRoutes = require('./routes/authRoutes')


// Middleware: permite a Express procesar JSON.
// Esto es crucial para manejar los datos enviados desde el frontend (Angular).
app.use(express.json());
app.use(cors())

connectDB()

// Middleware de Log (Se ejecuta después del body-parser)
app.use((req, res, next) => {
    // Solo loguea si es una solicitud POST, PUT o PATCH que tienen cuerpo
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
        console.log(`\n📦 Solicitud ${req.method} a ${req.originalUrl}`);
        console.log("➡️ Payload Global:", req.body);
    }
    next(); // ¡Importante! Pasa el control a la siguiente función/ruta
});

app.use('/api', petRoutes)
app.use('/user', userRoutes)
app.use('/chatbot', chatRoutes)
app.use('/auth', authRoutes)
app.use('/api', authRoutes)

// Ruta de prueba para verificar que el servidor funciona
app.get('/', (req, res) => {
  console.log('App de mascotas funcionando')
})

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`)
})
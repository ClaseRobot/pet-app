//  Conexión a la base de datos
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import 'dotenv/config'

const connectDB = async () => {
  console.log('Intentando conectar a:', process.env.MONGO_URI);
  try {
    const uri = process.env.MONGO_URI

    if(!uri) {
      throw new Error("La variable MONGO_URI no esta definida en el .env")
    }

    await mongoose.connect(uri)
    console.log('✅ Conexión exitosa a MongoDB Atlas');
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error);
    process.exit(1); // Detener la app si no hay conexion
  }
}

export default connectDB;
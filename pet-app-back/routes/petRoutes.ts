//  # Definición de los endpoints de la API
import  express from 'express'
import { getAllPets } from '../controllers/petController'

const router = express.Router()

// Define GET route for '/pets'
router.get('/pets', getAllPets)

// Exporto el router para que pueda ser usado en server.js
export default router
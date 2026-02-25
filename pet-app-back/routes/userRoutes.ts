//  # Definición de los endpoints de la API
import express from 'express'
import { getUser } from '../controllers/userController'

const router = express.Router()

router.get('/user', getUser)

export default router
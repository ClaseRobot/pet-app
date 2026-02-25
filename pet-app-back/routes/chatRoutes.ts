import express from "express"
import { handleChat } from '../controllers/chatController'

const router = express.Router()

// Endpoint para enviar un mensaje al bot
router.post('/', handleChat)

export default router
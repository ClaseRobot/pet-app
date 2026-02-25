import { Request, Response } from "express";
import { getChatResponse } from '../services/chatService'

export const handleChat = (req: Request, res: Response) => {
  // Obtener el mensaje del usuario del cuerpo de la peticion
  const message = req.body
  console.log('handleChat', message)

  if(!message) {
    return res.status(400).json({ error: 'Falta el campo message de la peticion'})
  }

  const botResponse = getChatResponse(message)

  res.json(botResponse)
}
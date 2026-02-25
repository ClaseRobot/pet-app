import express from "express"
import { login, register } from '../controllers/authController'

const router = express.Router()

router.post('/auth', login)
router.post('/register', register)

export default router
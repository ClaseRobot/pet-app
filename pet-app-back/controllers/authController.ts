import { Request, Response } from "express";
import { hash, genSalt, compare } from 'bcryptjs'
import { jwt } from 'jsonwebtoken'
import User from '../models/User'

// import bcrypt from 'bcryptjs';
// import User from '../models/User'

// claves hardcodeadas
const MOCK_EMAIL = 'test@example.com';
const MOCK_PASSWORD = 'password123';

export const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  try {
    // 1. Verificar si el usuario ya existe
    let user = await User.findOne({email})
    if(user) {
      return res.status(400).json({ message: 'El usuario ya esta registrado' })
    }

    // 2. Crear la instancia del nuevo usuario
    user = new User({ name, email, password })

    // 3. Encriptar la contraseña
    const salt = await genSalt(10)
    user.password = await hash(password, salt)

    // 4. Guardar en MongoDB Atlas
    await user.save()

    // 5. Responder con los datos del usuario (sin la contraseña)
    res.status(201).json({
      message: 'Usuario creado con esito',
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })
  } catch (error) {
    console.error('Ocurrio un error en la creacion del usuario: ', error);
    res.status(500).json({ message: 'Error al registrar el usuario' })
  }
}


export const login = async (req: Request, res: Response) => {
  console.log('login back', req.body)
  const { email, password } = req.body;

  try {
    if(!email || !password) {
      return res.status(400).json({ message: "Email y password son requeridos" })
    }

    const user = await User.findOne({ email })
    console.log('user', user)

    if(!user) {
      return res.status(401).json({ message: "El usuario no existe" })
    }

    const isMatch = await compare(password, user.password)

    if(!isMatch) {
      return res.status(401).json({ message: "Password incorrecto" })
    }

    const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...";

    const payload = {
      sub: user._id,
      role: user.rol, // admin, writer, common
      email: user.email
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' })

    res.json({ token, user: { name: user.name, role: user.role } })

  } catch (error) {
    return res.status(500).json({ message: "Error en el servidor" })
  }
}
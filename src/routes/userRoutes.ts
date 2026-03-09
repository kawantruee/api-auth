import { Router } from "express"
import { User } from "../models/userModel"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { authMiddleware } from "../middleware/authMiddleware"

const router = Router()

// rota protegida
router.get("/perfil", authMiddleware, async (req, res) => {
  res.json({ message: "Rota protegida acessada" })
})

// me
router.get("/me", authMiddleware, async (req, res) => {
  const user = await User.findById(req.userId).select("-senha")

  if (!user) {
    return res.status(404).json({ error: "Usuario nao encontrado" })
  }

  res.json(user)
})

// cadastro
router.post("/users", async (req, res) => {
  const { nome, email, senha } = req.body

  const existingUser = await User.findOne({ email })

  if (existingUser) {
    return res.status(400).json({ error: "Email já cadastrado" })
  }

  const hashedPassword = await bcrypt.hash(senha, 10)
  const user = await User.create({ nome, email, senha: hashedPassword })

  res.json(user)
})

// login
router.post("/login", async (req, res) => {
  const { email, senha } = req.body

  const user = await User.findOne({ email })

  if (!user || !user.senha) {
    return res.status(404).json({ error: "Usuário não encontrado" })
  }

  const passwordMatch = await bcrypt.compare(senha, user.senha)

  if (!passwordMatch) {
    return res.status(401).json({ error: "Senha inválida" })
  }

  const token = jwt.sign(
    { id: user._id },
    "segredo_super_secreto",
    { expiresIn: "1d" }
  )

  res.json({ message: "Login realizado com sucesso", token })
})

export default router
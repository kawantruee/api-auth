import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

export function authMiddleware(req: Request, res: Response, next: NextFunction) {

  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({ error: "Token não enviado" })
  }

  const token = authHeader.split(" ")[1]

  try {

    const decoded = jwt.verify(token, "segredo_super_secreto") as { id: string }

    req.userId = decoded.id

    next()

  } catch {
    return res.status(401).json({ error: "Token inválido" })
  }

}
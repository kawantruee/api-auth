import express from "express"
import { connectMongo } from "./database/mongo"

const app = express()

app.use(express.json())

connectMongo()

app.get("/", (req, res) => {
  res.send("API funcionando ")
})

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000")
})

import userRoutes from "./routes/userRoutes"

app.use("/api", userRoutes)
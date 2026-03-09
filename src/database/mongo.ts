import mongoose from "mongoose"
import "dotenv/config"

export const connectMongo = async () => {
  try {
    await mongoose.connect("mongodb+srv://kawantruee:lRleo0zfvH3dRGfe@cluster0.c7vtwfs.mongodb.net/")
    console.log("MongoDB conectado")
  } catch (error) {
    console.error("Erro ao conectar no MongoDB")
  }
}
import dotenv from "dotenv";
import httpServer from "./app.js";
import { connectDB } from "./config/mongo.js";

dotenv.config();

const PORT = process.env.PORT || 8080;

const startServer = async () => {
    try {
    await connectDB();

    httpServer.listen(PORT, () => {
    console.log(`🚀 Servidor iniciado en http://localhost:${PORT}`);
    });
    } catch (error) {
    console.error("No se pudo iniciar el servidor");
    console.error(error);
    }
};

startServer();
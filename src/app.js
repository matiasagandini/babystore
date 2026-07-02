import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { engine } from "express-handlebars";

import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";
import viewsRouter from "./routes/views.router.js";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

app.set("io", io);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("src/public"));

app.engine("handlebars", engine());

app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.use("/", viewsRouter);
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

io.on("connection", (socket) => {
    console.log("🟢 Cliente conectado");

    socket.on("disconnect", () => {
    console.log("🔴 Cliente desconectado");
    });
});

export default httpServer;
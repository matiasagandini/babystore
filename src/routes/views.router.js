import { Router } from "express";
import ProductManagerMongo from "../dao/managers/ProductManagerMongo.js";
import CartManagerMongo from "../dao/managers/CartManagerMongo.js";

const router = Router();
const productService = new ProductManagerMongo();
const cartService = new CartManagerMongo();

router.get("/", (req, res) => {
    res.redirect("/products");
});

router.get("/products", async (req, res) => {
    try {
        const { limit = 10, page = 1, query, sort } = req.query;

        const result = await productService.getProducts({ limit, page, query, sort });

        res.render("products", {
            products: result.docs,
            page: result.page,
            totalPages: result.totalPages,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
        });
    } catch (error) {
        res.status(500).render("products", { products: [] });
    }
});

router.get("/products/:pid", async (req, res) => {
    try {
        const product = await productService.getProductById(req.params.pid);

        if (!product) {
            return res.status(404).send("Producto no encontrado");
        }

        res.render("product", { product });
    } catch (error) {
        res.status(500).send("Error al cargar el producto");
    }
});

router.get("/carts/:cid", async (req, res) => {
    try {
        const cart = await cartService.getCartById(req.params.cid);

        if (!cart) {
            return res.status(404).send("Carrito no encontrado");
        }

        cart.products = cart.products.map((item) => ({
            ...item,
            subtotal: item.product.price * item.quantity,
        }));

        res.render("cart", { cart });
    } catch (error) {
        res.status(500).send("Error al cargar el carrito");
    }
});

export default router;
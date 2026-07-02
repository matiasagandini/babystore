import CartManagerMongo from "../dao/managers/CartManagerMongo.js";

const cartService = new CartManagerMongo();

export const createCart = async (req, res) => {
    try {
        const cart = await cartService.createCart();

        res.status(201).json({
            status: "success",
            payload: cart,
        });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const getCartById = async (req, res) => {
    try {
        const cart = await cartService.getCartById(req.params.cid);

        if (!cart) {
            return res.status(404).json({
                status: "error",
                message: "Carrito no encontrado",
            });
        }

        res.json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const addProductToCart = async (req, res) => {
    try {
        const { cid, pid } = req.params;

        const cart = await cartService.addProductToCart(cid, pid);

        if (!cart) {
            return res.status(404).json({
                status: "error",
                message: "Carrito no encontrado",
            });
        }

        res.json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const removeProductFromCart = async (req, res) => {
    try {
        const { cid, pid } = req.params;

        const cart = await cartService.removeProductFromCart(cid, pid);

        if (!cart) {
            return res.status(404).json({
                status: "error",
                message: "Carrito no encontrado",
            });
        }

        res.json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const updateCart = async (req, res) => {
    try {
        const { cid } = req.params;
        const { products } = req.body;

        if (!Array.isArray(products)) {
            return res.status(400).json({
                status: "error",
                message: "El body debe incluir un array 'products'",
            });
        }

        const cart = await cartService.updateCart(cid, products);

        if (!cart) {
            return res.status(404).json({
                status: "error",
                message: "Carrito no encontrado",
            });
        }

        res.json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const updateProductQuantity = async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const { quantity } = req.body;

        if (typeof quantity !== "number" || quantity < 1) {
            return res.status(400).json({
                status: "error",
                message: "'quantity' debe ser un número mayor o igual a 1",
            });
        }

        const cart = await cartService.updateProductQuantity(cid, pid, quantity);

        if (!cart) {
            return res.status(404).json({
                status: "error",
                message: "Carrito o producto no encontrado",
            });
        }

        res.json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const clearCart = async (req, res) => {
    try {
        const { cid } = req.params;

        const cart = await cartService.clearCart(cid);

        if (!cart) {
            return res.status(404).json({
                status: "error",
                message: "Carrito no encontrado",
            });
        }

        res.json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};
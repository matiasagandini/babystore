import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "carts.json");

class CartManager {
    async #readFile() {
        try {
            const data = await fs.readFile(filePath, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    async #writeFile(carts) {
        await fs.writeFile(filePath, JSON.stringify(carts, null, 2));
    }

    async createCart() {
        const carts = await this.#readFile();

        const newCart = {
            id: Date.now().toString(),
            products: [],
        };

        carts.push(newCart);
        await this.#writeFile(carts);

        return newCart;
    }

    async getCartById(id) {
        const carts = await this.#readFile();
        return carts.find((c) => c.id === id) || null;
    }

    async addProductToCart(cid, pid) {
        const carts = await this.#readFile();
        const cart = carts.find((c) => c.id === cid);

        if (!cart) return null;

        const existingProduct = cart.products.find((p) => p.product === pid);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.products.push({ product: pid, quantity: 1 });
        }

        await this.#writeFile(carts);

        return cart;
    }

    async removeProductFromCart(cid, pid) {
        const carts = await this.#readFile();
        const cart = carts.find((c) => c.id === cid);

        if (!cart) return null;

        cart.products = cart.products.filter((p) => p.product !== pid);

        await this.#writeFile(carts);

        return cart;
    }
}

export default CartManager;
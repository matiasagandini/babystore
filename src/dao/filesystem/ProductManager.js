import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "products.json");

class ProductManager {
    async #readFile() {
        try {
            const data = await fs.readFile(filePath, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    async #writeFile(products) {
        await fs.writeFile(filePath, JSON.stringify(products, null, 2));
    }

    async getProducts() {
        return await this.#readFile();
    }

    async getProductById(id) {
        const products = await this.#readFile();
        return products.find((p) => p.id === id) || null;
    }

    async createProduct(product) {
        const products = await this.#readFile();

        const newProduct = {
            id: Date.now().toString(),
            ...product,
            status: product.status ?? true,
            thumbnails: product.thumbnails ?? [],
        };

        products.push(newProduct);
        await this.#writeFile(products);

        return newProduct;
    }

    async updateProduct(id, updates) {
        const products = await this.#readFile();
        const index = products.findIndex((p) => p.id === id);

        if (index === -1) return null;

        products[index] = { ...products[index], ...updates, id };
        await this.#writeFile(products);

        return products[index];
    }

    async deleteProduct(id) {
        const products = await this.#readFile();
        const index = products.findIndex((p) => p.id === id);

        if (index === -1) return null;

        const [deleted] = products.splice(index, 1);
        await this.#writeFile(products);

        return deleted;
    }
}

export default ProductManager;
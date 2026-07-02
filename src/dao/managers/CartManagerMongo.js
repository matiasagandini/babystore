import Cart from "../../models/Cart.js";

class CartManagerMongo {
    async createCart() {
        return await Cart.create({ products: [] });
    }

    async getCartById(id) {
        return await Cart.findById(id).populate("products.product").lean();
    }

    async addProductToCart(cid, pid) {
        const cart = await Cart.findById(cid);

        if (!cart) return null;

        const existingProduct = cart.products.find(
            (item) => item.product.toString() === pid
        );

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.products.push({ product: pid, quantity: 1 });
        }

        await cart.save();

        return cart;
    }

    async removeProductFromCart(cid, pid) {
        const cart = await Cart.findById(cid);

        if (!cart) return null;

        cart.products = cart.products.filter(
            (item) => item.product.toString() !== pid
        );

        await cart.save();

        return cart;
    }

    async updateCart(cid, products) {
        const cart = await Cart.findById(cid);

        if (!cart) return null;

        cart.products = products;

        await cart.save();

        return cart;
    }

    async updateProductQuantity(cid, pid, quantity) {
        const cart = await Cart.findById(cid);

        if (!cart) return null;

        const existingProduct = cart.products.find(
            (item) => item.product.toString() === pid
        );

        if (!existingProduct) return null;

        existingProduct.quantity = quantity;

        await cart.save();

        return cart;
    }

    async clearCart(cid) {
        const cart = await Cart.findById(cid);

        if (!cart) return null;

        cart.products = [];

        await cart.save();

        return cart;
    }
}

export default CartManagerMongo;
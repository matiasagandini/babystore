import Product from "../../models/Product.js";

class ProductManagerMongo {
    async getProducts({ limit = 10, page = 1, query, sort }) {
        const filter = {};

        if (query) {
            if (query === "true" || query === "false") {
                filter.status = query === "true";
            } else {
                filter.category = query;
            }
        }

        const options = {
            page,
            limit,
            lean: true,
        };

        if (sort) {
            options.sort = {
                price: sort === "asc" ? 1 : -1,
            };
        }

        return await Product.paginate(filter, options);
    }

    async getProductById(id) {
        return await Product.findById(id).lean();
    }

    async createProduct(product) {
        return await Product.create(product);
    }

    async updateProduct(id, product) {
        return await Product.findByIdAndUpdate(id, product, {
            new: true,
            runValidators: true,
        });
    }

    async deleteProduct(id) {
        return await Product.findByIdAndDelete(id);
    }
}

export default ProductManagerMongo;
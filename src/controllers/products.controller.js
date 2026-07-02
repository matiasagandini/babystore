import ProductManagerMongo from "../dao/managers/ProductManagerMongo.js";

const productService = new ProductManagerMongo();

export const getProducts = async (req, res) => {
    try {
        const { limit = 10, page = 1, query, sort } = req.query;

        const result = await productService.getProducts({
            limit,
            page,
            query,
            sort,
        });

        res.json({
            status: "success",
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: result.hasPrevPage
                ? `/api/products?page=${result.prevPage}`
                : null,
            nextLink: result.hasNextPage
                ? `/api/products?page=${result.nextPage}`
                : null,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getProductById = async (req, res) => {
    try {
        const product = await productService.getProductById(req.params.pid);

        if (!product) {
            return res.status(404).json({
                error: "Producto no encontrado",
            });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createProduct = async (req, res) => {

    try {

        const {
            title,
            description,
            code,
            price,
            stock,
            category
        } = req.body;

        if (
            !title ||
            !description ||
            !code ||
            price === undefined ||
            stock === undefined ||
            !category
        ) {
            return res.status(400).json({
                status: "error",
                message: "Faltan campos obligatorios"
            });
        }

        const product = await productService.createProduct(req.body);

        req.app.get("io").emit("updateProducts");

        res.status(201).json({
            status: "success",
            payload: product
        });

    } catch (error) {

        res.status(500).json({
            status: "error",
            message: error.message
        });

    }

};

export const updateProduct = async (req, res) => {
    try {
        const { pid } = req.params;

        if (req.body._id) {
            delete req.body._id;
        }

        const product = await productService.updateProduct(pid, req.body);

        req.app.get("io").emit("updateProducts");

        if (!product) {
            return res.status(404).json({
                status: "error",
                message: "Producto no encontrado"
            });
        }

        res.json({
            status: "success",
            payload: product
        });

    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
};

export const deleteProduct = async (req, res) => {
    try {

        const deleted = await productService.deleteProduct(req.params.pid);

        req.app.get("io").emit("updateProducts");

        if (!deleted) {
            return res.status(404).json({
                status: "error",
                message: "Producto no encontrado"
            });
        }

        res.json({
            status: "success",
            message: "Producto eliminado correctamente"
        });

    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
};
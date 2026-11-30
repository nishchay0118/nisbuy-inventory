const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Temporary in-memory product data
let products = [
    {
        id: 1,
        name: "Laptop",
        price: 55000,
        stock: 10
    },
    {
        id: 2,
        name: "Mobile",
        price: 25000,
        stock: 20
    },
    {
        id: 3,
        name: "Headphones",
        price: 2000,
        stock: 50
    }
];

// Health check endpoint
app.get("/", (req, res) => {
    res.json({
        message: "Nisbuy Inventory Service is running",
        status: "healthy"
    });
});

// Get all products
app.get("/products", (req, res) => {
    res.json(products);
});

// Get product by ID
app.get("/products/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});

// Add a new product
app.post("/products", (req, res) => {
    const { name, price, stock } = req.body;

    if (!name || price == null || stock == null) {
        return res.status(400).json({
            message: "Name, price and stock are required"
        });
    }

    const newProduct = {
        id: products.length > 0
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,
        name,
        price,
        stock
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    });
});

// Update an entire product
app.put("/products/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, stock } = req.body;

    if (!name || price == null || stock == null) {
        return res.status(400).json({
            message: "Name, price and stock are required"
        });
    }

    product.name = name;
    product.price = price;
    product.stock = stock;

    res.json({
        message: "Product updated successfully",
        product
    });
});

// Update only product stock
app.patch("/products/:id/stock", (req, res) => {
    const id = parseInt(req.params.id);
    const { stock } = req.body;

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    if (stock == null || !Number.isInteger(stock) || stock < 0) {
        return res.status(400).json({
            message: "Stock must be a non-negative integer"
        });
    }

    product.stock = stock;

    res.json({
        message: "Stock updated successfully",
        product
    });
});

// Delete a product
app.delete("/products/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const productExists = products.some(p => p.id === id);

    if (!productExists) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products = products.filter(p => p.id !== id);

    res.json({
        message: "Product deleted successfully"
    });
});

// Start the server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Inventory service running on port ${PORT}`);
});

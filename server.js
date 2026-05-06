const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Import Product Model
const Product = require("./models/Product");

// 🔹 MongoDB Connection
mongoose.connect("mongodb+srv://admin:admin123@cluster0.bjhskmr.mongodb.net/coldstorage?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// 🔹 Test Route
// 🔹 Default Route (Open Dashboard)
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/login.html");
});

// 🔹 Add Product API
app.post("/add-product", async (req, res) => {

    try {

        const { name, temperature, humidity, days } = req.body;

        // 🔹 Calculate risk on server
        let risk = "Low";

        if (temperature > 8 || humidity > 75 || days > 5) {
            risk = "High";
        }
        else if (temperature > 5 || humidity > 65 || days > 3) {
            risk = "Medium";
        }

        console.log("Calculated Risk on Server:", risk);

        const newProduct = new Product({
            name,
            temperature,
            humidity,
            days,
            risk
        });

        await newProduct.save();

        res.json({ message: "Product Added Successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }

});

// Get All Products API
app.get("/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE PRODUCT
app.delete("/delete-product/:id", async (req, res) => {
    try {
        const productId = req.params.id;

        await Product.findByIdAndDelete(productId);

        res.json({ message: "Product deleted successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 🔹 Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
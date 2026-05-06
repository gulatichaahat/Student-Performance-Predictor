const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: String,
    temperature: Number,
    humidity: Number,
    days: Number,
    risk: String
});

module.exports = mongoose.model("Product", productSchema);
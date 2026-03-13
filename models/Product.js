const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
    name: String,
    price: Number,

    manufacturer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Manufacturer"
    },

    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Seller"
    },

    status: {
        type: String,
        enum: ["instock", "outofstock", "faulty"],
        default: "instock"
    },

    lastUpdatedBy: {
        type: String
    },

    updatedById: mongoose.Schema.Types.ObjectId

}, { timestamps: true });

module.exports = mongoose.model("Product", ProductSchema);
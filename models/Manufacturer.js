const mongoose = require("mongoose");

const ManufacturerSchema = new mongoose.Schema({
    name: String,
    email: String
});

module.exports = mongoose.model("Manufacturer", ManufacturerSchema);
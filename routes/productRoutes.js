const express = require("express");
const router = express.Router();

const productController = require("../controllers/productController");

router.post("/add", productController.addProduct);

router.patch("/status/:id", productController.updateProductStatus);

router.get("/faulty", productController.getFaultyProducts);

module.exports = router;

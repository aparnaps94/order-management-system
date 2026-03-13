const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");
router.post("/createOrder", orderController.createOrder)

router.get("/", orderController.getOrders);

router.get("/most-ordered", orderController.mostOrderedProducts);

router.get("/monthly-report", orderController.monthlyReport);

module.exports = router;
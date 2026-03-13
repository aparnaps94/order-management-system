const express = require("express");
const router = express.Router();

const sellerController = require("../controllers/sellerController");

router.post("/createSeller", sellerController.createSeller);
module.exports = router;
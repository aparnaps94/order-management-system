const express = require("express");
const router = express.Router();

const manufacturerController = require("../controllers/manufacturerController");

router.post("/add", manufacturerController.createManufacturer);
module.exports = router;
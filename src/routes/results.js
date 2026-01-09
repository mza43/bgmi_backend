const express = require("express");
const router = express.Router();
const resultsController = require("../controllers/resultsController");

router.post("/generate/:formId", resultsController.generate);
router.get("/:id", resultsController.getById);
router.get("/form/:formId", resultsController.listByForm);

module.exports = router;

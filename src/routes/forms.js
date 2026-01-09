const express = require("express");
const router = express.Router();
const formsController = require("../controllers/formsController");
const validate = require("../middleware/validate");
const { formSchema } = require("../schemas/formSchema");

// prevent duplicate route handler; keep only validated handler
// POST /api/forms
// body validated by `formSchema`
router.post("/", validate(formSchema), formsController.create);
router.get("/:id", formsController.getById);
router.get("/user/:userId", formsController.listByUser);

module.exports = router;

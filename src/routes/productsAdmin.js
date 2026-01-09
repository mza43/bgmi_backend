const express = require("express");
const router = express.Router();
const productsAdmin = require("../controllers/productsAdminController");
const { authMiddleware, role } = require("../middleware/auth");

router.post("/", authMiddleware, role(["admin"]), productsAdmin.create);
router.get("/:id", productsAdmin.getById);
router.put("/:id", authMiddleware, role(["admin"]), productsAdmin.update);
router.delete("/:id", authMiddleware, role(["admin"]), productsAdmin.remove);

module.exports = router;

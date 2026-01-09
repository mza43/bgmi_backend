const express = require("express");
const router = express.Router();
const usersController = require("../controllers/usersController");
const { authMiddleware, role } = require("../middleware/auth");

router.get("/me", authMiddleware, usersController.getMe);
router.get("/:id", authMiddleware, usersController.getById);
router.put("/:id", authMiddleware, usersController.update);

// admin only
router.get("/", authMiddleware, role(["admin"]), usersController.list);
router.delete("/:id", authMiddleware, role(["admin"]), usersController.remove);

module.exports = router;

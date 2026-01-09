const express = require("express");
const router = require("express").Router();
const checkoutController = require("../controllers/checkoutController");
const validate = require("../middleware/validate");
const { createOrderSchema } = require("../schemas/checkoutSchema");

router.post(
  "/create-order",
  validate(createOrderSchema),
  checkoutController.createOrder
);
router.post("/mock-pay/:orderId", checkoutController.mockPay);
router.get("/order/:id", checkoutController.getOrder);

module.exports = router;

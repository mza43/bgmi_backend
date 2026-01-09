const express = require("express");
const authRoutes = require("./auth");
const productsRoutes = require("./products");
const formsRoutes = require("./forms");
const resultsRoutes = require("./results");
const checkoutRoutes = require("./checkout");
const usersRoutes = require("./users");

module.exports = (paymentLimiter) => {
  const router = express.Router();

  router.get("/health", (req, res) => res.json({ ok: true }));

  router.use("/auth", authRoutes);
  router.use("/products", productsRoutes);
  router.use("/products-admin", require("./productsAdmin"));
  router.use("/forms", formsRoutes);
  router.use("/results", resultsRoutes);
  router.use("/checkout", paymentLimiter, checkoutRoutes);
  router.use("/users", usersRoutes);

  return router;
};

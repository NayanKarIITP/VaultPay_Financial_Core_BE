const express = require("express");
const cors = require("cors");

const authRoutes =
  require("./routes/authRoutes");

const invoiceRoutes =
  require("./routes/invoiceRoutes");

const paymentRoutes =
  require("./routes/paymentRoutes");

const webhookRoutes =
  require("./routes/webhookRoutes");

const app = express();

app.use(cors());

app.use(
  "/api/webhooks",
  webhookRoutes
);


app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/payments", paymentRoutes);

module.exports = app;
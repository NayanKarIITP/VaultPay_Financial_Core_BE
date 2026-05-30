// const express = require("express");

// const protect =
//   require("../middleware/authMiddleware");

// const {
//   createInvoice,
//   getInvoices,
//   getInvoiceById,
//   deleteInvoice,
// } = require(
//   "../controllers/invoiceController"
// );

// const router = express.Router();

// router.post(
//   "/",
//   protect,
//   createInvoice
// );

// router.get(
//   "/",
//   protect,
//   getInvoices
// );

// router.get(
//   "/:id",
//   protect,
//   getInvoiceById
// );

// router.delete(
//   "/:id",
//   protect,
//   deleteInvoice
// );

// module.exports = router;



const express = require("express");

const protect =
  require("../middleware/authMiddleware");

const {
  createInvoice,
  getInvoices,
  getInvoiceById,
  deleteInvoice,
  downloadReceipt,
} = require(
  "../controllers/invoiceController"
);

const router = express.Router();

router.post(
  "/",
  protect,
  createInvoice
);

router.get(
  "/",
  protect,
  getInvoices
);

router.get(
  "/:id",
  protect,
  getInvoiceById
);

router.get(
  "/:id/pdf",
  protect,
  downloadReceipt
);

router.delete(
  "/:id",
  protect,
  deleteInvoice
);

module.exports = router;
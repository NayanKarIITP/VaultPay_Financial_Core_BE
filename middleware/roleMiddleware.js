const Invoice = require("../models/Invoice");

exports.getInvoice = async (req, res) => {

  const invoice = await Invoice.findById(req.params.id);

  if (!invoice) {
    return res.status(404).json({
      message: "Invoice not found"
    });
  }

  if (
    req.user.role !== "admin" &&
    invoice.client.toString() !== req.user.id
  ) {
    return res.status(403).json({
      message: "Forbidden"
    });
  }

  res.json(invoice);
};
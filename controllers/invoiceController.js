

const fs = require("fs");
const path = require("path");

const Invoice = require("../models/Invoice");
const User = require("../models/User");


exports.createInvoice = async (req, res) => {
  try {
    const {
      clientId,
      amount,
      description,
    } = req.body;

    if (req.user.role !== "admin") {
      return res.status(403).json({
        message:
          "Only admin can create invoices",
      });
    }

    const client =
      await User.findById(clientId);

    if (!client) {
      return res.status(404).json({
        message: "Client not found",
      });
    }

    const invoice =
      await Invoice.create({
        client: clientId,
        amount,
        description,
      });

    res.status(201).json({
      success: true,
      invoice,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


exports.getInvoices = async (
  req,
  res
) => {
  try {
    let invoices;

    if (req.user.role === "admin") {
      invoices =
        await Invoice.find()
          .populate(
            "client",
            "name email"
          );
    } else {
      invoices =
        await Invoice.find({
          client: req.user.id,
        });
    }

    res.status(200).json({
      success: true,
      count: invoices.length,
      invoices,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


exports.getInvoiceById = async (
  req,
  res
) => {
  try {
    const invoice =
      await Invoice.findById(
        req.params.id
      ).populate(
        "client",
        "name email"
      );

    if (!invoice) {
      return res.status(404).json({
        message:
          "Invoice not found",
      });
    }

    if (
      req.user.role !== "admin" &&
      invoice.client._id.toString() !==
        req.user.id
    ) {
      return res.status(403).json({
        message: "Forbidden",
      });
    }

    res.status(200).json({
      success: true,
      invoice,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


exports.deleteInvoice = async (
  req,
  res
) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message:
          "Only admin allowed",
      });
    }

    const invoice =
      await Invoice.findById(
        req.params.id
      );

    if (!invoice) {
      return res.status(404).json({
        message:
          "Invoice not found",
      });
    }

    await invoice.deleteOne();

    res.status(200).json({
      success: true,
      message:
        "Invoice deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


exports.downloadReceipt =
  async (req, res) => {
    try {
      const invoice =
        await Invoice.findById(
          req.params.id
        );

      if (!invoice) {
        return res.status(404).json({
          message:
            "Invoice not found",
        });
      }

 
      if (
        req.user.role !== "admin" &&
        invoice.client.toString() !==
          req.user.id
      ) {
        return res.status(403).json({
          message:
            "Forbidden",
        });
      }

      const pdfPath =
        path.join(
          __dirname,
          "../uploads",
          `receipt-${invoice._id}.pdf`
        );

      if (
        !fs.existsSync(
          pdfPath
        )
      ) {
        return res.status(404).json({
          message:
            "Receipt PDF not found",
        });
      }

      res.download(pdfPath);
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };
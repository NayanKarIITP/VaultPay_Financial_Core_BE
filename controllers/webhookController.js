
const stripe = require("../config/stripe");
const Invoice = require("../models/Invoice");

const {
  generateReceipt,
} = require("../services/pdfService");

const {
  sendReceiptEmail,
} = require("../services/emailService");

const path = require("path");
const fs = require("fs");

exports.handleStripeWebhook =
  async (req, res) => {

    console.log(
      "\n=========================="
    );
    console.log(
      "WEBHOOK RECEIVED"
    );
    console.log(
      "==========================\n"
    );

    const signature =
      req.headers["stripe-signature"];

    let event;

    try {

      event =
        stripe.webhooks.constructEvent(
          req.body,
          signature,
          process.env
            .STRIPE_WEBHOOK_SECRET
        );

      console.log(
        "EVENT TYPE:",
        event.type
      );

    } catch (err) {

      console.log(
        "WEBHOOK VERIFICATION FAILED"
      );

      console.log(
        err.message
      );

      return res
        .status(400)
        .send(
          `Webhook Error: ${err.message}`
        );
    }

    if (
      event.type ===
      "checkout.session.completed"
    ) {
      try {

        console.log(
          "PAYMENT COMPLETED"
        );

        const session =
          event.data.object;

        console.log(
          "SESSION ID:",
          session.id
        );

        console.log(
          "INVOICE ID:",
          session.metadata
            ?.invoiceId
        );

        const invoiceId =
          session.metadata.invoiceId;

        const invoice =
          await Invoice.findById(
            invoiceId
          ).populate(
            "client",
            "name email"
          );

        if (!invoice) {

          console.log(
            "INVOICE NOT FOUND"
          );

          return res
            .status(404)
            .json({
              message:
                "Invoice not found",
            });
        }

        console.log(
          "INVOICE FOUND:",
          invoice._id
        );

        if (
          invoice.status ===
          "Paid"
        ) {

          console.log(
            "ALREADY PAID"
          );

          return res
            .status(200)
            .json({
              received: true,
            });
        }

        invoice.status =
          "Paid";

        invoice.paidAt =
          new Date();

        await invoice.save();

        console.log(
          "INVOICE UPDATED TO PAID"
        );

        const uploadsDir =
          path.join(
            __dirname,
            "../uploads"
          );

        if (
          !fs.existsSync(
            uploadsDir
          )
        ) {
          fs.mkdirSync(
            uploadsDir,
            {
              recursive: true,
            }
          );
        }

        const pdfPath =
          path.join(
            uploadsDir,
            `receipt-${invoice._id}.pdf`
          );

        console.log(
          "GENERATING PDF..."
        );

        await generateReceipt(
          invoice,
          pdfPath
        );

        console.log(
          "PDF GENERATED:"
        );

        console.log(
          pdfPath
        );

        console.log(
          "SENDING EMAIL..."
        );

        await sendReceiptEmail(
          invoice.client.email,
          pdfPath,
          invoice
        );

        console.log(
          "EMAIL SENT"
        );

      } catch (error) {

        console.log(
          "WEBHOOK PROCESSING ERROR"
        );

        console.log(error);

      }
    }

    return res.status(200).json({
      received: true,
    });
  };


const stripe = require("../config/stripe");
const Invoice = require("../models/Invoice");

exports.createCheckoutSession = async (
  req,
  res
) => {
  try {

    console.log("CREATE CHECKOUT SESSION");

    console.log(
      "Invoice ID:",
      req.params.invoiceId
    );

    console.log(
      "User:",
      req.user.id
    );

    console.log(
      "Role:",
      req.user.role
    );

    const invoice =
      await Invoice.findById(
        req.params.invoiceId
      );

    console.log(
      "Invoice Found:",
      !!invoice
    );

    if (!invoice) {
      return res.status(404).json({
        message: "Invoice not found",
      });
    }

    console.log(
      "Invoice Amount:",
      invoice.amount
    );

    console.log(
      "Invoice Status:",
      invoice.status
    );

    console.log(
      "Invoice Client:",
      invoice.client.toString()
    );

    if (
      req.user.role !== "admin" &&
      invoice.client.toString() !==
        req.user.id
    ) {

      console.log(
        "AUTHORIZATION FAILED"
      );

      return res.status(403).json({
        message: "Forbidden",
      });
    }

    if (invoice.status === "Paid") {

      console.log(
        "INVOICE ALREADY PAID"
      );

      return res.status(400).json({
        message:
          "Invoice already paid",
      });
    }

    console.log(
      "Stripe Key Loaded:",
      !!process.env
        .STRIPE_SECRET_KEY
    );

    console.log(
      "Creating Checkout Session..."
    );

    const session =
      await stripe.checkout.sessions.create({
        payment_method_types: ["card"],

        mode: "payment",

        line_items: [
          {
            price_data: {
              currency: "usd",

              product_data: {
                name:
                  invoice.description,
              },

              unit_amount:
                invoice.amount * 100,
            },

            quantity: 1,
          },
        ],

        metadata: {
          invoiceId:
            invoice._id.toString(),
        },

        success_url:
          "http://localhost:5173/payment-success",

        cancel_url:
          "http://localhost:5173/payment-cancel",
      });

    console.log(
      "CHECKOUT SESSION CREATED"
    );

    console.log(
      "Session ID:",
      session.id
    );

    console.log(
      "Session URL:",
      session.url
    );

    console.log(
      "Metadata:",
      session.metadata
    );

    invoice.stripeSessionId =
      session.id;

    await invoice.save();

    console.log(
      "Session ID Saved To Invoice"
    );

    res.status(200).json({
      success: true,
      sessionId: session.id,
      checkoutUrl: session.url,
    });

  } catch (error) {

    console.log(
      "\nPAYMENT CONTROLLER ERROR"
    );

    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};
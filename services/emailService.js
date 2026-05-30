const nodemailer =
  require("nodemailer");

const transporter =
  nodemailer.createTransport({
    service: "gmail",

    auth: {
      user:
        process.env.EMAIL,
      pass:
        process.env
          .EMAIL_PASSWORD,
    },
  });

exports.sendReceiptEmail =
  async (
    clientEmail,
    pdfPath,
    invoice
  ) => {
    await transporter.sendMail({
      from:
        process.env.EMAIL,

      to: clientEmail,

      subject:
        "Payment Receipt",

      html: `
        <h2>Payment Successful</h2>

        <p>Your invoice has been paid successfully.</p>

        <p><b>Invoice:</b> ${invoice._id}</p>

        <p><b>Amount:</b> $${invoice.amount}</p>

        <p>Please find the receipt attached.</p>
      `,

      attachments: [
        {
          filename:
            "receipt.pdf",

          path: pdfPath,
        },
      ],
    });
  };
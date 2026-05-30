const PDFDocument =
  require("pdfkit");

const fs = require("fs");

exports.generateReceipt = (
  invoice,
  filePath
) => {
  return new Promise(
    (resolve, reject) => {
      const doc =
        new PDFDocument({
          margin: 50,
        });

      const stream =
        fs.createWriteStream(
          filePath
        );

      doc.pipe(stream);

      /*
        COMPANY HEADER
      */

      doc
        .fontSize(22)
        .text(
          "Nexus Corporate Services",
          {
            align: "center",
          }
        );

      doc.moveDown();

      doc
        .fontSize(18)
        .text(
          "PAYMENT RECEIPT",
          {
            align: "center",
          }
        );

      doc.moveDown(2);

      doc
        .fontSize(12)
        .text(
          `Invoice ID: ${invoice._id}`
        );

      doc.text(
        `Description: ${invoice.description}`
      );

      doc.text(
        `Amount Paid: $${invoice.amount}`
      );

      doc.text(
        `Status: ${invoice.status}`
      );

      doc.text(
        `Payment Date: ${invoice.paidAt}`
      );

      doc.moveDown(2);

      /*
        PAID STAMP
      */

      doc
        .fontSize(30)
        .text("PAID", {
          align: "center",
        });

      doc.end();

      stream.on(
        "finish",
        resolve
      );

      stream.on(
        "error",
        reject
      );
    }
  );
};
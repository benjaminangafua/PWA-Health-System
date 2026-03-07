const PDFDocument = require("pdfkit");
const fs = require("fs");
const QRCode = require("qrcode");

function generatePDF(patient, visit, filePath) {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(20).text("Medical Report", { align: "center" });
  doc.moveDown();
  doc.text(`Patient: ${patient.full_name}`);
  doc.text(`Diagnosis: ${visit.diagnosis}`);
  doc.text(`Prescription: ${visit.prescription}`);
  doc.text(`Date: ${visit.visit_date}`);

  doc.end();
}

QRCode.toDataURL("http://192.168.0.1/record/12", function (err, url) {
  console.log(url);
});

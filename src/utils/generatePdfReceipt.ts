import { jsPDF } from 'jspdf';
import { TripRecord } from '../data/tripsData';
import { CONTACT_INFO } from '../data/taxiData';

export const generatePdfReceipt = (trip: TripRecord) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;

  // Background tint
  doc.setFillColor(248, 247, 244);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Top header banner background
  doc.setFillColor(18, 18, 18);
  doc.rect(margin, 16, pageWidth - margin * 2, 32, 'F');

  // Brand Name
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('LUDHIANA TO DELHI TAXI SERVICES', margin + 8, 27);

  // Subtitle
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(217, 56, 41); // #D93829
  doc.text('INTERCITY HIGHWAY CHAUFFEUR MOBILITY · NH 44 SPECIALIST', margin + 8, 33);

  doc.setTextColor(200, 200, 200);
  doc.setFontSize(7.5);
  doc.text(
    `Haibowal, Ludhiana, Punjab · Tel: ${CONTACT_INFO.primaryPhone} · infohkcabs@gmail.com`,
    margin + 8,
    40
  );

  // Receipt / Tax Invoice Badge
  doc.setFillColor(217, 56, 41);
  doc.roundedRect(pageWidth - margin - 52, 23, 44, 18, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('TRAVEL INVOICE', pageWidth - margin - 30, 31, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.text('GST TAX RECEIPT', pageWidth - margin - 30, 37, { align: 'center' });

  // Invoice & Trip Meta Box
  let currentY = 56;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(220, 218, 212);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, currentY, pageWidth - margin * 2, 24, 2, 2, 'FD');

  doc.setTextColor(110, 114, 122);
  doc.setFontSize(8);
  doc.text('INVOICE NO.', margin + 8, currentY + 7);
  doc.text('BOOKING ID', margin + 55, currentY + 7);
  doc.text('DATE OF JOURNEY', margin + 105, currentY + 7);
  doc.text('PAYMENT STATUS', margin + 145, currentY + 7);

  doc.setTextColor(18, 18, 18);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text(trip.invoiceNumber, margin + 8, currentY + 16);
  doc.text(`#${trip.id}`, margin + 55, currentY + 16);
  doc.text(`${trip.date} (${trip.time})`, margin + 105, currentY + 16);

  doc.setTextColor(21, 128, 61); // Green
  doc.text('PAID IN FULL', margin + 145, currentY + 16);

  // Passenger & Route Details
  currentY = 86;
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin, currentY, pageWidth - margin * 2, 48, 2, 2, 'FD');

  // Passenger Column
  doc.setTextColor(217, 56, 41);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('PASSENGER DETAILS', margin + 8, currentY + 8);

  doc.setTextColor(110, 114, 122);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('Passenger Name:', margin + 8, currentY + 16);
  doc.text('Contact Phone:', margin + 8, currentY + 23);
  doc.text('Travelers Count:', margin + 8, currentY + 30);
  doc.text('Service Type:', margin + 8, currentY + 37);

  doc.setTextColor(18, 18, 18);
  doc.setFont('helvetica', 'bold');
  doc.text(trip.customerName, margin + 42, currentY + 16);
  doc.text(trip.customerPhone, margin + 42, currentY + 23);
  doc.text(trip.passengers, margin + 42, currentY + 30);
  doc.text(trip.tripType, margin + 42, currentY + 37);

  // Route & Vehicle Column
  const midX = margin + 90;
  doc.setTextColor(217, 56, 41);
  doc.setFont('helvetica', 'bold');
  doc.text('JOURNEY & FLEET DISPATCH', midX, currentY + 8);

  doc.setTextColor(110, 114, 122);
  doc.setFont('helvetica', 'normal');
  doc.text('Pickup Origin:', midX, currentY + 16);
  doc.text('Destination:', midX, currentY + 23);
  doc.text('Vehicle Assigned:', midX, currentY + 30);
  doc.text('Chauffeur Name:', midX, currentY + 37);
  doc.text('Commercial Plate:', midX, currentY + 44);

  doc.setTextColor(18, 18, 18);
  doc.setFont('helvetica', 'bold');
  doc.text(trip.from, midX + 32, currentY + 16);
  doc.text(trip.to, midX + 32, currentY + 23);
  doc.text(trip.vehicleModel, midX + 32, currentY + 30);
  doc.text(`${trip.driverName} (${trip.driverPhone})`, midX + 32, currentY + 37);
  doc.setTextColor(217, 56, 41);
  doc.text(trip.vehicleNumber, midX + 32, currentY + 44);

  // Itemized Fare Table Header
  currentY = 142;
  doc.setFillColor(18, 18, 18);
  doc.rect(margin, currentY, pageWidth - margin * 2, 9, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('DESCRIPTION / HIGHWAY TARIFF ITEM', margin + 6, currentY + 6);
  doc.text('UNITS', margin + 110, currentY + 6);
  doc.text('AMOUNT (INR)', pageWidth - margin - 6, currentY + 6, { align: 'right' });

  // Table Rows
  const tableRows = [
    {
      desc: `Intercity Chauffeur Fare (${trip.from} to ${trip.to})`,
      sub: 'Dedicated sanitized AC commercial vehicle with highway driver allowance',
      units: '~315 km',
      amount: `INR ${trip.fareAmount.toLocaleString('en-IN')}.00`,
    },
    {
      desc: 'National Highway Tolls & FASTag Electronic Clearances',
      sub: 'Automated toll plazas across Punjab, Haryana (Karnal, Murthal), Delhi border',
      units: 'Included',
      amount: `INR ${trip.tollCharges.toLocaleString('en-IN')}.00`,
    },
    {
      desc: 'Interstate Commercial Tourist Permit & GST (5%)',
      sub: 'State transport compliance and passenger road tax',
      units: 'Government Levy',
      amount: `INR ${trip.taxes.toLocaleString('en-IN')}.00`,
    },
  ];

  currentY += 9;
  tableRows.forEach((row, i) => {
    doc.setFillColor(i % 2 === 0 ? 255 : 250, i % 2 === 0 ? 255 : 249, i % 2 === 0 ? 255 : 246);
    doc.rect(margin, currentY, pageWidth - margin * 2, 14, 'F');
    doc.setDrawColor(230, 228, 222);
    doc.line(margin, currentY + 14, pageWidth - margin, currentY + 14);

    doc.setTextColor(18, 18, 18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(row.desc, margin + 6, currentY + 5.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(110, 114, 122);
    doc.text(row.sub, margin + 6, currentY + 10.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(18, 18, 18);
    doc.text(row.units, margin + 110, currentY + 7.5);

    doc.setFont('helvetica', 'bold');
    doc.text(row.amount, pageWidth - margin - 6, currentY + 7.5, { align: 'right' });

    currentY += 14;
  });

  // Total Summary Box
  currentY += 4;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(18, 18, 18);
  doc.setLineWidth(0.6);
  doc.roundedRect(pageWidth - margin - 85, currentY, 85, 22, 2, 2, 'FD');

  doc.setTextColor(110, 114, 122);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('TOTAL FARE PAID:', pageWidth - margin - 80, currentY + 9);

  doc.setTextColor(217, 56, 41);
  doc.setFontSize(14);
  doc.text(`INR ${trip.totalPaid.toLocaleString('en-IN')}.00`, pageWidth - margin - 6, currentY + 10, {
    align: 'right',
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(110, 114, 122);
  doc.text(`Settlement: ${trip.paymentMethod}`, pageWidth - margin - 6, currentY + 17, {
    align: 'right',
  });

  // Notes & Footer
  currentY = 224;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(220, 218, 212);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, currentY, pageWidth - margin * 2, 34, 2, 2, 'FD');

  doc.setTextColor(18, 18, 18);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('COMMERCIAL HIGHWAY TAXI OPERATING TERMS:', margin + 6, currentY + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(110, 114, 122);
  doc.text(
    '• Valid for corporate reimbursement and tax claim under Motor Vehicles Act, 1988.\n' +
      '• Yellow-plate commercial transport vehicle with valid fitness, insurance, and all-India tourist permit.\n' +
      '• Luggage was securely carried in boot compartment. No pending charges or toll balances.\n' +
      '• For 24/7 central dispatch queries or airport booking confirmations, contact +91-9150000642.',
    margin + 6,
    currentY + 13
  );

  // Digital Verification Stamp
  doc.setDrawColor(217, 56, 41);
  doc.setLineWidth(0.5);
  doc.roundedRect(pageWidth - margin - 45, currentY + 6, 38, 20, 1.5, 1.5, 'D');
  doc.setTextColor(217, 56, 41);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.text('OFFICIALLY VERIFIED', pageWidth - margin - 26, currentY + 12, { align: 'center' });
  doc.setFontSize(6.5);
  doc.text('Ludhiana Dispatch Desk', pageWidth - margin - 26, currentY + 17, { align: 'center' });
  doc.setFontSize(6);
  doc.setTextColor(110, 114, 122);
  doc.text('Auto-Generated Receipt', pageWidth - margin - 26, currentY + 22, { align: 'center' });

  // Bottom Copyright
  doc.setFontSize(7.5);
  doc.setTextColor(140, 140, 140);
  doc.text(
    `© ${new Date().getFullYear()} Ludhiana to Delhi Taxi Services (ludhianatodelhi.com). Thank you for traveling with us.`,
    pageWidth / 2,
    pageHeight - 12,
    { align: 'center' }
  );

  // Download PDF
  doc.save(`Receipt-${trip.id}.pdf`);
};

const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const outputPath = path.join(__dirname, '../public/Ashutosh_Nimbalkar_Resume.pdf');

const doc = new PDFDocument({
  size: 'A4',
  margin: 28,
  info: {
    Title: 'Ashutosh Nimbalkar - Resume',
    Author: 'Ashutosh Nimbalkar',
    Subject: 'Electronics & Computer Engineering Resume',
    Keywords: 'Embedded Systems, Verilog HDL, RTL Design, Semiconductor Technology, ANSYS HFSS, ESP32, Arduino',
  }
});

const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

const LEFT_MARGIN = 28;
const RIGHT_MARGIN = 567;
const CONTENT_WIDTH = RIGHT_MARGIN - LEFT_MARGIN;
const BLACK = '#000000';

function drawSectionHeading(title) {
  doc.moveDown(0.3);
  const y = doc.y;
  doc.fillColor(BLACK).fontSize(10.5).font('Times-Bold').text(title.toUpperCase(), LEFT_MARGIN, y);
  const lineY = doc.y + 1.5;
  doc.strokeColor(BLACK).lineWidth(1).moveTo(LEFT_MARGIN, lineY).lineTo(RIGHT_MARGIN, lineY).stroke();
  doc.y = lineY + 3.5;
}

// 1. Header
doc.fillColor(BLACK).fontSize(19).font('Times-Bold').text('ASHUTOSH NIMBALKAR', { align: 'center' });
doc.moveDown(0.12);

doc.fillColor(BLACK).fontSize(10.5).font('Times-Roman').text('Electronics & Computer Engineering Student', { align: 'center' });
doc.moveDown(0.15);

// Contact line centered
doc.fontSize(9.5).font('Times-Roman');
const t1 = '+91-9699752302 | ';
const t2 = 'ashutoshnimbalkar9@gmail.com';
const t3 = ' | ';
const t4 = 'LinkedIn';
const t5 = ' | ';
const t6 = 'GitHub';

const fullW = doc.widthOfString(t1 + t2 + t3 + t4 + t5 + t6);
const startX = LEFT_MARGIN + (CONTENT_WIDTH - fullW) / 2;
const contactY = doc.y;

doc.text(t1, startX, contactY, { continued: true })
   .text(t2, { link: 'mailto:ashutoshnimbalkar9@gmail.com', continued: true })
   .text(t3, { link: null, continued: true })
   .text(t4, { link: 'https://www.linkedin.com/in/ashutosh-nimbalkar-52818a363/', continued: true })
   .text(t5, { link: null, continued: true })
   .text(t6, { link: 'https://github.com/ashutosh-nimbalkar', continued: false });

doc.moveDown(0.25);
const headerLineY = doc.y;
doc.strokeColor(BLACK).lineWidth(1).moveTo(LEFT_MARGIN, headerLineY).lineTo(RIGHT_MARGIN, headerLineY).stroke();
doc.y = headerLineY + 3.5;

// 2. Profile Summary
drawSectionHeading('PROFILE SUMMARY');
doc.fillColor(BLACK).fontSize(9.2).font('Times-Roman');
doc.text('Final-Year Electronics & Computer Engineering undergraduate specializing in ', { continued: true, align: 'justify', lineGap: 1.5 })
   .font('Times-Bold').text('Embedded Systems, Verilog HDL, RTL Design, and Semiconductor Technology', { continued: true })
   .font('Times-Roman').text('. Experience developing IoT edge hardware nodes, modeling High-Frequency 3D Electromagnetic (EM) antenna feeds using ', { continued: true })
   .font('Times-Bold').text('ANSYS HFSS', { continued: true })
   .font('Times-Roman').text(', and designing hardware systems with ', { continued: true })
   .font('Times-Bold').text('ESP32/Arduino microcontrollers', { continued: true })
   .font('Times-Roman').text('. IEEE Student Branch Chair with a proven track record in technical leadership, embedded firmware optimization, and published engineering research.', { continued: false });

// 3. Education
drawSectionHeading('EDUCATION');
doc.fillColor(BLACK).fontSize(9.8).font('Times-Bold').text('Bachelor of Technology (B.Tech) in Electronics & Computer Engineering');
doc.fillColor(BLACK).fontSize(9.2).font('Times-Roman').text('CSMSS Chh. Shahu College of Engineering, Chhatrapati Sambhajinagar |2023-27 |GPA-8.2');

// 4. Skills
drawSectionHeading('SKILLS');
const skillsList = [
  { label: 'Hardware', text: 'Analog Circuits, Circuit Design, Microcontroller Interfacing, PCB Layout, ESP32, Arduino.' },
  { label: 'Digital Systems', text: 'Digital Logic Design, RTL Design, Digital Electronics, Verilog HDL, FPGA Fundamentals, Combinational & Sequential Logic.' },
  { label: 'EDA & Simulation Tools', text: 'ANSYS HFSS, KiCad, Altium Designer, LTspice.' },
  { label: 'Programming Languages', text: 'Verilog HDL, Embedded C, C, Python, Java.' },
  { label: 'Communication Protocols', text: 'UART, SPI, I2C.' }
];

skillsList.forEach(item => {
  doc.fillColor(BLACK).fontSize(9.2).font('Times-Roman').text('- ', { continued: true })
     .font('Times-Bold').text(`${item.label}: `, { continued: true })
     .font('Times-Roman').text(item.text, { lineGap: 1 });
});

// 5. Professional Experience
drawSectionHeading('PROFESSIONAL EXPERIENCE');

// eChipHub
doc.fillColor(BLACK).fontSize(9.8).font('Times-Bold').text('Semiconductor & Chip Design Intern | eChipHub');
const exp1Bullets = [
  'Designed and simulated digital logic circuits and RTL modules using Verilog HDL for custom hardware architecture validation.',
  'Worked on semiconductor design concepts, hardware implementation, and industry-oriented chip design workflows.',
  'Strengthened knowledge of VLSI design methodologies and embedded hardware development.'
];
exp1Bullets.forEach(b => {
  doc.fillColor(BLACK).fontSize(9.2).font('Times-Roman').text('- ', { continued: true })
     .text(b, { lineGap: 1 });
});
doc.moveDown(0.2);

// GMRT
doc.fillColor(BLACK).fontSize(9.8).font('Times-Bold').text('Research Intern | GMRT (Giant Metrewave Radio Telescope), NCRA-TIFR');
doc.fillColor(BLACK).fontSize(9.2).font('Times-Roman').text('- ', { continued: true })
   .text('Working on the project “Study of Co-axial Antenna Feed Design for the 550–900 MHz Band using HFSS EM Modelling and Simulation”.', { lineGap: 1 });

doc.fillColor(BLACK).fontSize(9.2).font('Times-Roman').text('- ', { continued: true })
   .text('Conducted 3D Electromagnetic (EM) simulations to optimize ', { continued: true })
   .font('Times-Bold').text('Return Loss (S11 < -10 dB)', { continued: true })
   .font('Times-Roman').text(', ', { continued: true })
   .font('Times-Bold').text('VSWR (< 2: 1)', { continued: true })
   .font('Times-Roman').text(', wideband impedance matching, gain, and far-field radiation patterns.', { lineGap: 1 });

doc.fillColor(BLACK).fontSize(9.2).font('Times-Roman').text('- ', { continued: true })
   .text('Optimizing antenna performance for operation in the 550–900 MHz frequency range.', { lineGap: 1 });

// 6. Projects
drawSectionHeading('PROJECTS');

// EdgeShield
doc.fillColor(BLACK).fontSize(9.8).font('Times-Bold').text('EdgeShield: AI-Based Border Surveillance Node', { continued: true })
   .font('Times-Roman').text('| Feb 2026 – Apr 2026');

const proj1Bullets = [
  'Developed an edge-AI hardware node combining ESP32 microcontrollers, PIR motion sensors, and TinyML classification models for automated intrusion detection.',
  'Optimized embedded firmware states and wireless IoT transmission protocols, reducing node power consumption by 35% and enabling sustained battery operation',
  'Implemented real-time alert mechanisms achieving sub-second latency (<800ms) for remote surveillance monitoring'
];
proj1Bullets.forEach(b => {
  doc.fillColor(BLACK).fontSize(9.2).font('Times-Roman').text('- ', { continued: true })
     .text(b, { lineGap: 1 });
});
doc.moveDown(0.2);

// Co-axial Antenna
doc.fillColor(BLACK).fontSize(9.8).font('Times-Bold').text('Co-axial Antenna Feed Design for the 550–900 MHz Band Using HFSS EM Modelling and Simulation');
const proj2Bullets = [
  'Modeled coaxial feed excitation mechanisms in ANSYS HFSS, refining RF feed dimensions to achieve S11 parameter return loss below -10 dB.',
  'Computed far-field radiation patterns and wideband impedance responses across the 550–900 MHz frequency range to maximize signal sensitivity',
  'Optimized antenna feed geometry to improve impedance matching and overall wideband performance for RF'
];
proj2Bullets.forEach(b => {
  doc.fillColor(BLACK).fontSize(9.2).font('Times-Roman').text('- ', { continued: true })
     .text(b, { lineGap: 1 });
});

// 7. Leadership & Achievements
drawSectionHeading('LEADERSHIP & ACHIEVEMENTS');
const leaderItems = [
  { bold: 'IEEE Student Branch Chairperson (CSMSS CSCOE)', text: 'Led technical events for 100+ engineering students.' },
  { bold: 'IEEEXtreme Maharashtra Section Co-Lead', text: 'Coordinated students and promoted IEEEXtreme competitive programming across Maharashtra.' },
  { bold: 'Research Publication', text: 'Published Smart Irrigation System using AI and IoT at ICIIA-NGT 2025.' },
  { bold: 'Research Paper', text: 'Published A Geofencing-Based Approach for Location Tracking Systems in the IJTE (Dec 2025).' },
  { bold: 'Conference Speaker', text: 'Presented Crop Disease Detection using IoT and Machine Learning at NCMSI(2026).' }
];

leaderItems.forEach(item => {
  doc.fillColor(BLACK).fontSize(9.2).font('Times-Roman').text('- ', { continued: true })
     .font('Times-Bold').text(`${item.bold}: `, { continued: true })
     .font('Times-Roman').text(item.text, { lineGap: 1 });
});

// 8. Certifications
drawSectionHeading('CERTIFICATIONS');
doc.fillColor(BLACK).fontSize(9.2).font('Times-Roman').text('- ', { continued: true })
   .font('Times-Bold').text('IIT Kharagpur', { continued: true })
   .font('Times-Roman').text('- Programming in Java | ', { continued: true })
   .font('Times-Bold').text('IIT Madras', { continued: true })
   .font('Times-Roman').text('- The Joy of Computing using Python | ', { continued: true })
   .font('Times-Bold').text('IIT Kharagpur', { continued: true })
   .font('Times-Roman').text('- Introduction to Internet of Things');

doc.end();

stream.on('finish', () => {
  console.log('Successfully generated complete Resume PDF at:', outputPath);
});


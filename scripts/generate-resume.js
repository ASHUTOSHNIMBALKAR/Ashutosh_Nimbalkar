const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const outputPath = path.join(__dirname, '../public/Ashutosh_Nimbalkar_Resume.pdf');

const doc = new PDFDocument({
  size: 'A4',
  margin: 28, // Tighter margin to fit on single page
  info: {
    Title: 'Ashutosh Nimbalkar - Resume',
    Author: 'Ashutosh Nimbalkar',
    Subject: 'Electronics & Computer Engineering Resume',
    Keywords: 'Embedded Systems, VLSI, Verilog, FPGA, HFSS, Next.js, React, Python',
  }
});

const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

// Color Palette
const PRIMARY = '#0A2540';   // Navy Blue
const SECONDARY = '#2563EB'; // Royal Blue
const TEXT_DARK = '#1E293B'; // Slate Dark
const TEXT_MUTED = '#475569';// Slate Muted
const LINE_COLOR = '#CBD5E1';// Border Gray

// Helper functions for PDF styling
function drawHeader() {
  doc.fillColor(PRIMARY).fontSize(20).font('Helvetica-Bold').text('ASHUTOSH NIMBALKAR', { align: 'center' });
  doc.moveDown(0.15);

  doc.fillColor(SECONDARY).fontSize(10).font('Helvetica-Bold')
     .text('Electronics & Computer Engineering Student | Aspiring R&D Engineer (Embedded & VLSI)', { align: 'center' });
  doc.moveDown(0.2);

  doc.fillColor(TEXT_DARK).fontSize(8.5).font('Helvetica')
     .text('Email: ashutoshnimbalkar9@gmail.com   |   Phone: +91 91568 78951 / +91 96997 52302   |   Location: Pune, MH, India', { align: 'center' });
  doc.moveDown(0.15);

  doc.fillColor(SECONDARY).fontSize(8.5).font('Helvetica')
     .text('LinkedIn: linkedin.com/in/ashutosh-nimbalkar-52818a363   |   GitHub: github.com/ashutosh-nimbalkar', { align: 'center' });
  doc.moveDown(0.3);

  const y = doc.y;
  doc.strokeColor(LINE_COLOR).lineWidth(1).moveTo(28, y).lineTo(567, y).stroke();
  doc.moveDown(0.3);
}

function drawSectionHeading(title) {
  const y = doc.y;
  doc.fillColor(PRIMARY).fontSize(10.5).font('Helvetica-Bold').text(title.toUpperCase(), 28, y);
  const lineY = doc.y + 1.5;
  doc.strokeColor(SECONDARY).lineWidth(1.2).moveTo(28, lineY).lineTo(567, lineY).stroke();
  doc.y = lineY + 4;
}

// 1. Header
drawHeader();

// 2. Summary
drawSectionHeading('Professional Summary');
doc.fillColor(TEXT_DARK).fontSize(8.5).font('Helvetica').text(
  'Innovative Electronics & Computer Engineering (ECE) student dedicated to bridging high-speed digital logic and real-world embedded hardware. Track record in RF antenna simulation at NCRA-GMRT, Verilog/VLSI digital design at eChipHub, and predictive telemetry pipelines at Amdocs. CSMSS IEEE Student Branch Chair and Google Gemini Ambassador.',
  { align: 'justify', lineGap: 1 }
);
doc.moveDown(0.35);

// 3. Technical Skills
drawSectionHeading('Technical Skills');
const skillCategories = [
  { label: 'Programming', val: 'Python (Pandas, NumPy), Verilog HDL, SQL (PostgreSQL), C/C++, VHDL, Embedded C' },
  { label: 'Simulation & CAD', val: 'Ansys HFSS, Xilinx Vivado, ModelSim, KiCad, MATLAB, LTspice' },
  { label: 'Hardware Platforms', val: 'STM32 (ARM Cortex), ESP32, Arduino & AVR, Xilinx Artix-7 FPGA' },
  { label: 'Protocols & RF', val: 'SPI, I2C, UART, Modbus / RS-485, LoRaWAN, Coaxial Feed Networks' },
  { label: 'Core Engineering', val: 'Digital Logic Synthesis, S-Parameter Simulation, EDA, Scikit-Learn ML, Technical Writing' }
];

skillCategories.forEach(sk => {
  doc.fillColor(PRIMARY).fontSize(8.5).font('Helvetica-Bold').text(`${sk.label}: `, { continued: true });
  doc.fillColor(TEXT_DARK).font('Helvetica').text(sk.val, { lineGap: 0.5 });
});
doc.moveDown(0.35);

// 4. Work & Research Experience
drawSectionHeading('Work & Research Experience');

// Exp 1
doc.fillColor(PRIMARY).fontSize(9.5).font('Helvetica-Bold').text('Research Project Trainee', { continued: true });
doc.fillColor(TEXT_MUTED).fontSize(8.5).font('Helvetica-Oblique').text('  |  National Centre for Radio Astrophysics (NCRA-TIFR)', { continued: true });
doc.fillColor(SECONDARY).fontSize(8.5).font('Helvetica-Bold').text(' (Jul 2026 - Present)', { align: 'right' });

doc.fillColor(TEXT_DARK).fontSize(8).font('Helvetica');
doc.text('• Selected for NCRA-GMRT Students Programme 2026. Project: "Co-axial Antenna Feed Design for 550-900 MHz Band using HFSS".');
doc.text('• Designed cavity-backed coaxial feed structures, optimizing S-parameters (S11 < -18 dB), VSWR (< 1.28:1), and gain in Ansys HFSS.');
doc.moveDown(0.25);

// Exp 2
doc.fillColor(PRIMARY).fontSize(9.5).font('Helvetica-Bold').text('Semiconductor & Chip Design Intern', { continued: true });
doc.fillColor(TEXT_MUTED).fontSize(8.5).font('Helvetica-Oblique').text('  |  eChipHub', { continued: true });
doc.fillColor(SECONDARY).fontSize(8.5).font('Helvetica-Bold').text(' (Jun 2026 - Present)', { align: 'right' });

doc.fillColor(TEXT_DARK).fontSize(8).font('Helvetica');
doc.text('• Participating in 8-week semiconductor & VLSI design program. Designing logic gates, state machines (FSM), and FPGA modeling in Verilog.');
doc.moveDown(0.25);

// Exp 3
doc.fillColor(PRIMARY).fontSize(9.5).font('Helvetica-Bold').text('Data Science & Analytics Intern', { continued: true });
doc.fillColor(TEXT_MUTED).fontSize(8.5).font('Helvetica-Oblique').text('  |  Amdocs Technologies', { continued: true });
doc.fillColor(SECONDARY).fontSize(8.5).font('Helvetica-Bold').text(' (Jan 2026 - May 2026)', { align: 'right' });

doc.fillColor(TEXT_DARK).fontSize(8).font('Helvetica');
doc.text('• Preprocessed telemetry logs, conducted EDA in Python/SQL, and built predictive analytics pipelines & PowerBI dashboards.');
doc.moveDown(0.35);

// 5. Featured Projects
drawSectionHeading('Key Engineering Projects');

const projects = [
  {
    title: 'Co-axial Antenna Feed Design for GMRT (NCRA-TIFR)',
    tech: 'Ansys HFSS, Keysight VNA, EM Simulation',
    desc: 'Modeled circular cavity-backed coaxial probe feed for 550-900 MHz radio astronomy band. S11 < -18 dB, VSWR < 1.28:1.'
  },
  {
    title: 'FPGA-Based Digital Design Accelerator',
    tech: 'Verilog HDL, Xilinx Vivado, Artix-7 FPGA',
    desc: 'Synthesized hardware digital controller operating at 120 MHz with positive timing slack via execution pipelining.'
  },
  {
    title: '2-Stage Flip-Flop CDC Synchronizer',
    tech: 'Verilog, Icarus Verilog, GTKWave, CDC Verification',
    desc: 'Synthesizable 2FF synchronizer to eliminate metastability in asynchronous CDC paths. Tested under timing stress.'
  },
  {
    title: 'Predictive Hardware Diagnostics Pipeline',
    tech: 'Python, SQL, Scikit-Learn, PowerBI',
    desc: 'Built ML classification pipeline detecting hardware anomalies with 96.2% accuracy using SMOTE data rebalancing.'
  },
  {
    title: 'Driver Drowsiness Detection System',
    tech: 'React, MediaPipe, Node.js, Express, Howler.js',
    desc: 'Client-side safety monitor calculating Eye Aspect Ratio (EAR) & MAR at 30 FPS for real-time driver fatigue alerts.'
  },
  {
    title: 'AgniX: Agricultural Decision Intelligence Platform',
    tech: 'React, Express, Python, Web Speech API',
    desc: 'Scientific crop recommendation engine combining soil NPK profiles, live APMC market prices, and Marathi/Hindi voice UI.'
  }
];

projects.forEach(p => {
  doc.fillColor(PRIMARY).fontSize(8.5).font('Helvetica-Bold').text(p.title, { continued: true });
  doc.fillColor(SECONDARY).fontSize(8).font('Helvetica-Oblique').text(`  [${p.tech}]`);
  doc.fillColor(TEXT_DARK).fontSize(8).font('Helvetica').text(p.desc, { lineGap: 0.5 });
  doc.moveDown(0.2);
});
doc.moveDown(0.2);

// 6. Publications
drawSectionHeading('Research Publications');
const pubs = [
  '• Smart Irrigation System using AI and IoT — ICIIA-NGT 2025 Conference (DOI: 10.5281/zenodo.iccia-ngt.2025.01)',
  '• A Geofencing-Based Approach for Location Tracking Systems — IJTE Journal 2025 (DOI: 10.5281/zenodo.ijte.2025.12)',
  '• Crop Disease Detection using IoT and Machine Learning — NCMSI 2026 Conference (Forthcoming)'
];
pubs.forEach(pub => {
  doc.fillColor(TEXT_DARK).fontSize(8).font('Helvetica').text(pub, { lineGap: 0.5 });
});
doc.moveDown(0.35);

// 7. Leadership & Activities
drawSectionHeading('Leadership & Ambassadorship');
const leads = [
  { role: 'Chairperson', org: 'IEEE Student Branch (CSMSS CSCOE)', period: 'Dec 2025 - Present', detail: 'Leading student chapter activities, technical seminars, and expanding member engagement.' },
  { role: 'Section Co-Lead', org: 'IEEEXtreme (Maharashtra Section)', period: 'Jun 2026 - Present', detail: 'Student Ambassador promoting international 24-hour coding competition across colleges.' },
  { role: 'Google Gemini Student Ambassador', org: 'Google Gemini Program', period: 'Apr 2026 - Present', detail: 'Hosting workshops on generative AI APIs, prompt engineering, and hardware-software AI integrations.' },
  { role: 'NSS Volunteer', org: 'National Service Scheme', period: '2024 - Present', detail: 'Participating in rural outreach, digital literacy, and community health camps.' }
];

leads.forEach(l => {
  doc.fillColor(PRIMARY).fontSize(8.5).font('Helvetica-Bold').text(`${l.role} `, { continued: true });
  doc.fillColor(TEXT_MUTED).font('Helvetica-Oblique').text(`— ${l.org} `, { continued: true });
  doc.fillColor(SECONDARY).font('Helvetica-Bold').text(`(${l.period}): `, { continued: true });
  doc.fillColor(TEXT_DARK).fontSize(8).font('Helvetica').text(l.detail);
  doc.moveDown(0.15);
});
doc.moveDown(0.25);

// 8. Certifications
drawSectionHeading('Certifications');
const certs = [
  '• RTL to GDS-II Workshop (ProV Logic, 2026)  |  • 5-Day AI Agents Intensive Course (Google/Kaggle, 2025)',
  '• Embedded System Design in C (Maven Silicon, 2025)  |  • Intro to IoT (IIT Kharagpur NPTEL, 2025)',
  '• Programming in Java (IIT Kharagpur NPTEL, 2024)  |  • Joy of Computing Using Python (IIT Madras NPTEL, 2024)'
];
certs.forEach(c => {
  doc.fillColor(TEXT_DARK).fontSize(8).font('Helvetica').text(c, { lineGap: 0.5 });
});

doc.end();

stream.on('finish', () => {
  console.log('Successfully generated complete Resume PDF at:', outputPath);
});

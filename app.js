(() => {
  "use strict";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function cleanDigits(phone) {
    const d = String(phone || "").replace(/\D/g, "");
    if (!d) return "919800000000";
    if (d.length === 10) return "91" + d;
    if (d.startsWith("0") && d.length === 11) return "91" + d.slice(1);
    return d;
  }

  const ICONS = {
    heart: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    microscope: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>`,
    stethoscope: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>`,
    shield: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>`,
    activity: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    bed: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`
  };

  const PRESETS = {
    clinic: {
      defaultName: "Karvir Care Clinic",
      sub: "Multi-Specialty OPD & Diagnostics • Kolhapur",
      defaultArea: "Rajarampuri",
      defaultAddress: "2nd Floor, Sai Trade Chambers, 6th Lane (Near Shriram Vidyalaya), Rajarampuri, Kolhapur 416008",
      defaultDoctor: "Dr. Siddharth Kulkarni",
      defaultQual: "MBBS, MD (Internal Medicine & Diabetology) • Reg. No. Sample",
      heroImg: "./assets/clinic-hero.jpg",
      topStatusEn: "Open Today • Morning OPD 10 AM – 2 PM",
      topStatusMr: "आज सुरू • सकाळी ओपीडी १० ते २",
      heroTitleEn: (area) => `Complete Family Healthcare &amp; Specialist OPD in <span class="accent-text">${escapeHtml(area)}, Kolhapur</span>`,
      heroTitleMr: (area) => `<span class="accent-text">${escapeHtml(area)}, कोल्हापूर</span> मधील विश्वासार्ह फॅमिली व तज्ज्ञ क्लिनिक`,
      heroDescEn: "Clear medical diagnosis, preventive screenings, ECG, and quick WhatsApp appointment scheduling — designed for zero confusion and minimal clinic waiting time.",
      heroDescMr: "तज्ज्ञ डॉक्टरांची तपासणी, ईसीजी, रक्ताच्या तपासण्या आणि व्हॉट्सॲपद्वारे थेट अपॉइंटमेंट — कोणतीही अतिरिक्त फी नाही.",
      floatTitle: "Today's OPD & Consultation Slots",
      floatSub: "Morning 10:00 AM – 2:00 PM • Evening 5:30 PM – 9:00 PM",
      floatPill: "Priority Booking",
      metrics: [
        { val: "12+ Yrs", lbl: "Clinical Excellence" },
        { val: "25,000+", lbl: "Patients Cared For" },
        { val: "4.9 ★", lbl: "Kolhapur Patient Rating" },
        { val: "EN / मराठी", lbl: "Clear Counseling" }
      ],
      servicesEyebrow: "Clinical Specialties",
      servicesTitle: "Treatments &amp; Clinic Facilities Under One Roof",
      servicesSub: "Preventive consultations, chronic condition management, and rapid in-clinic screening without multiple hospital trips.",
      services: [
        { icon: "stethoscope", title: "General Medicine & Fever Care", desc: "Complete assessment for seasonal fever, viral infections, BP, thyroid & gastric issues with written clarity.", tag: "Same-Day Slot" },
        { icon: "activity", title: "Diabetes & Hypertension Clinic", desc: "Structured 3-month HbA1c monitoring, diet guidance tailored to Kolhapur home meals, and foot/eye screening.", tag: "Chronic Care" },
        { icon: "heart", title: "ECG & Preventive Cardiac Check", desc: "In-clinic 12-lead ECG, lipid tracking, and chest pain triage with rapid specialist explanation.", tag: "15-Min Report" },
        { icon: "microscope", title: "In-Clinic Blood Collection Desk", desc: "Morning fasting sample tie-up for CBC, Sugar, Kidney & Thyroid tests with WhatsApp PDF report sharing.", tag: "7 AM Onwards" },
        { icon: "shield", title: "Adult Vaccinations & Nebulization", desc: "Flu shots, respiratory nebulization, BP check, and minor wound dressing in a hygienic treatment room.", tag: "Walk-in Ready" },
        { icon: "bed", title: "Day-Care Observation & IV Hydration", desc: "Comfortable day-care observation beds for acute dehydration, weakness, or short-stay monitoring.", tag: "Monitored Care" }
      ],
      dirEyebrow: "Transparent Care Guide",
      dirTitle: "OPD Consultation &amp; Preventive Packages",
      dirSearchPlaceholder: "Search Consultation, ECG, Diabetes, Health Check...",
      dirItems: [
        { cat: "OPD", title: "First Consultation (Detailed Checkup)", meta: "20-min evaluation + printed digital prescription", price: "₹500" },
        { cat: "OPD", title: "Follow-up Visit (Within 10 Days)", meta: "Report review & dosage adjustment", price: "₹300" },
        { cat: "Diagnostics", title: "12-Lead Digital ECG", meta: "Immediate doctor interpretation in clinic", price: "₹350" },
        { cat: "Diagnostics", title: "Sugar (Fasting + PP) + BP Check", meta: "Quick glucometer + lab confirmation", price: "₹250" },
        { cat: "Packages", title: "Essential Diabetes Review Panel", meta: "HbA1c, Fasting Sugar, Lipid Profile, Creatinine", price: "₹999" },
        { cat: "Packages", title: "Annual Family Wellness Checkup", meta: "CBC, LFT, KFT, Thyroid (TSH), Lipid & Urine", price: "₹1,399" }
      ],
      bannerTitle: "Need a Priority Slot or Home Sample Visit?",
      bannerDesc: "Message the clinic desk directly on WhatsApp — zero extra booking fee or app login needed.",
      bannerBtn: "Message on WhatsApp",
      docBadge: "Medical Director & Senior Physician",
      docBio: "Practicing evidence-based medicine in Kolhapur with calm, unhurried explanations in Marathi and English so every patient understands their reports and medicines clearly.",
      docFacts: [
        ["OPD Hours", "Mon–Sat: 10 AM–2 PM & 5:30–9 PM"],
        ["Consultation Languages", "Marathi, Hindi & English"],
        ["Special Focus", "Diabetes, Thyroid, BP & Fever"],
        ["Appointment Mode", "Direct Walk-in & WhatsApp Slot"]
      ],
      reviews: [
        { text: "Doctor explained my father's sugar report calmly in Marathi and reduced unnecessary tablets. Zero long waiting because we booked on WhatsApp.", author: "Suhas Deshmukh", loc: "Rajarampuri, Kolhapur" },
        { text: "Very clean clinic and courteous staff. Got ECG and blood tests done in the morning and received clear advice the same evening.", author: "Snehalata Kadam", loc: "Shahupuri, Kolhapur" },
        { text: "Website timings and Google Maps pin were accurate even on Saturday evening. Easy parking and gentle treatment.", author: "Pravin Chougule", loc: "Kasaba Bawada, Kolhapur" }
      ],
      timings: [
        ["Monday – Saturday (Morning)", "10:00 AM – 2:00 PM"],
        ["Monday – Saturday (Evening)", "5:30 PM – 9:00 PM"],
        ["Morning Sample Collection", "7:30 AM – 10:30 AM"],
        ["Sunday", "Prior Appointment / Closed"]
      ],
      faqs: [
        ["Do I need a prior appointment for evening OPD?", "Walk-ins are welcome, though booking a preferred WhatsApp slot helps reduce waiting time during peak evening hours (6 PM – 8 PM)."],
        ["Are lab test reports shared on WhatsApp?", "Yes, morning blood reports are delivered directly on WhatsApp as PDFs along with your doctor follow-up note."],
        ["Is lift access available for senior citizens?", "Yes, ground-floor elevator and wheelchair entry are available with easy street parking nearby."]
      ]
    },

    doctor: {
      defaultName: "Dr. Siddharth Kulkarni — Specialist Clinic",
      sub: "Senior Consultant Physician • Kolhapur",
      defaultArea: "New Shahupuri",
      defaultAddress: "1st Floor, Pearl Residency, Near Tourist Hotel, New Shahupuri, Kolhapur 416001",
      defaultDoctor: "Dr. Siddharth Kulkarni",
      defaultQual: "MBBS, MD (Medicine) • Fellowship in Clinical Practice • Reg. Sample",
      heroImg: "./assets/clinic-hero.jpg",
      topStatusEn: "Doctor Available Today • Morning & Evening OPD",
      topStatusMr: "डॉक्टर आज उपलब्ध • सकाळ व संध्याकाळ ओपीडी",
      heroTitleEn: (area) => `Trusted Personal Care by Specialist Doctor in <span class="accent-text">${escapeHtml(area)}, Kolhapur</span>`,
      heroTitleMr: (area) => `<span class="accent-text">${escapeHtml(area)}, कोल्हापूर</span> मध्ये तज्ज्ञ डॉक्टरांचा वैयक्तिक उपचार`,
      heroDescEn: "Dedicated one-on-one consultations, clear treatment plans, transparent fees, and direct appointment scheduling without aggregator middlemen.",
      heroDescMr: "प्रत्येक रुग्णाशी सविस्तर संवाद, स्पष्ट उपचार पद्धती आणि थेट क्लिनिक अपॉइंटमेंट सुविधा.",
      floatTitle: "Next Available Consultation",
      floatSub: "Mon–Sat • Morning 10:30 AM–1:30 PM • Evening 5:30 PM–8:30 PM",
      floatPill: "Direct Doctor Desk",
      metrics: [
        { val: "14+ Yrs", lbl: "Specialist Experience" },
        { val: "4.9 ★", lbl: "Verified Patient Rating" },
        { val: "15–20m", lbl: "Unhurried Consultation" },
        { val: "100%", lbl: "Transparent Treatment Plan" }
      ],
      servicesEyebrow: "Areas of Expertise",
      servicesTitle: "Focused Specialist Consultation &amp; Procedures",
      servicesSub: "Patients can check doctor qualifications, areas of expertise, and consultation steps right before visiting.",
      services: [
        { icon: "stethoscope", title: "Comprehensive First Evaluation", desc: "Detailed medical history review, past report evaluation, and structured diagnostic plan.", tag: "20 Mins" },
        { icon: "activity", title: "Chronic Condition Management", desc: "Long-term care for diabetes, hypertension, thyroid, asthma, and lifestyle disorders.", tag: "Follow-up Support" },
        { icon: "heart", title: "Second Opinion & Pre-Op Clearance", desc: "Thorough fitness evaluation before surgeries and clear explanation of complex test reports.", tag: "Detailed Report" },
        { icon: "shield", title: "Preventive Health Risk Screening", desc: "Age-wise metabolic & cardiac screening for working professionals and senior citizens.", tag: "Preventive" },
        { icon: "microscope", title: "Report Review & Tele-Follow-Up", desc: "Quick WhatsApp follow-up option for outstation patients from Ichalkaranji, Sangli & nearby talukas.", tag: "Follow-Up" },
        { icon: "bed", title: "Associated Hospital Admission Support", desc: "Smooth coordination with Kolhapur multispeciality hospitals whenever inpatient admission is needed.", tag: "Coordinated Care" }
      ],
      dirEyebrow: "Consultation Transparency",
      dirTitle: "OPD Fees &amp; Consultation Services",
      dirSearchPlaceholder: "Search First Visit, Follow-up, Fitness Certificate...",
      dirItems: [
        { cat: "Consultation", title: "New Patient OPD Consultation", meta: "Full clinical assessment & personalized prescription", price: "₹500" },
        { cat: "Consultation", title: "Review / Follow-Up Visit", meta: "Valid within 10 days with lab reports", price: "₹300" },
        { cat: "Assessments", title: "Pre-Operative Medical Fitness", meta: "ECG, vitals & physician clearance report", price: "₹700" },
        { cat: "Assessments", title: "Senior Citizen Comprehensive Check", meta: "Medication reconciliation & fall/BP risk check", price: "₹600" }
      ],
      bannerTitle: "Visiting From Outside Kolhapur City?",
      bannerDesc: "Confirm doctor availability on WhatsApp before travelling from Ichalkaranji, Kagal, Gadhinglaj or nearby villages.",
      bannerBtn: "Check Doctor Availability",
      docBadge: "Lead Consultant • Kolhapur Practice",
      docBio: "Known for clear, empathetic guidance without unnecessary tests or jargon. Every treatment option and medicine schedule is explained clearly to both patient and family.",
      docFacts: [
        ["Qualification", "MBBS, MD (Medicine)"],
        ["Clinic OPD", "Mon–Sat: 10:30 AM – 1:30 PM | 5:30 – 8:30 PM"],
        ["Consultation", "Marathi, Hindi, English"],
        ["Location", "Accessible Central Kolhapur"]
      ],
      reviews: [
        { text: "Checked all old prescriptions patiently and explained every medicine's purpose in simple Marathi. Very reassuring doctor.", author: "Amol Shinde", loc: "Tarabai Park, Kolhapur" },
        { text: "We travel from Ichalkaranji — checking OPD timings on the website and confirming on WhatsApp saved us hours.", author: "Vandana Jadhav", loc: "Ichalkaranji / Shahupuri" },
        { text: "Clean personal clinic and very punctual consultations. Highly recommended for senior citizen checkups.", author: "Milind Patwardhan", loc: "Nagala Park, Kolhapur" }
      ],
      timings: [
        ["Morning OPD (Mon–Sat)", "10:30 AM – 1:30 PM"],
        ["Evening OPD (Mon–Sat)", "5:30 PM – 8:30 PM"],
        ["Outstation Report Calls", "2:00 PM – 3:00 PM (Pre-Booked)"],
        ["Sunday", "Closed"]
      ],
      faqs: [
        ["What documents should I bring to my first visit?", "Carry your previous prescriptions, recent blood/imaging reports, and a list of current daily medicines or supplements."],
        ["Can outstation patients confirm if the doctor is in clinic before leaving?", "Yes — use the WhatsApp button above to verify same-day OPD availability in under 5 minutes."],
        ["Are digital payments (UPI / GPay) accepted?", "Yes, UPI (GPay / PhonePe) and cash are accepted at the reception desk."]
      ]
    },

    lab: {
      defaultName: "Karvir Care Pathology & Fetal Diagnostics",
      sub: "Automated Blood Testing & Imaging • Kolhapur",
      defaultArea: "Laxmipuri",
      defaultAddress: "Ground Floor, Near CPR Hospital Chowk, Laxmipuri, Kolhapur 416002",
      defaultDoctor: "Dr. Prashant Deshpande (MD Pathology)",
      defaultQual: "MD Pathology & Microbiology • Automated Quality Control (Sample)",
      heroImg: "./assets/diagnostic-lab.jpg",
      topStatusEn: "Lab Open • Home Collection 7:00 AM – 8:00 PM",
      topStatusMr: "लॅब सुरू • घरी नमुना संकलन सकाळी ७ पासून",
      heroTitleEn: (area) => `Accurate Pathology Reports &amp; Home Sample Pickup in <span class="accent-text">${escapeHtml(area)}, Kolhapur</span>`,
      heroTitleMr: (area) => `<span class="accent-text">${escapeHtml(area)}, कोल्हापूर</span> मध्ये अचूक रक्त तपासण्या व घरी सॅम्पल सुविधा`,
      heroDescEn: "Fully automated biochemistry & hematology analyzers, gentle phlebotomy, transparent test tariffs, and verified PDF reports delivered straight to your WhatsApp.",
      heroDescMr: "स्वयंचलित मशिनद्वारे अचूक रिपोर्ट, परवडणारे हेल्थ पॅकेजेस आणि व्हॉट्सॲपवर त्वरित रिपोर्ट.",
      floatTitle: "Same-Day Reports on WhatsApp",
      floatSub: "Morning Samples by 11 AM → Verified Digital Report by 5 PM",
      floatPill: "Free Local Pickup*",
      metrics: [
        { val: "150+", lbl: "Pathology & Blood Tests" },
        { val: "Same Day", lbl: "WhatsApp PDF Reports" },
        { val: "7:00 AM", lbl: "Early Home Collection" },
        { val: "MD Path", lbl: "Specialist Sign-Off" }
      ],
      servicesEyebrow: "Diagnostic Departments",
      servicesTitle: "Automated Testing &amp; Patient-Friendly Sample Care",
      servicesSub: "Designed for patients and referring Kolhapur clinicians needing quick, reliable diagnostic clarity.",
      services: [
        { icon: "microscope", title: "Clinical Biochemistry & Hematology", desc: "Fully automated CBC, Liver, Kidney, Lipid, HbA1c, and fever infection panels with MD Pathologist review.", tag: "4–6 Hr Turnaround" },
        { icon: "activity", title: "Thyroid, Hormones & Vitamins", desc: "TSH, Free T3/T4, Vitamin D, Vitamin B12, Ferritin, and antenatal hormone panels.", tag: "Daily Batch" },
        { icon: "heart", title: "Preventive Health Check Packages", desc: "Curated Full-Body, Senior Citizen, Diabetes, and Pre-Marital health checkup bundles at transparent rates.", tag: "Best Value" },
        { icon: "shield", title: "Early-Morning Home Sample Pickup", desc: "Trained phlebotomists visit homes across Rajarampuri, Shahupuri, Laxmipuri & Kasaba Bawada from 7 AM.", tag: "7 AM Onwards" },
        { icon: "stethoscope", title: "Urine, Culture & Histopathology", desc: "Sterile culture sensitivity, FNAC coordination, and histopathology reporting for clinics and nursing homes.", tag: "MD Verified" },
        { icon: "bed", title: "Digital Report Portal & Doctor Sharing", desc: "Patients and referring doctors receive instant PDF reports directly via WhatsApp or email.", tag: "Zero Hassle" }
      ],
      dirEyebrow: "Test Directory & Packages",
      dirTitle: "Check Test Tariffs &amp; Health Checkup Packages",
      dirSearchPlaceholder: "Search CBC, Thyroid, HbA1c, Lipid, Full Body...",
      dirItems: [
        { cat: "Blood & Fever", title: "Complete Blood Count (CBC)", meta: "No fasting required • Report in 3 hours", price: "₹300" },
        { cat: "Blood & Fever", title: "Dengue + Malaria + Typhoid Fever Panel", meta: "NS1 Antigen, Widal, CBC • Priority 4-hr report", price: "₹950" },
        { cat: "Thyroid & Diabetes", title: "Thyroid Profile (T3, T4, TSH)", meta: "Morning sample preferred • Same-day 5 PM", price: "₹550" },
        { cat: "Thyroid & Diabetes", title: "HbA1c + Fasting Blood Sugar", meta: "3-month average diabetes control marker", price: "₹480" },
        { cat: "Thyroid & Diabetes", title: "Lipid Profile (Cholesterol & Triglycerides)", meta: "10–12 hrs overnight fasting recommended", price: "₹500" },
        { cat: "Health Packages", title: "Master Health Checkup (65+ Parameters)", meta: "CBC, Sugar, HbA1c, LFT, KFT, Thyroid, Lipid, Urine", price: "₹1,499" },
        { cat: "Health Packages", title: "Senior Citizen Wellness Package", meta: "Includes Calcium, Uric Acid, Creatinine & ECG option", price: "₹1,699" },
        { cat: "Health Packages", title: "Vitamin D + Vitamin B12 Combo", meta: "Bone & nerve fatigue evaluation", price: "₹1,199" }
      ],
      bannerTitle: "Book Morning Home Blood Collection on WhatsApp",
      bannerDesc: "Share your Kolhapur address & doctor prescription photo on WhatsApp to reserve a 7 AM – 10 AM home visit.",
      bannerBtn: "Book Home Sample Pickup",
      docBadge: "Head of Diagnostics & Quality Control",
      docBio: "All pathology slides and automated analyzer results undergo strict quality control and clinical correlation before digital signature and patient release.",
      docFacts: [
        ["Lab Hours", "Mon–Sat: 7:00 AM – 8:30 PM | Sun: 7:30 AM – 1 PM"],
        ["Fasting Window", "7:00 AM – 10:30 AM Ideal"],
        ["Report Delivery", "Printed + WhatsApp PDF"],
        ["Walk-in & Home Visit", "Both Supported Daily"]
      ],
      reviews: [
        { text: "Booked home blood collection for my elderly mother in Shahupuri at 7:30 AM. Technician was polite and report came on WhatsApp by 4 PM.", author: "Nitin Kulkarni", loc: "Shahupuri, Kolhapur" },
        { text: "Very transparent test rates listed right on the website — no hidden surprise billing when we visited near CPR.", author: "Pallavi Suryawanshi", loc: "Laxmipuri, Kolhapur" },
        { text: "Clear formatting of Full Body Checkup report made it effortless to show our physician.", author: "Sagar Magdum", loc: "Kasaba Bawada, Kolhapur" }
      ],
      timings: [
        ["Monday – Saturday", "7:00 AM – 8:30 PM"],
        ["Fasting Home Collection", "7:00 AM – 10:30 AM"],
        ["Sunday Open Hours", "7:30 AM – 1:00 PM"],
        ["Same-Day Report Cutoff", "Samples before 1:00 PM"]
      ],
      faqs: [
        ["Which tests require 10–12 hours overnight fasting?", "Fasting Blood Sugar, Lipid Profile (Cholesterol), and most Full-Body packages give the most accurate reading after 10–12 hours of fasting (plain water is allowed)."],
        ["How soon will I receive my blood report?", "Routine tests collected before 1:00 PM are delivered the same evening via WhatsApp PDF and printed copy."],
        ["Can I send a doctor's handwritten prescription on WhatsApp?", "Yes! Click 'Chat on WhatsApp' and send a photo of your slip to get an instant cost & fasting confirmation."]
      ]
    },

    nursing: {
      defaultName: "Karvir Care Maternity & Nursing Home",
      sub: "24×7 Emergency, Maternity & Surgical Hospital • Kolhapur",
      defaultArea: "New Shahupuri",
      defaultAddress: "Plot 24, Station Road, Opposite Gokul Lane, New Shahupuri, Kolhapur 416001",
      defaultDoctor: "Dr. Siddharth Kulkarni & Surgical Care Team",
      defaultQual: "MD (OBGY) & MS (General Surgery) • Multi-Specialty Inpatient Team",
      heroImg: "./assets/clinic-hero.jpg",
      topStatusEn: "24×7 Emergency & Maternity Admission Open",
      topStatusMr: "२४ तास प्रसूती व इमर्जन्सी सेवा सुरू",
      heroTitleEn: (area) => `24×7 Maternity, Surgical &amp; Nursing Home Care in <span class="accent-text">${escapeHtml(area)}, Kolhapur</span>`,
      heroTitleMr: (area) => `<span class="accent-text">${escapeHtml(area)}, कोल्हापूर</span> मध्ये २४×७ प्रसूती, शस्त्रक्रिया व नर्सिंग होम सेवा`,
      heroDescEn: "Dedicated maternity suites, laparoscopic OT, clean general & private rooms, 24-hour nursing support, and cashless insurance / scheme assistance.",
      heroDescMr: "प्रसूती विभाग, आधुनिक ऑपरेशन थिएटर, स्वच्छ वॉर्ड्स, २४ तास नर्सिंग स्टाफ आणि कॅशलेस विमा मार्गदर्शन.",
      floatTitle: "24×7 Admission & Cashless Helpdesk",
      floatSub: "OPD Mon–Sat 10 AM–8 PM • Emergency Care Open Round the Clock",
      floatPill: "24×7 Emergency",
      metrics: [
        { val: "24×7", lbl: "Maternity & Emergency" },
        { val: "25 Beds", lbl: "Rooms, Wards & NICU/ICU" },
        { val: "Cashless", lbl: "TPA & Scheme Guidance" },
        { val: "4.9 ★", lbl: "Family Trust Rating" }
      ],
      servicesEyebrow: "Departments & IPD Care",
      servicesTitle: "Hospital Departments &amp; Inpatient Facilities",
      servicesSub: "Families researching inpatient care in Kolhapur can review rooms, specialists, visiting hours, and TPA desk support online.",
      services: [
        { icon: "heart", title: "Maternity & High-Risk Obstetrics", desc: "Normal & painless delivery support, C-section theatre, antenatal classes, and warm postnatal room care.", tag: "24×7 Labour Room" },
        { icon: "stethoscope", title: "General & Laparoscopic Surgery", desc: "Minimally invasive gall bladder, appendix, hernia, and piles/fissure procedures with fast recovery.", tag: "Modular OT" },
        { icon: "bed", title: "Private Deluxe & General Wards", desc: "Hygienic air-conditioned private suites, semi-private rooms, and monitored general wards with attendant space.", tag: "Clean Wards" },
        { icon: "activity", title: "ICU / High-Dependency & NICU Support", desc: "Round-the-clock multipara monitoring, oxygen backup, phototherapy, and trained ICU nursing ratio.", tag: "24hr Nursing" },
        { icon: "microscope", title: "In-House Pharmacy & Diagnostics", desc: "24-hour essential hospital pharmacy, ECG, and quick blood lab coordination without leaving campus.", tag: "In-House" },
        { icon: "shield", title: "TPA Cashless & Scheme Guidance Desk", desc: "Dedicated coordinator assisting with Mediclaim pre-authorization, corporate TPAs, and reimbursement papers.", tag: "Paperwork Help" }
      ],
      dirEyebrow: "Wards, Cashless & Packages",
      dirTitle: "Room Categories, Maternity &amp; Cashless Desk Info",
      dirSearchPlaceholder: "Search Room, Maternity, Cashless TPA, Surgery...",
      dirItems: [
        { cat: "Wards & Rooms", title: "Clean General Ward (24hr Nursing)", meta: "Monitored bed + duty doctor rounds", price: "Room Guide" },
        { cat: "Wards & Rooms", title: "Semi-Private Twin-Sharing Room", meta: "Attached washroom + attendant sofa", price: "On Enquiry" },
        { cat: "Wards & Rooms", title: "AC Private Deluxe Maternity Suite", meta: "Spacious family comfort + nurse call bell", price: "On Enquiry" },
        { cat: "Cashless & TPA", title: "Mediclaim & Major TPA Pre-Auth Desk", meta: "Star Health, HDFC Ergo, ICICI Lombard, New India etc.", price: "Desk Active" },
        { cat: "Procedures", title: "Normal & LSCS Maternity Package Info", meta: "Counseling on room + OT + pediatrician charges upfront", price: "Ask Desk" },
        { cat: "Procedures", title: "Laparoscopic Day-Care & Short Stay", meta: "Transparent estimate before planned admission", price: "Pre-Estimate" }
      ],
      bannerTitle: "Need Admission Availability or Cashless TPA Check?",
      bannerDesc: "Message our reception coordinator on WhatsApp for planned surgery estimates or maternity room visits.",
      bannerBtn: "Enquire With Hospital Desk",
      docBadge: "Senior Surgical & Maternity Directors",
      docBio: "Combining experienced gynecologists, surgeons, anesthesiologists, and compassionate 24×7 nurses so Kolhapur families feel safe from OPD checkup to discharge.",
      docFacts: [
        ["Emergency Care", "Open 24 Hours / 365 Days"],
        ["OPD Hours", "Mon–Sat: 10 AM–2 PM & 5–8 PM"],
        ["Cashless Helpdesk", "10:00 AM – 6:00 PM Daily"],
        ["Ambulance Coordination", "Available via Reception Desk"]
      ],
      reviews: [
        { text: "Very caring nursing staff during my sister's delivery. Rooms are spotless and billing estimates were explained clearly beforehand.", author: "Priyanka Mohite", loc: "Ruikar Colony, Kolhapur" },
        { text: "Mediclaim TPA team handled all pre-authorization forms smoothly without making us run around.", author: "Rameshwar Joshi", loc: "New Shahupuri, Kolhapur" },
        { text: "Clean OT and kind doctors who take time to update family members after surgery.", author: "Anil Mane", loc: "Rajarampuri, Kolhapur" }
      ],
      timings: [
        ["Emergency & Admissions", "Open 24×7"],
        ["Routine Specialist OPD", "10:00 AM–2:00 PM & 5:30–8:30 PM"],
        ["Visitor Hours (Morning)", "11:00 AM – 1:00 PM"],
        ["Visitor Hours (Evening)", "5:00 PM – 7:00 PM"]
      ],
      faqs: [
        ["Can families tour maternity rooms before planned admission?", "Yes — contact reception or WhatsApp us to schedule a short daytime room tour."],
        ["Which documents are needed for Cashless Insurance?", "Bring your health insurance card/policy PDF, Aadhaar card, and consulting doctor's admission note."],
        ["Are visiting hours strict for ICU/NICU?", "Yes, brief scheduled slots ensure infection control and quiet recovery for newborns and post-op patients."]
      ]
    }
  };

  const state = {
    preset: "clinic",
    lang: "en",
    name: "",
    area: "",
    doctor: "",
    phone: "+91 98000 00000",
    clientMode: false,
    filterCat: "All",
    search: ""
  };

  const els = {
    pageTitle: document.getElementById("page-title"),
    topStatus: document.getElementById("top-status-text"),
    topAddrShort: document.getElementById("top-address-short"),
    topPhoneLink: document.getElementById("top-phone-link"),
    topPhoneDisp: document.getElementById("top-phone-display"),
    brandName: document.getElementById("brand-name"),
    brandSub: document.getElementById("brand-sub"),
    heroBadge: document.getElementById("hero-badge-text"),
    heroTitle: document.getElementById("hero-title"),
    heroDesc: document.getElementById("hero-desc"),
    heroImg: document.getElementById("hero-img"),
    heroWaBtn: document.getElementById("hero-wa-btn"),
    floatTitle: document.getElementById("float-title"),
    floatSub: document.getElementById("float-sub"),
    floatPill: document.getElementById("float-pill"),
    metricsGrid: document.getElementById("metrics-grid"),
    servicesEyebrow: document.getElementById("services-eyebrow"),
    servicesTitle: document.getElementById("services-title"),
    servicesSubtitle: document.getElementById("services-subtitle"),
    servicesGrid: document.getElementById("services-grid"),
    dirEyebrow: document.getElementById("dir-eyebrow"),
    dirTitle: document.getElementById("dir-title"),
    dirSearch: document.getElementById("dir-search"),
    dirFilters: document.getElementById("dir-filters"),
    rateGrid: document.getElementById("rate-grid"),
    bannerTitle: document.getElementById("banner-title"),
    bannerDesc: document.getElementById("banner-desc"),
    bannerBtn: document.getElementById("banner-btn"),
    docBadge: document.getElementById("doc-badge"),
    docName: document.getElementById("doc-name"),
    docQual: document.getElementById("doc-qual"),
    docBio: document.getElementById("doc-bio"),
    docFacts: document.getElementById("doc-facts"),
    reviewsGrid: document.getElementById("reviews-grid"),
    fService: document.getElementById("f-service"),
    mService: document.getElementById("m-service"),
    directWaFormBtn: document.getElementById("direct-wa-form-btn"),
    locAddress: document.getElementById("loc-address"),
    mapLandmark: document.getElementById("map-landmark"),
    gmapIframe: document.getElementById("gmap-iframe"),
    gmapPinCard: document.getElementById("gmap-pin-card"),
    gmapCardTitle: document.getElementById("gmap-card-title"),
    gmapCardSub: document.getElementById("gmap-card-sub"),
    gmapCardDir: document.getElementById("gmap-card-dir"),
    timingsTable: document.getElementById("timings-table"),
    mapsOpenLink: document.getElementById("maps-open-link"),
    locCallLink: document.getElementById("loc-call-link"),
    navCallBtn: document.getElementById("nav-call-btn"),
    mobCallBtn: document.getElementById("mob-call-btn"),
    mobWaBtn: document.getElementById("mob-wa-btn"),
    faqList: document.getElementById("faq-list"),
    footerBrand: document.getElementById("footer-brand"),
    footerDesc: document.getElementById("footer-desc"),
    footerAddress: document.getElementById("footer-address"),
    footerPhone: document.getElementById("footer-phone"),
    footerEmail: document.getElementById("footer-email"),
    footerCopy: document.getElementById("footer-copy"),
    // Language labels
    navServices: document.getElementById("nav-services"),
    navDirectory: document.getElementById("nav-directory"),
    navDoctors: document.getElementById("nav-doctors"),
    navReviews: document.getElementById("nav-reviews"),
    navContact: document.getElementById("nav-contact"),
    navBookBtn: document.getElementById("nav-book-btn"),
    heroBookLabel: document.getElementById("hero-book-label"),
    heroWaLabel: document.getElementById("hero-wa-label"),
    contactTitle: document.getElementById("contact-title"),
    formHeading: document.getElementById("form-heading"),
    submitBookingBtn: document.getElementById("submit-booking-btn"),
    faqTitle: document.getElementById("faq-title")
  };

  function getActiveConfig() {
    const p = PRESETS[state.preset] || PRESETS.clinic;
    const bizName = state.name.trim() || p.defaultName;
    const area = state.area.trim() || p.defaultArea;
    const docName = state.doctor.trim() || p.defaultDoctor;
    const phoneDisplay = state.phone.trim() || "+91 98000 00000";
    const fullAddr = state.name.trim() || state.area.trim()
      ? `${area}, Kolhapur, Maharashtra`
      : p.defaultAddress;
    return { p, bizName, area, docName, phoneDisplay, fullAddr };
  }

  function makeWaUrl(customText) {
    const { bizName } = getActiveConfig();
    const digits = cleanDigits(state.phone);
    const greet = state.lang === "mr" ? "नमस्कार" : "Namaskar";
    const msg = customText || `${greet}, I visited ${bizName}'s website and would like to enquire / book a visit.`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
  }

  function renderDirectory() {
    const { p } = getActiveConfig();
    const cats = ["All", ...new Set(p.dirItems.map(i => i.cat))];
    if (!cats.includes(state.filterCat)) state.filterCat = "All";

    els.dirFilters.innerHTML = cats.map(c =>
      `<button type="button" class="filter-pill ${state.filterCat === c ? "active" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
    ).join("");

    const q = state.search.trim().toLowerCase();
    const filtered = p.dirItems.filter(item => {
      const catOk = state.filterCat === "All" || item.cat === state.filterCat;
      const qOk = !q || item.title.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (!filtered.length) {
      els.rateGrid.innerHTML = `<div class="rate-card" style="grid-column:1/-1; justify-content:center; color:var(--text-muted);">No matching service or test found. Try clearing your search filter.</div>`;
    } else {
      els.rateGrid.innerHTML = filtered.map(item => `
        <div class="rate-card">
          <div>
            <div class="rate-title">${escapeHtml(item.title)}</div>
            <div class="rate-meta">${escapeHtml(item.meta)}</div>
          </div>
          <div class="rate-right">
            <span class="rate-price">${escapeHtml(item.price)}</span>
            <button type="button" class="rate-book-link" data-book-item="${escapeHtml(item.title)}">Book / Enquire</button>
          </div>
        </div>
      `).join("");
    }
  }

  function renderAll() {
    const { p, bizName, area, docName, phoneDisplay, fullAddr } = getActiveConfig();
    const telHref = `tel:+${cleanDigits(phoneDisplay)}`;

    els.pageTitle.textContent = `${bizName} | ${area}, Kolhapur`;
    els.topStatus.textContent = state.lang === "mr" ? p.topStatusMr : p.topStatusEn;
    els.topAddrShort.textContent = `${area}, Kolhapur`;
    els.topPhoneLink.href = telHref;
    els.topPhoneDisp.textContent = phoneDisplay;
    els.brandName.textContent = bizName;
    els.brandSub.textContent = `${area} • Kolhapur`;

    els.heroBadge.textContent = `4.9 Google Rating • Trusted in ${area}, Kolhapur`;
    els.heroTitle.innerHTML = state.lang === "mr" ? p.heroTitleMr(area) : p.heroTitleEn(area);
    els.heroDesc.textContent = state.lang === "mr" ? p.heroDescMr : p.heroDescEn;
    els.heroImg.src = p.heroImg;
    els.heroImg.alt = `${bizName} in ${area}, Kolhapur`;
    els.heroWaBtn.href = makeWaUrl();

    els.floatTitle.textContent = p.floatTitle;
    els.floatSub.textContent = p.floatSub;
    els.floatPill.textContent = p.floatPill;

    // Bilingual nav & CTA strings
    if (state.lang === "mr") {
      els.navServices.textContent = "सेवा";
      els.navDirectory.textContent = "तपासण्या व दर";
      els.navDoctors.textContent = "डॉक्टर";
      els.navReviews.textContent = "अनुभव";
      els.navContact.textContent = "पत्ता व वेळ";
      els.navBookBtn.textContent = "अपॉइंटमेंट घ्या";
      els.heroBookLabel.textContent = "अपॉइंटमेंट बुक करा";
      els.heroWaLabel.textContent = "व्हॉट्सॲप चौकशी";
      els.contactTitle.textContent = "अपॉइंटमेंट बुक करा आणि कोल्हापूर पत्ता";
      els.formHeading.textContent = "ऑनलाइन अपॉइंटमेंट / चौकशी फॉर्म";
      els.submitBookingBtn.textContent = "नोंदणी पूर्ण करा";
      els.faqTitle.textContent = "रुग्णांचे नेहमीचे प्रश्न";
    } else {
      els.navServices.textContent = "Treatments";
      els.navDirectory.textContent = state.preset === "lab" ? "Tests" : (state.preset === "nursing" ? "Rooms & TPA" : "Fees");
      els.navDoctors.textContent = "Doctors";
      els.navReviews.textContent = "Reviews";
      els.navContact.textContent = "Contact";
      els.navBookBtn.textContent = "Book Appointment";
      els.heroBookLabel.textContent = state.preset === "lab" ? "Book Lab Test / Pickup" : "Book Appointment";
      els.heroWaLabel.textContent = "WhatsApp Enquiry";
      els.contactTitle.textContent = "Book Appointment & Location";
      els.formHeading.textContent = "Quick Appointment / Enquiry Request";
      els.submitBookingBtn.textContent = "Confirm Request";
      els.faqTitle.textContent = "Frequently Asked Questions";
    }

    // Metrics
    els.metricsGrid.innerHTML = p.metrics.map(m => `
      <div class="metric-card">
        <div class="metric-val">${escapeHtml(m.val)}</div>
        <div class="metric-lbl">${escapeHtml(m.lbl)}</div>
      </div>
    `).join("");

    // Services
    els.servicesEyebrow.textContent = p.servicesEyebrow;
    els.servicesTitle.innerHTML = p.servicesTitle;
    els.servicesSubtitle.textContent = p.servicesSub;
    els.servicesGrid.innerHTML = p.services.map(s => `
      <article class="service-card">
        <div class="service-icon" aria-hidden="true">${ICONS[s.icon] || ICONS.stethoscope}</div>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.desc)}</p>
        <div class="service-meta">
          <span>${escapeHtml(s.tag)}</span>
          <button type="button" class="rate-book-link" data-book-item="${escapeHtml(s.title)}">Enquire →</button>
        </div>
      </article>
    `).join("");

    // Directory
    els.dirEyebrow.textContent = p.dirEyebrow;
    els.dirTitle.innerHTML = p.dirTitle;
    els.dirSearch.placeholder = p.dirSearchPlaceholder;
    els.bannerTitle.textContent = p.bannerTitle;
    els.bannerDesc.textContent = p.bannerDesc;
    els.bannerBtn.textContent = p.bannerBtn;
    renderDirectory();

    // Doctor Showcase
    els.docBadge.textContent = p.docBadge;
    els.docName.textContent = docName;
    els.docQual.textContent = p.defaultQual;
    els.docBio.textContent = p.docBio;
    els.docFacts.innerHTML = p.docFacts.map(([k, v]) => `
      <div class="doc-fact">
        <strong>${escapeHtml(k)}</strong>
        <span>${escapeHtml(v)}</span>
      </div>
    `).join("");

    // Reviews
    els.reviewsGrid.innerHTML = p.reviews.map(r => `
      <article class="review-card">
        <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
        <p class="review-quote">“${escapeHtml(r.text)}”</p>
        <div>
          <div class="review-author">${escapeHtml(r.author)}</div>
          <div class="review-loc">${escapeHtml(r.loc)}</div>
        </div>
      </article>
    `).join("");

    // Select Options
    const optionItems = [...p.dirItems.map(i => i.title), "General Enquiry / Callback"];
    const optsHtml = optionItems.map(o => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join("");
    els.fService.innerHTML = optsHtml;
    els.mService.innerHTML = optsHtml;

    // Location & Timings + Embedded Interactive Google Map
    els.locAddress.textContent = fullAddr;
    els.mapLandmark.textContent = `Conveniently located in ${area}, Kolhapur • Street parking available • Easy access for senior citizens & families.`;
    els.timingsTable.innerHTML = p.timings.map(([day, hrs]) => `
      <tr><td>${escapeHtml(day)}</td><td>${escapeHtml(hrs)}</td></tr>
    `).join("");
    const mapQuery = state.name.trim()
      ? `${bizName}, ${area}, Kolhapur, Maharashtra`
      : `${area}, Kolhapur, Maharashtra`;
    const newEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=m&z=15&ie=UTF8&iwloc=&output=embed`;
    if (els.gmapIframe.dataset.lastQuery !== mapQuery) {
      els.gmapIframe.src = newEmbedSrc;
      els.gmapIframe.dataset.lastQuery = mapQuery;
    }
    const dirHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`;
    const tagByPreset = {
      clinic: "Trusted Medical Care for a Healthier Tomorrow",
      doctor: `Specialist OPD Care • ${area}, Kolhapur`,
      lab: `Accurate Diagnostics & Pathology • ${area}`,
      nursing: `24×7 Maternity & Surgical Care • ${area}`
    };
    els.gmapCardTitle.textContent = bizName;
    els.gmapCardSub.textContent = tagByPreset[state.preset] || tagByPreset.clinic;
    els.gmapCardDir.href = dirHref;
    els.gmapPinCard.classList.remove("hidden");
    els.mapsOpenLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
    els.locCallLink.href = telHref;
    els.navCallBtn.href = telHref;
    els.mobCallBtn.href = telHref;
    els.mobWaBtn.href = makeWaUrl();
    els.directWaFormBtn.href = makeWaUrl();

    // FAQ
    els.faqList.innerHTML = p.faqs.map(([q, a], idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-q" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${escapeHtml(q)}</span>
          <span class="faq-chevron" aria-hidden="true">▾</span>
        </button>
        <div class="faq-a">${escapeHtml(a)}</div>
      </div>
    `).join("");

    // Footer
    els.footerBrand.textContent = bizName;
    els.footerDesc.textContent = `${bizName} — clear doctor credentials, transparent care & lab timings, and instant WhatsApp enquiries in ${area}, Kolhapur.`;
    els.footerAddress.textContent = fullAddr;
    els.footerPhone.textContent = `Phone: ${phoneDisplay}`;
    const cleanSlug = bizName.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 18) || "care";
    els.footerEmail.textContent = state.name.trim()
      ? `Email: care@${cleanSlug}.in (Sample)`
      : "Email: care@karvircare-demo.in";
    els.footerCopy.textContent = `© 2026 ${bizName} • ${area}, Kolhapur, Maharashtra`;

    // Sync Customizer inputs & active pill
    document.querySelectorAll("#preset-tabs .preset-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.preset === state.preset);
    });
    if (state.clientMode) {
      document.body.classList.add("client-mode");
    } else {
      document.body.classList.remove("client-mode");
    }
  }

  // Modal helpers
  const modal = document.getElementById("book-modal");
  function openModal(preselectService) {
    if (preselectService) {
      const match = Array.from(els.mService.options).find(o => o.value === preselectService);
      if (match) els.mService.value = preselectService;
    }
    document.getElementById("modal-success").classList.remove("show");
    modal.classList.add("open");
  }
  function closeModal() {
    modal.classList.remove("open");
  }

  // Load query params cleanly
  const params = new URLSearchParams(window.location.search);
  if (params.get("preset") && PRESETS[params.get("preset")]) state.preset = params.get("preset");
  if (params.get("lang") === "mr") state.lang = "mr";
  if (params.get("name")) state.name = params.get("name");
  if (params.get("area")) state.area = params.get("area");
  if (params.get("doctor")) state.doctor = params.get("doctor");
  if (params.get("phone")) state.phone = params.get("phone");
  if (params.get("client") === "1") state.clientMode = true;

  // Populate customizer inputs from URL if any
  document.getElementById("c-name").value = state.name;
  document.getElementById("c-area").value = state.area;
  document.getElementById("c-doctor").value = state.doctor;
  document.getElementById("c-phone").value = state.phone === "+91 98000 00000" ? "" : state.phone;

  // Event Listeners
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b === btn));
      renderAll();
    });
  });

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  mobileBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("mobile-open");
    mobileBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("mobile-open");
    mobileBtn.setAttribute("aria-expanded", "false");
  }));

  els.dirSearch.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderDirectory();
  });

  els.dirFilters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.filterCat = btn.dataset.cat;
    renderDirectory();
  });

  document.addEventListener("click", (e) => {
    const bookTrigger = e.target.closest("[data-book-item]");
    if (bookTrigger) {
      openModal(bookTrigger.dataset.bookItem);
      return;
    }
    const faqQ = e.target.closest(".faq-q");
    if (faqQ) {
      const item = faqQ.closest(".faq-item");
      const open = item.classList.toggle("open");
      faqQ.setAttribute("aria-expanded", String(open));
    }
  });

  ["nav-book-btn", "hero-book-btn", "services-cta-btn", "doc-book-btn", "banner-btn", "mob-book-btn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => openModal());
  });
  document.getElementById("modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.getElementById("gmap-card-close").addEventListener("click", () => {
    els.gmapPinCard.classList.add("hidden");
  });

  // Inline booking submit
  document.getElementById("booking-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const { bizName } = getActiveConfig();
    const pName = document.getElementById("f-name").value.trim();
    const pPhone = document.getElementById("f-phone").value.trim();
    const pService = els.fService.value;
    const pSlot = document.getElementById("f-slot").value;
    const pNotes = document.getElementById("f-notes").value.trim();
    const ref = "#KOP-" + Math.floor(1000 + Math.random() * 8999);
    document.getElementById("ref-id").textContent = ref;
    const waText = `Namaskar ${bizName},\nBooking Request (${ref}):\n• Name: ${pName}\n• Mobile: ${pPhone}\n• Service: ${pService}\n• Preferred Time: ${pSlot}${pNotes ? `\n• Notes: ${pNotes}` : ""}`;
    document.getElementById("success-wa-link").href = makeWaUrl(waText);
    document.getElementById("booking-success").classList.add("show");
  });

  // Modal booking submit
  document.getElementById("modal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const { bizName } = getActiveConfig();
    const mName = document.getElementById("m-name").value.trim();
    const mPhone = document.getElementById("m-phone").value.trim();
    const mSvc = els.mService.value;
    const mSlot = document.getElementById("m-slot").value;
    const ref = "#KOP-" + Math.floor(100 + Math.random() * 899);
    document.getElementById("m-ref").textContent = ref;
    document.getElementById("m-summary").textContent = `${mName} (${mPhone}) • ${mSvc} • ${mSlot}`;
    const waText = `Namaskar ${bizName},\nSlot Request (${ref}):\n• Patient: ${mName}\n• Mobile: ${mPhone}\n• Service: ${mSvc}\n• Slot: ${mSlot}`;
    document.getElementById("m-wa-send").href = makeWaUrl(waText);
    document.getElementById("modal-success").classList.add("show");
  });

  // Customizer controls
  const drawer = document.getElementById("customizer-drawer");
  const toggleBtn = document.getElementById("customizer-toggle");
  toggleBtn.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(open));
  });
  document.getElementById("customizer-close").addEventListener("click", () => {
    drawer.classList.remove("open");
    toggleBtn.setAttribute("aria-expanded", "false");
  });

  document.getElementById("preset-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-preset]");
    if (!btn) return;
    state.preset = btn.dataset.preset;
    state.filterCat = "All";
    state.search = "";
    els.dirSearch.value = "";
    renderAll();
  });

  function syncFromInputs() {
    state.name = document.getElementById("c-name").value.trim();
    state.area = document.getElementById("c-area").value.trim();
    state.doctor = document.getElementById("c-doctor").value.trim();
    const rawPh = document.getElementById("c-phone").value.trim();
    state.phone = rawPh || "+91 98000 00000";
  }

  document.getElementById("c-apply").addEventListener("click", () => {
    syncFromInputs();
    renderAll();
    document.getElementById("copy-feedback").textContent = "Preview updated live on page!";
  });

  document.getElementById("c-copy-link").addEventListener("click", async () => {
    syncFromInputs();
    renderAll();
    const outParams = new URLSearchParams();
    outParams.set("preset", state.preset);
    if (state.name) outParams.set("name", state.name);
    if (state.area) outParams.set("area", state.area);
    if (state.doctor) outParams.set("doctor", state.doctor);
    if (state.phone && state.phone !== "+91 98000 00000") outParams.set("phone", state.phone);
    if (state.lang === "mr") outParams.set("lang", "mr");
    outParams.set("client", "1");

    const url = window.location.origin !== "null"
      ? `${window.location.origin}${window.location.pathname}?${outParams.toString()}`
      : `${window.location.href.split("?")[0]}?${outParams.toString()}`;
    const fb = document.getElementById("copy-feedback");
    try {
      await navigator.clipboard.writeText(url);
      fb.textContent = "✓ Clean client link copied (customizer hidden for prospect)!";
    } catch {
      fb.textContent = url;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      drawer.classList.remove("open");
    }
  });

  renderAll();
})();

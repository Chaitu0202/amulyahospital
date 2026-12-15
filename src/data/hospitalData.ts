export type Language = 'en' | 'te';
export type DepartmentId = 'urology' | 'gynecology' | 'orthopedics' | 'trauma';

export const MEDIA_ASSETS = {
  logo: 'https://www.amulyahospitals.com/gallery/amulya-hospital.png',
  logoOg: 'https://www.amulyahospitals.com/gallery/ogs/logo.jpg',
  heroBanner1: 'https://www.amulyahospitals.com/gallery/banners/banner1.png',
  heroBanner2: 'https://www.amulyahospitals.com/gallery/banners/banner2.png',
  heroBanner3: 'https://www.amulyahospitals.com/gallery/banners/banner3.png',
  doctorChenchaiah: 'https://www.amulyahospitals.com/gallery/team/dr-i-c-chenchaiah.png',
  doctorChenchaiahAlt: 'https://www.amulyahospitals.com/gallery/team/dr-i-c-chenchaiah.jpg',
  doctorSreeHarsha: 'https://www.amulyahospitals.com/gallery/team/dr-sree-harsha-nutalapati.png',
  doctorSreeHarshaAlt: 'https://www.amulyahospitals.com/gallery/team/dr-sree-harsha-nutalapati.jpg',
  doctorAmulya: 'https://www.amulyahospitals.com/gallery/team/doc-img-dummy.png',
  doctorAmulyaAlt: 'https://www.amulyahospitals.com/gallery/team/doc-img-dummy.jpg',
  deptOrthopedics: 'https://www.amulyahospitals.com/gallery/services/orthopedics.jpg',
  deptUrology: 'https://www.amulyahospitals.com/gallery/services/urology.jpg',
  deptGynecology: 'https://www.amulyahospitals.com/gallery/services/gynecology.jpg',
  specialtyOrthoFeature: 'https://www.amulyahospitals.com/gallery/ortho-bg.png',
  specialtyUroFeature: 'https://www.amulyahospitals.com/gallery/uro-bg.png',
  specialtyGynecFeature: 'https://www.amulyahospitals.com/gallery/gynec-img.png',
} as const;

export type MediaAssetKey = keyof typeof MEDIA_ASSETS;

export const MEDIA_ASSET_LABELS: { key: MediaAssetKey; label: string }[] = [
  { key: 'logo', label: 'Hospital Official Logo' },
  { key: 'heroBanner1', label: 'Hero Facility Banner 1' },
  { key: 'heroBanner2', label: 'Hero Facility Banner 2' },
  { key: 'heroBanner3', label: 'Hero Facility Banner 3' },
  { key: 'doctorChenchaiah', label: 'Dr. I. C. Chenchaiah Portrait' },
  { key: 'doctorSreeHarsha', label: 'Dr. Sree Harsha Nutalapati Portrait' },
  { key: 'doctorAmulya', label: 'Dr. Amulya Irigineni Portrait' },
  { key: 'deptOrthopedics', label: 'Orthopedics Department Photo' },
  { key: 'deptUrology', label: 'Urology Department Photo' },
  { key: 'deptGynecology', label: 'Gynecology Department Photo' },
];

export const HOSPITAL_INFO = {
  name: 'Amulya Hospital',
  subtitle: 'Multispeciality Hospital in Eluru',
  addressShort: 'Rama Mahal Centre, Ramachandra Rao Pet, Eluru',
  addressFull:
    'Rama Mahal Centre, Gentsgate Road, Ramachandra Rao Pet, Eluru, Andhra Pradesh 534002',
  landmark: 'Rama Mahal Centre, Gentsgate Road',
  landline: '08812-249732',
  landlineHref: 'tel:08812249732',
  whatsappDisplay: '+91 93479 63301',
  whatsappNumber: '919347963301',
  emailPrimary: 'care@amulyahospitals.com',
  emailSecondary: 'amulyahospital9@gmail.com',
  opTimings: 'Monday – Saturday: 9:00 AM – 9:00 PM',
  afternoonBreak: 'Afternoon Break: 1:00 PM – 3:30 PM',
  emergencyNote: '24/7 Emergency & Trauma Care Available',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Amulya+Hospital+Rama+Mahal+Centre+Gentsgate+Road+Ramachandra+Rao+Pet+Eluru+Andhra+Pradesh+534002',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Amulya+Hospital+Ramachandra+Rao+Pet+Eluru+534002&output=embed',
};

export interface DoctorProfile {
  id: string;
  departmentId: Exclude<DepartmentId, 'trauma'>;
  name: string;
  nameTe: string;
  role: string;
  roleTe: string;
  qualifications: string;
  experienceLabel: string;
  imageKey: MediaAssetKey;
  fallbackImageKey: MediaAssetKey;
  focusAreas: string[];
  fellowships: string[];
  bio: string;
  opHours: string;
  availableDays: string;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'chenchaiah',
    departmentId: 'orthopedics',
    name: 'Dr. I. C. Chenchaiah',
    nameTe: 'డా. ఐ. సి. చెంచయ్య',
    role: 'Founder & Senior Consultant Orthopedician',
    roleTe: 'వ్యవస్థాపకులు & సీనియర్ ఆర్థోపెడిక్ సర్జన్',
    qualifications: 'MBBS, M.S. Orthopedics',
    experienceLabel: 'Nearly 3 Decades Exp',
    imageKey: 'doctorChenchaiah',
    fallbackImageKey: 'doctorChenchaiahAlt',
    focusAreas: [
      'Joint Replacement & Revision Arthroplasty',
      '24/7 Complex Accident & Fracture Stabilization',
      'Arthroscopic Ligament & Meniscus Surgery',
      'Spine, Arthritis, Foot & Ankle Care',
      'Pediatric Orthopedics & Osteoporosis',
    ],
    fellowships: ['Master of Surgery (M.S.) in Orthopedics', 'Founder — Amulya Hospital Eluru'],
    bio: 'Founder of Amulya Hospital and one of Eluru’s most respected orthopedic surgeons for nearly three decades, leading round-the-clock trauma stabilization, joint replacement, and bone recovery care.',
    opHours: '9:30 AM – 1:00 PM & 4:00 PM – 8:30 PM',
    availableDays: 'Monday – Saturday (24/7 Trauma On-Call)',
  },
  {
    id: 'sree-harsha',
    departmentId: 'urology',
    name: 'Dr. Sree Harsha Nutalapati',
    nameTe: 'డా. శ్రీ హర్ష నూతలపాటి',
    role: 'Consultant Urologist & Andrologist',
    roleTe: 'కన్సల్టెంట్ యూరాలజిస్ట్ & ఆండ్రాలజిస్ట్',
    qualifications: 'MBBS, M.S. General Surgery, M.Ch Urology, Fellowship in Minimal Access Surgery',
    experienceLabel: 'M.Ch Super-Specialist',
    imageKey: 'doctorSreeHarsha',
    fallbackImageKey: 'doctorSreeHarshaAlt',
    focusAreas: [
      'Endoscopic & Laser Kidney Stone Management (RIRS / PCNL / URSL)',
      'Prostate Health & Laser / TURP Surgery',
      'Male Infertility, Varicocele & Sexual Health',
      'Female Urology & Pediatric Urology',
      'Uro-Oncology & Minimal Access Surgery',
    ],
    fellowships: [
      'M.Ch Super-Specialty in Urology',
      'Fellowship in Minimal Access Surgery (F.MAS)',
    ],
    bio: 'Super-specialist urologist and minimal access surgeon providing scarless laser kidney stone clearance, prostate interventions, and confidential male and female urological care.',
    opHours: '9:30 AM – 1:00 PM & 4:00 PM – 8:30 PM',
    availableDays: 'Monday – Saturday',
  },
  {
    id: 'amulya',
    departmentId: 'gynecology',
    name: 'Dr. Amulya Irigineni',
    nameTe: 'డా. అమూల్య ఇరిగినేని',
    role: 'Consultant Gynecologist, Obstetrician & Fertility Specialist',
    roleTe: 'గైనకాలజిస్ట్, ప్రసూతి & సంతాన సాఫల్య నిపుణురాలు',
    qualifications:
      'MBBS, M.S. OBGY, Fellow in Minimal Access Surgery, Fellow in ART / Fertility',
    experienceLabel: 'F.MAS · F.ART',
    imageKey: 'doctorAmulya',
    fallbackImageKey: 'doctorAmulyaAlt',
    focusAreas: [
      'High-Risk Pregnancy & Structured Antenatal Care',
      'Normal & Painless Delivery Care',
      'PCOS, Menstrual & Hormonal Disorders',
      'Infertility Evaluation & ART Fertility Pathways',
      'Laparoscopic Gynec Surgeries (Fibroids, Cysts, Endometriosis)',
    ],
    fellowships: [
      'Fellowship in Minimal Access Surgery (F.MAS)',
      'Fellowship in Assisted Reproductive Technology (F.ART)',
    ],
    bio: 'Dedicated women’s health, high-risk obstetrics, and fertility specialist combining gentle antenatal guidance, painless delivery care, and advanced minimally invasive gynecological laparoscopy.',
    opHours: '9:30 AM – 1:00 PM & 4:00 PM – 8:00 PM',
    availableDays: 'Monday – Saturday',
  },
];

export interface DepartmentFAQ {
  question: string;
  answer: string;
}

export interface DepartmentHub {
  id: Exclude<DepartmentId, 'trauma'>;
  indexNumber: string;
  title: string;
  titleTe: string;
  shortTitle: string;
  tagline: string;
  leadDoctorId: string;
  imageKey: MediaAssetKey;
  featureImageKey: MediaAssetKey;
  summary: string;
  procedures: string[];
  diagnosticSupport: string[];
  protocolNote: string;
  faqs: DepartmentFAQ[];
}

export const DEPARTMENTS: DepartmentHub[] = [
  {
    id: 'orthopedics',
    indexNumber: '01',
    title: 'Orthopedics & Trauma Care',
    titleTe: 'ఆర్థోపెడిక్స్ & ట్రామా కేర్',
    shortTitle: 'Orthopedics & Trauma',
    tagline: '24/7 Fracture Stabilization, Joint Replacement & Spine Care',
    leadDoctorId: 'chenchaiah',
    imageKey: 'deptOrthopedics',
    featureImageKey: 'specialtyOrthoFeature',
    summary:
      'Comprehensive bone, joint, ligament, and emergency accident trauma care anchored by sterile operation theatres, C-Arm fluoroscopy, and structured post-operative rehabilitation.',
    procedures: [
      'Total Knee & Hip Joint Replacement',
      'Arthroscopic Ligament (ACL/PCL) Surgery',
      '24/7 Accident & Fracture Management',
      'Foot & Ankle Reconstructive Care',
      'Spine & Chronic Pain Management',
      'Pediatric Orthopedics & Osteoporosis',
      'Arthritis & Joint Preservation Therapy',
    ],
    diagnosticSupport: [
      'Digital X-Ray & Trauma Imaging',
      'C-Arm Intra-Operative Fluoroscopy',
      'Calcium, Vitamin D & Bone Health Panels',
    ],
    protocolNote:
      'Immediate fracture splinting, rapid digital X-ray screening, and sterile surgical readiness available round the clock.',
    faqs: [
      {
        question: 'Is accident and fracture trauma care available at night or on Sundays?',
        answer:
          'Yes. Our Emergency & Trauma unit operates 24/7, including nights and Sundays, with immediate orthopedic assessment and fracture stabilization at Rama Mahal Centre.',
      },
      {
        question: 'Do you support Aarogyasri, EHS, and cashless health insurance for joint surgery?',
        answer:
          'Yes. Amulya Hospital supports eligible cashless corporate insurance policies as well as Aarogyasri and EHS schemes. Our front desk verifies your card prior to admission.',
      },
    ],
  },
  {
    id: 'urology',
    indexNumber: '02',
    title: 'Urology & Andrology',
    titleTe: 'యూరాలజీ & ఆండ్రాలజీ',
    shortTitle: 'Urology & Andrology',
    tagline: 'Scarless Laser Stone Clearance, Prostate & Reproductive Urology',
    leadDoctorId: 'sree-harsha',
    imageKey: 'deptUrology',
    featureImageKey: 'specialtyUroFeature',
    summary:
      'Advanced endourology and minimal access surgical unit equipped for painless laser kidney stone fragmentation, prostate interventions (TURP), and confidential male reproductive care.',
    procedures: [
      'Endoscopic & Laser Kidney Stone Surgery (RIRS, URSL, PCNL)',
      'Prostate Health & TURP Intervention',
      'Male Infertility & Sexual Health',
      'Female Urology & Continence Care',
      'Pediatric Urology Care',
      'Uro-Oncology (Kidney, Bladder & Prostate)',
    ],
    diagnosticSupport: [
      'Ultrasound KUB & Uroflowmetry',
      'Renal Function & Stone Profile',
      'Diagnostic Cystoscopy',
    ],
    protocolNote:
      'Minimally invasive laser and endoscopic pathways designed for short hospital stays and rapid return to daily routine.',
    faqs: [
      {
        question: 'Are kidney stone surgeries performed without large cuts?',
        answer:
          'Yes. Most ureteric and kidney stones are cleared endoscopically using laser fragmentation (URSL / RIRS), allowing short hospital stays and rapid recovery.',
      },
      {
        question: 'Is male infertility and andrology consultation kept strictly private?',
        answer:
          'Yes. Dr. Sree Harsha Nutalapati conducts dedicated private consultations for male fertility and sexual health concerns.',
      },
    ],
  },
  {
    id: 'gynecology',
    indexNumber: '03',
    title: 'Gynecology, Maternity & Fertility',
    titleTe: 'గైనకాలజీ, ప్రసూతి & సంతాన సాఫల్య విభాగం',
    shortTitle: 'Gynecology & Fertility',
    tagline: 'Safe Motherhood, Minimal Access Laparoscopy & Fertility Pathways',
    leadDoctorId: 'amulya',
    imageKey: 'deptGynecology',
    featureImageKey: 'specialtyGynecFeature',
    summary:
      'Warm, family-centered obstetrics, high-risk pregnancy monitoring, PCOS management, fertility assessment, and keyhole gynecologic surgery under one roof in Eluru.',
    procedures: [
      'High-Risk Pregnancy & Prenatal Care',
      'Normal & Painless Delivery Care',
      'PCOS & Menstrual Disorders',
      'Infertility & ART Assessments',
      'Laparoscopic Gynec Surgeries (Fibroids, Cysts, Endometriosis)',
      'Breastfeeding & Postnatal Support',
    ],
    diagnosticSupport: [
      'Antenatal & Pelvic Ultrasound Screening',
      'Hormonal, Thyroid & Fertility Panels',
      'Diagnostic Hysterolaparoscopy',
    ],
    protocolNote:
      'Evidence-based maternity monitoring paired with gentle, minimal-access keyhole surgical precision.',
    faqs: [
      {
        question: 'Do you handle high-risk pregnancies like gestational diabetes or hypertension?',
        answer:
          'Yes. Dr. Amulya Irigineni provides close trimester-wise monitoring, fetal growth tracking, and planned delivery support for high-risk pregnancies.',
      },
      {
        question: 'Are fibroids and ovarian cysts treated via laparoscopy?',
        answer:
          'Yes. As a Fellow in Minimal Access Surgery, Dr. Amulya performs keyhole laparoscopic surgeries for fibroids, cysts, and endometriosis with minimal scarring.',
      },
    ],
  },
];

export interface SymptomTriageItem {
  id: string;
  pillLabel: string;
  pillLabelTe: string;
  departmentId: DepartmentId;
  doctorId: string;
  urgencyNote: string;
  tags: string[];
  conditions: string[];
  recommendedTests: string[];
  ctaLabel: string;
}

export const SYMPTOM_TRIAGE: SymptomTriageItem[] = [
  {
    id: 'kidney-urine',
    pillLabel: 'Kidney / Urine Pain',
    pillLabelTe: 'కిడ్నీ / మూత్ర సమస్యలు',
    departmentId: 'urology',
    doctorId: 'sree-harsha',
    urgencyNote: 'Same-Day Ultrasound KUB & Endourology Assessment Available',
    tags: ['Kidney Stones', 'Burning Urine', 'Prostate', 'Andrology'],
    conditions: [
      'Kidney & Ureteric Stones (Flank or Back Colic)',
      'Burning Urination & Recurrent Urinary Infections',
      'Prostate Enlargement & Weak Urine Stream',
      'Blood in Urine or Male Fertility Concerns',
    ],
    recommendedTests: [
      'Ultrasound Abdomen & KUB',
      'Complete Urine Examination & Culture',
      'Serum Creatinine / Renal Function Panel',
    ],
    ctaLabel: 'Consult Dr. Sree Harsha',
  },
  {
    id: 'pregnancy-pcos',
    pillLabel: 'Pregnancy / PCOS / Fertility',
    pillLabelTe: 'గర్భధారణ / PCOS / సంతాన సాఫల్యం',
    departmentId: 'gynecology',
    doctorId: 'amulya',
    urgencyNote: 'Dedicated Antenatal & Women’s Health Consultation Hours',
    tags: ['Maternity', 'PCOS', 'Fertility / ART', 'Fibroids'],
    conditions: [
      'Early Pregnancy Confirmation & High-Risk Antenatal Care',
      'PCOS, Irregular Periods & Hormonal Imbalance',
      'Delayed Conception & Couple Fertility Assessment',
      'Uterine Fibroids, Ovarian Cysts & Pelvic Pain',
    ],
    recommendedTests: [
      'Obstetric / Pelvic Ultrasound Scan',
      'Thyroid, Prolactin & AMH Hormonal Profile',
      'Antenatal Blood & Glucose Screening',
    ],
    ctaLabel: 'Consult Dr. Amulya',
  },
  {
    id: 'joint-back-fracture',
    pillLabel: 'Joint / Back / Fracture Pain',
    pillLabelTe: 'కీళ్ళు / వెన్ను / ఎముకల నొప్పి',
    departmentId: 'orthopedics',
    doctorId: 'chenchaiah',
    urgencyNote: 'On-Site Digital X-Ray & Senior Orthopedic Review',
    tags: ['Knee Pain', 'Fracture', 'Spine / Back', 'Arthritis'],
    conditions: [
      'Knee Osteoarthritis & Chronic Joint Stiffness',
      'Slip Disc, Lower Backache & Cervical Spondylosis',
      'Sports Ligament Tears & Ankle Sprains',
      'Healed or Non-Union Fractures & Osteoporosis',
    ],
    recommendedTests: [
      'Digital AP / Lateral X-Ray',
      'Vitamin D3, Calcium & Uric Acid Panel',
      'Joint Mobility & Stability Assessment',
    ],
    ctaLabel: 'Consult Dr. Chenchaiah',
  },
  {
    id: 'accident-urgent',
    pillLabel: 'Accident / Urgent Care',
    pillLabelTe: 'ప్రమాదం / అత్యవసర చికిత్స',
    departmentId: 'trauma',
    doctorId: 'chenchaiah',
    urgencyNote: '24/7 Emergency & Trauma Stabilization — Call 08812-249732',
    tags: ['Road Accident', 'Trauma', '24/7 Emergency', 'Acute Pain'],
    conditions: [
      'Road Traffic Accidents & Acute Limb Fractures',
      'Deep Lacerations, Dislocations & Crush Injuries',
      'Sudden Acute Urinary Retention or Renal Colic',
      'Obstetric Emergencies & Acute Abdominal Pain',
    ],
    recommendedTests: [
      'Immediate Trauma Stabilization & Vitals',
      'STAT Digital X-Ray / Bedside Ultrasound',
      'Emergency Surgical & OT Readiness',
    ],
    ctaLabel: 'Book Priority Trauma Slot',
  },
];

export interface HospitalFacilityItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  imageKey: MediaAssetKey;
}

export const HOSPITAL_FACILITIES: HospitalFacilityItem[] = [
  {
    id: 'laser-ot',
    title: 'Advanced Laser & Laparoscopic OT',
    subtitle: 'Minimally Invasive Surgical Suites',
    description:
      'Equipped for scarless laser kidney stone clearance (RIRS/URSL), laparoscopic gynecology, arthroscopy, and joint replacement.',
    highlights: ['Endourology & Laser Suite', 'Laparoscopic Tower', 'C-Arm Fluoroscopy'],
    imageKey: 'specialtyUroFeature',
  },
  {
    id: 'trauma-bay',
    title: '24/7 Trauma & Fracture Stabilization',
    subtitle: 'Zero-Wait Accident Response',
    description:
      'Round-the-clock casualty triage led by Senior Orthopedic & Surgical teams for road traffic accidents and acute fractures.',
    highlights: ['24/7 Casualty Triage', 'Immediate Splinting & Fixation', 'Emergency OT Backup'],
    imageKey: 'specialtyOrthoFeature',
  },
  {
    id: 'maternity-suite',
    title: 'Maternity, Labor & Recovery Suites',
    subtitle: 'Safe & Supportive Motherhood',
    description:
      'Dedicated antenatal monitoring, painless delivery support, postnatal recovery care, and breastfeeding guidance.',
    highlights: ['High-Risk Pregnancy Care', 'Painless Delivery Support', 'Breastfeeding Counseling'],
    imageKey: 'specialtyGynecFeature',
  },
  {
    id: 'diagnostics-tpa',
    title: 'On-Site Diagnostics & Cashless Desk',
    subtitle: 'Same-Day Lab, Imaging & Insurance',
    description:
      'Integrated X-Ray, Ultrasound, clinical pathology lab, and an active Insurance / Aarogyasri / EHS verification desk.',
    highlights: ['Digital X-Ray & Ultrasound', 'Clinical Pathology Lab', 'Aarogyasri & EHS Desk'],
    imageKey: 'heroBanner1',
  },
];

export interface CatchmentTown {
  name: string;
  nameTe: string;
  distanceKm: number;
  driveTime: string;
  corridor: string;
  recommendedWindow: string;
}

export const CATCHMENT_TOWNS: CatchmentTown[] = [
  {
    name: 'Tadepalligudem',
    nameTe: 'తాడేపల్లిగూడెం',
    distanceKm: 48,
    driveTime: '55 mins via NH-16',
    corridor: 'NH-16 East Corridor',
    recommendedWindow: 'Morning 9:30 AM Slot (Scan + Consult by 1:00 PM)',
  },
  {
    name: 'Hanuman Junction',
    nameTe: 'హనుమాన్ జంక్షన్',
    distanceKm: 26,
    driveTime: '30 mins via NH-16',
    corridor: 'NH-16 West Corridor',
    recommendedWindow: 'Morning 9:30 AM or Evening 4:00 PM Priority Slot',
  },
  {
    name: 'Dwaraka Tirumala',
    nameTe: 'ద్వారకా తిరుమల',
    distanceKm: 41,
    driveTime: '50 mins via Denduluru',
    corridor: 'Dwaraka Tirumala Route',
    recommendedWindow: 'Morning 10:00 AM Same-Day Lab + Specialist Slot',
  },
  {
    name: 'Chintalapudi',
    nameTe: 'చింతలపూడి',
    distanceKm: 49,
    driveTime: '60 mins via Dharmajigudem',
    corridor: 'Upland Northern Route',
    recommendedWindow: 'Morning 10:30 AM Consolidated Lab + Review Slot',
  },
  {
    name: 'Jangareddygudem',
    nameTe: 'జంగారెడ్డిగూడెం',
    distanceKm: 52,
    driveTime: '60 mins via Kamavarapukota',
    corridor: 'Jangareddygudem Highway',
    recommendedWindow: 'Morning 10:30 AM Same-Day Diagnostic + Doctor Slot',
  },
  {
    name: 'Kamavarapukota',
    nameTe: 'కామవరపుకోట',
    distanceKm: 34,
    driveTime: '40 mins via Eluru Road',
    corridor: 'Kamavarapukota Link Road',
    recommendedWindow: 'Morning 9:30 AM or Evening 4:30 PM Fast-Track Slot',
  },
  {
    name: 'Nuziveedu',
    nameTe: 'నూజివీడు',
    distanceKm: 42,
    driveTime: '50 mins via Hanuman Junction',
    corridor: 'Nuziveedu – Eluru Road',
    recommendedWindow: 'Morning 10:00 AM Priority Outstation Slot',
  },
  {
    name: 'Kaikaluru',
    nameTe: 'కైకలూరు',
    distanceKm: 44,
    driveTime: '55 mins via Kaikaluru – Eluru Rd',
    corridor: 'Kolleru – Kaikaluru Corridor',
    recommendedWindow: 'Morning 10:00 AM Same-Day Lab + Specialist Review',
  },
];

export interface PatientReview {
  id: string;
  patientName: string;
  location: string;
  department: string;
  doctorName: string;
  quote: string;
}

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'alla-lakshmana',
    patientName: 'Alla Lakshmana',
    location: 'Eluru Region',
    department: 'Endoscopic Kidney Stone Surgery',
    doctorName: 'Dr. Sree Harsha Nutalapati',
    quote:
      'Visited Amulya Hospital for kidney stones. Endoscopic surgery was done by Dr. Sree Harsha. Recovered well and completely satisfied with the treatment.',
  },
  {
    id: 'gopi-chandu',
    patientName: 'Gopi Chandu',
    location: 'Eluru',
    department: 'Endoscopic Urology Care',
    doctorName: 'Dr. Sree Harsha Nutalapati',
    quote:
      'Endoscopic kidney stone surgery done by Dr. Sree Harsha at Amulya Hospital. Very happy with the treatment and care. Best hospital for urology problems in Eluru.',
  },
  {
    id: 'ramesh-pamarthi',
    patientName: 'Ramesh Pamarthi',
    location: 'Eluru',
    department: 'Orthopedics & Foot Fracture',
    doctorName: 'Dr. I. C. Chenchaiah',
    quote:
      'Had excellent treatment by Dr. I. C. Chenchaiah garu for a foot fracture. Recovered quickly and smoothly.',
  },
  {
    id: 'palapati-roja',
    patientName: 'Palapati Roja',
    location: 'Eluru',
    department: 'Orthopedics & Urology',
    doctorName: 'Multi-Department Consultation',
    quote:
      'Efficient and well-organized hospital. Very happy with the consultation and treatment from both the Orthopedic and Urology departments.',
  },
];

export const INSURANCE_PARTNERS = [
  'Dr. YSR Aarogyasri',
  'EHS (Employees Health Scheme)',
  'Star Health Insurance',
  'HDFC ERGO Health',
  'ICICI Lombard TPA',
  'Cashless Corporate Desk',
];

export const GENERAL_FAQS: DepartmentFAQ[] = [
  {
    question: 'What are the OP consultation timings at Amulya Hospital, Eluru?',
    answer:
      'Regular Outpatient (OP) consultations run Monday to Saturday from 9:00 AM to 9:00 PM, with an afternoon break from 1:00 PM to 3:30 PM. Our Emergency & Trauma Care unit remains open 24/7.',
  },
  {
    question: 'How does the 30-second Digital OP Token booking work?',
    answer:
      'Select your department and doctor, choose Morning or Evening session, and enter your name and WhatsApp number. You immediately receive a digital OP Token Pass that you can send directly to our WhatsApp desk (+91 93479 63301) or present at reception.',
  },
  {
    question: 'Can patients traveling from Tadepalligudem, Jangareddygudem, or Nuziveedu finish tests on the same day?',
    answer:
      'Yes. Our Outstation Patient Fast-Track coordinates morning lab tests, X-ray or Ultrasound imaging, and specialist consultation in one day so families do not have to make multiple trips to Eluru.',
  },
  {
    question: 'Does Amulya Hospital accept Aarogyasri, EHS, and private cashless insurance?',
    answer:
      'Yes. We support eligible cashless health insurance plans, Aarogyasri, and EHS schemes. Please bring your policy card or Aarogyasri/EHS ID to our front desk for quick pre-authorization.',
  },
  {
    question: 'Where is Amulya Hospital located in Eluru?',
    answer:
      'We are located at Rama Mahal Centre, Gentsgate Road, Ramachandra Rao Pet, Eluru, Andhra Pradesh 534002. You can call our helpline anytime at 08812-249732.',
  },
];

export const UI_TRANSLATIONS = {
  en: {
    emergencyTopLabel: '24/7 Emergency & Trauma Care',
    navHome: 'Home',
    navCareFinder: 'Care Finder',
    navSpecialties: 'Specialties',
    navDoctors: 'Our Doctors',
    navFacilities: 'Facilities',
    navOutstation: 'Outstation Care',
    navStories: 'Patient Stories',
    navContact: 'Contact',
    bookOpCta: 'Book OP Slot',
    heroLine1: 'Comprehensive Care',
    heroLine2: 'Across Key Specialties',
    heroLine3: 'World-Class Surgical & Maternity Care in Eluru for',
    heroHighlight: 'Every Stage of Life',
    heroSubtitle:
      'nearly three decades of clinical trust in Orthopedics & Trauma, Laser Urology & Andrology, and Gynecology, Maternity & Fertility — with 24/7 emergency readiness.',
    heroPrimaryCta: 'Book OP Consultation',
    heroEmergencyCta: '24/7 Trauma Care',
    careFinderBadge: 'Interactive Care Finder',
    careFinderTitle: 'Not Sure Which Doctor to Consult?',
    careFinderSubtitle:
      'Select your symptom or health concern below to view common conditions, recommended tests, and book directly with the right Amulya specialist.',
    specialtiesBadge: 'Multispeciality Excellence',
    specialtiesTitle: 'Our Medical Centers of Excellence',
    specialtiesSubtitle:
      'Equipped with Laser & Laparoscopic operation theatres, digital diagnostics, and experienced clinical leadership in Ramachandra Rao Pet, Eluru.',
    doctorsBadge: 'Expert Medical Faculty',
    doctorsTitle: 'Meet Our Esteemed Doctors & Surgeons',
    doctorsSubtitle:
      'Dedicated team of experienced specialists committed to ethical diagnosis, surgical precision, and compassionate patient recovery.',
    facilitiesBadge: 'Clinical Infrastructure',
    facilitiesTitle: 'Hospital Facilities & 24/7 Emergency Units',
    outstationBadge: 'Outstation Patient Fast-Track',
    outstationTitle: 'Traveling to Eluru? Same-Day Lab, Scan & Specialist Review',
    storiesBadge: 'Trusted by 20,000+ Patients',
    storiesTitle: 'Stories of Recovery & Trust',
    storiesSubtitle:
      'Real experiences from patients treated at Amulya Hospital in Eluru and neighboring towns.',
  },
  te: {
    emergencyTopLabel: '24/7 అత్యవసర & ట్రామా సేవలు',
    navHome: 'హోమ్',
    navCareFinder: 'లక్షణాల గైడ్',
    navSpecialties: 'విభాగాలు',
    navDoctors: 'వైద్యులు',
    navFacilities: 'సదుపాయాలు',
    navOutstation: 'పొరుగు పట్టణాలు',
    navStories: 'రోగుల అనుభవాలు',
    navContact: 'సంప్రదించండి',
    bookOpCta: 'OP బుక్ చేయండి',
    heroLine1: 'సమగ్ర వైద్య సంరక్షణ',
    heroLine2: 'ప్రధాన స్పెషాలిటీ విభాగాలలో',
    heroLine3: 'ఏలూరు నడిబొడ్డున ప్రపంచ స్థాయి శస్త్రచికిత్స & ప్రసూతి సేవలు',
    heroHighlight: 'జీవితంలోని ప్రతి దశకు భరోసా',
    heroSubtitle:
      'ఆర్థోపెడిక్స్ & ట్రామా, లేజర్ యూరాలజీ & ఆండ్రాలజీ, మరియు గైనకాలజీ, ప్రసూతి & సంతాన సాఫల్య విభాగాలలో నమ్మకమైన వైద్యం — 24/7 అత్యవసర విభాగంతో.',
    heroPrimaryCta: 'OP అపాయింట్‌మెంట్ బుక్ చేయండి',
    heroEmergencyCta: '24/7 అత్యవసర కాల్',
    careFinderBadge: 'లక్షణాల ఆధారిత వైద్య మార్గదర్శి',
    careFinderTitle: 'ఏ డాక్టర్‌ను కలవాలో సందేహంగా ఉందా?',
    careFinderSubtitle:
      'మీ ఆరోగ్య సమస్యను ఎంచుకుని సంబంధిత పరీక్షలు మరియు సరైన అమూల్య హాస్పిటల్ నిపుణుడిని తెలుసుకోండి.',
    specialtiesBadge: 'సూపర్-స్పెషాలిటీ వైద్య కేంద్రాలు',
    specialtiesTitle: 'మా ప్రధాన వైద్య విభాగాలు',
    specialtiesSubtitle:
      'ఏలూరు రామచంద్ర రావు పేటలో ఆధునిక లేజర్ & లాపరోస్కోపిక్ ఆపరేషన్ థియేటర్లతో సమగ్ర వైద్య సేవలు.',
    doctorsBadge: 'మా వైద్య బృందం',
    doctorsTitle: 'మా అనుభవజ్ఞులైన వైద్య నిపుణులు',
    doctorsSubtitle:
      'రోగుల సంపూర్ణ ఆరోగ్యానికి అంకితమైన అనుభవజ్ఞులైన సర్జన్లు మరియు వైద్యులు.',
    facilitiesBadge: 'ఆసుపత్రి సదుపాయాలు',
    facilitiesTitle: 'ఆధునిక సదుపాయాలు & 24/7 అత్యవసర విభాగం',
    outstationBadge: 'పొరుగు పట్టణాల రోగుల ఫాస్ట్-ట్రాక్ సేవ',
    outstationTitle: 'ఇతర పట్టణాల నుండి వస్తున్నారా? ఒకే రోజులో ల్యాబ్, స్కాన్ & డాక్టర్ పరీక్ష',
    storiesBadge: '20,000+ రోగుల నమ్మకం',
    storiesTitle: 'రోగుల కోలుకున్న అనుభవాలు',
    storiesSubtitle:
      'ఏలూరు మరియు చుట్టుపక్కల పట్టణాల నుండి అమూల్య హాస్పిటల్‌లో చికిత్స పొందిన రోగుల మాటలు.',
  },
} as const;

const MEDIA_STORAGE_KEY = 'amulya_media_overrides_v1';

export function getMediaOverrides(): Partial<Record<MediaAssetKey, string>> {
  try {
    const raw = localStorage.getItem(MEDIA_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<Record<MediaAssetKey, string>>;
  } catch {
    return {};
  }
}

export function saveMediaOverrides(overrides: Partial<Record<MediaAssetKey, string>>): void {
  try {
    localStorage.setItem(MEDIA_STORAGE_KEY, JSON.stringify(overrides));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resolveMediaUrl(
  key: MediaAssetKey,
  overrides: Partial<Record<MediaAssetKey, string>>
): string {
  const custom = overrides[key];
  if (custom && custom.trim().length > 0) return custom.trim();
  return MEDIA_ASSETS[key];
}

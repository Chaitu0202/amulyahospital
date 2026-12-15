export type Language = 'en' | 'te';
export type DepartmentId = 'urology' | 'gynecology' | 'orthopedics' | 'trauma';

export interface MediaAssetEntry {
  key: string;
  label: string;
  url: string;
  fallbackUrl?: string;
}

/**
 * Centralized media configuration pointing directly to the authentic assets
 * hosted on https://www.amulyahospitals.com/.
 * Any key can be overridden locally via the Media Asset Manager stored in localStorage.
 */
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
  addressShort: 'Ramachandra Rao Pet, Eluru',
  addressFull:
    'Rama Mahal Centre, Gentsgate Road, Ramachandra Rao Pet, Eluru, Andhra Pradesh 534002',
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
  experienceNote: string;
  imageKey: MediaAssetKey;
  fallbackImageKey: MediaAssetKey;
  focusAreas: string[];
  fellowships: string[];
  bio: string;
  opHours: string;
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
    experienceNote: 'Nearly 3 Decades of Surgical Leadership',
    imageKey: 'doctorChenchaiah',
    fallbackImageKey: 'doctorChenchaiahAlt',
    focusAreas: [
      'Joint Replacement & Revision Arthroplasty',
      '24/7 Complex Accident & Fracture Stabilization',
      'Arthroscopic Ligament & Meniscus Surgery',
      'Spine, Arthritis & Pediatric Orthopedics',
    ],
    fellowships: ['Master of Surgery (M.S.) in Orthopedics', 'Senior Trauma & Joint Care Specialist'],
    bio: 'Founder of Amulya Hospital and one of Eluru’s most trusted orthopedic surgeons for nearly three decades, leading round-the-clock trauma stabilization, joint replacement, and bone recovery care.',
    opHours: 'Mon – Sat · 9:30 AM – 1:00 PM & 4:00 PM – 8:30 PM',
  },
  {
    id: 'sree-harsha',
    departmentId: 'urology',
    name: 'Dr. Sree Harsha Nutalapati',
    nameTe: 'డా. శ్రీ హర్ష నూతలపాటి',
    role: 'Consultant Urologist & Andrologist',
    roleTe: 'కన్సల్టెంట్ యూరాలజిస్ట్ & ఆండ్రాలజిస్ట్',
    qualifications: 'MBBS, M.S. General Surgery, M.Ch Urology, Fellowship in Minimal Access Surgery',
    experienceNote: 'Laser & Endoscopic Stone Specialist',
    imageKey: 'doctorSreeHarsha',
    fallbackImageKey: 'doctorSreeHarshaAlt',
    focusAreas: [
      'Laser & Endoscopic Kidney Stone Removal (RIRS / PCNL / URSL)',
      'Prostate Enlargement Care (TURP / Laser)',
      'Male Infertility, Varicocele & Andrology',
      'Pediatric & Female Urology · Uro-Oncology',
    ],
    fellowships: [
      'M.Ch Super-Specialty in Urology',
      'Fellowship in Minimal Access Surgery (F.MAS)',
    ],
    bio: 'Super-specialist urologist and minimal access surgeon providing scarless laser kidney stone clearance, prostate interventions, and compassionate male and female urological care.',
    opHours: 'Mon – Sat · 9:30 AM – 1:00 PM & 4:00 PM – 8:30 PM',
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
    experienceNote: 'High-Risk Maternity & Laparoscopic Care',
    imageKey: 'doctorAmulya',
    fallbackImageKey: 'doctorAmulyaAlt',
    focusAreas: [
      'High-Risk Pregnancy, Normal & Painless Delivery',
      'PCOS, Hormonal Balance & Menstrual Health',
      'Infertility Evaluation & ART Fertility Pathways',
      'Laparoscopic Fibroid, Ovarian Cyst & Endometriosis Surgery',
    ],
    fellowships: [
      'Fellowship in Minimal Access Surgery (F.MAS)',
      'Fellowship in Assisted Reproductive Technology (F.ART)',
    ],
    bio: 'Dedicated women’s health, high-risk obstetrics, and fertility specialist combining gentle antenatal guidance with advanced minimally invasive gynecological laparoscopy.',
    opHours: 'Mon – Sat · 9:30 AM – 1:00 PM & 4:00 PM – 8:00 PM',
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
  tagline: string;
  leadDoctorId: string;
  imageKey: MediaAssetKey;
  featureImageKey: MediaAssetKey;
  summary: string;
  procedures: string[];
  diagnosticSupport: string[];
  faqs: DepartmentFAQ[];
}

export const DEPARTMENTS: DepartmentHub[] = [
  {
    id: 'orthopedics',
    indexNumber: '01',
    title: 'Orthopedics & Trauma Care',
    titleTe: 'ఆర్థోపెడిక్స్ & ట్రామా కేర్',
    tagline: '24/7 Fracture Stabilization, Joint Replacement & Spine Care',
    leadDoctorId: 'chenchaiah',
    imageKey: 'deptOrthopedics',
    featureImageKey: 'specialtyOrthoFeature',
    summary:
      'Comprehensive bone, joint, ligament, and emergency accident trauma care anchored by sterile laminar operation theatres and structured post-operative physiotherapy guidance.',
    procedures: [
      'Total Knee & Hip Joint Replacement',
      'Arthroscopic Ligament (ACL/PCL) & Meniscus Surgery',
      '24/7 Accident, Polytrauma & Complex Fracture Fixation',
      'Foot & Ankle Reconstructive Care',
      'Spine, Sciatica & Chronic Pain Management',
      'Pediatric Orthopedics & Osteoporosis Therapy',
      'Osteoarthritis & Inflammatory Arthritis Management',
    ],
    diagnosticSupport: [
      'Digital X-Ray & Trauma Imaging',
      'C-Arm Intra-Operative Fluoroscopy',
      'Calcium, Vitamin D & Bone Health Panels',
    ],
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
      {
        question: 'Can outstation patients get X-ray and consultation on the same day?',
        answer:
          'Yes. Morning OP visits allow digital X-ray imaging, blood tests, and orthopedic consultation within a single same-day visit.',
      },
    ],
  },
  {
    id: 'urology',
    indexNumber: '02',
    title: 'Urology & Andrology',
    titleTe: 'యూరాలజీ & ఆండ్రాలజీ',
    tagline: 'Scarless Laser Stone Clearance, Prostate & Reproductive Urology',
    leadDoctorId: 'sree-harsha',
    imageKey: 'deptUrology',
    featureImageKey: 'specialtyUroFeature',
    summary:
      'Advanced endourology and minimal access surgical unit equipped for painless kidney stone fragmentation, prostate care, and confidential male reproductive treatment.',
    procedures: [
      'Endoscopic & Laser Kidney Stone Surgery (RIRS, URSL, PCNL)',
      'Prostate Enlargement Treatment (TURP & Laser)',
      'Male Infertility, Varicocele & Sexual Health Counseling',
      'Female Urology & Urinary Incontinence Care',
      'Pediatric Urology & Congenital Urinary Care',
      'Uro-Oncology (Kidney, Bladder & Prostate)',
    ],
    diagnosticSupport: [
      'Ultrasound KUB & Uroflowmetry Assessment',
      'Renal Function & Stone Metabolic Profile',
      'Diagnostic Cystoscopy',
    ],
    faqs: [
      {
        question: 'Are kidney stone surgeries performed without large cuts?',
        answer:
          'Yes. Most ureteric and kidney stones are cleared endoscopically using laser fragmentation (URSL / RIRS), allowing short hospital stays and rapid return to normal routine.',
      },
      {
        question: 'What symptoms require an urgent Urology evaluation?',
        answer:
          'Severe flank or lower abdominal pain, blood in urine, burning urination with fever, or sudden difficulty passing urine should be evaluated promptly.',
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
    tagline: 'Safe Motherhood, Minimal Access Laparoscopy & Fertility Pathways',
    leadDoctorId: 'amulya',
    imageKey: 'deptGynecology',
    featureImageKey: 'specialtyGynecFeature',
    summary:
      'Warm, family-centered obstetrics, high-risk pregnancy monitoring, PCOS management, fertility assessment, and keyhole gynecologic surgery under one roof.',
    procedures: [
      'High-Risk Pregnancy & Structured Antenatal Care',
      'Normal & Painless Delivery Care',
      'PCOS, Irregular Cycles & Adolescent Gynecology',
      'Infertility Evaluation & ART Fertility Counseling',
      'Laparoscopic Removal of Fibroids, Ovarian Cysts & Endometriosis',
      'Postnatal Recovery & Breastfeeding Support',
    ],
    diagnosticSupport: [
      'Antenatal & Pelvic Ultrasound Screening',
      'Hormonal, Thyroid & Fertility Panels',
      'Diagnostic Hysterolaparoscopy',
    ],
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
      {
        question: 'What is included in a first fertility consultation?',
        answer:
          'It includes a thorough couple history review, baseline hormonal and ultrasound evaluation, and a clear, step-by-step ART/fertility roadmap.',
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
    urgencyNote: 'Same-day Ultrasound KUB & Endourology Review Available',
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
    urgencyNote: 'On-Site Digital X-Ray & Orthopedic Review',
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
    urgencyNote: '24/7 Emergency & Trauma Stabilization — Walk In or Call 08812-249732',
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
    recommendedWindow: 'Morning 9:30 AM Slot (Finish Scan + Consult by 1:00 PM)',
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
    department: 'Urology & Endoscopic Surgery',
    doctorName: 'Dr. Sree Harsha Nutalapati',
    quote:
      'Visited Amulya Hospital for kidney stones. Endoscopic surgery was done by Dr. Sree Harsha. Recovered well and completely satisfied with the treatment.',
  },
  {
    id: 'gopi-chandu',
    patientName: 'Gopi Chandu',
    location: 'Eluru',
    department: 'Urology & Stone Care',
    doctorName: 'Dr. Sree Harsha Nutalapati',
    quote:
      'Endoscopic kidney stone surgery done by Dr. Sree Harsha at Amulya Hospital. Very happy with the treatment and care. Best hospital for urology problems in Eluru.',
  },
  {
    id: 'ramesh-pamarthi',
    patientName: 'Ramesh Pamarthi',
    location: 'Eluru',
    department: 'Orthopedics & Fracture Care',
    doctorName: 'Dr. I. C. Chenchaiah',
    quote:
      'Had excellent treatment by Dr. I. C. Chenchaiah garu for a foot fracture. Recovered quickly and smoothly.',
  },
  {
    id: 'palapati-roja',
    patientName: 'Palapati Roja',
    location: 'Eluru',
    department: 'Orthopedics & Urology',
    doctorName: 'Multi-Department Care',
    quote:
      'Efficient and well-organized hospital. Very happy with the consultation and treatment from both the Orthopedic and Urology departments.',
  },
];

export const UI_TRANSLATIONS = {
  en: {
    utilityInsurance: 'Cashless Insurance · Aarogyasri & EHS Accepted',
    emergencyPrefix: '24/7 Emergency Helpline',
    navAbout: 'About Legacy',
    navSpecialties: 'Centers of Excellence',
    navDoctors: 'Our Doctors',
    navOutstation: 'Outstation Care',
    navStories: 'Patient Stories',
    bookOpCta: 'Book OP Slot',
    heroKicker: 'Rama Mahal Centre · Ramachandra Rao Pet · Eluru',
    heroTitle: 'World-Class Surgical & Maternity Care in the Heart of Eluru',
    heroSubtitle:
      'Trusted multispeciality excellence in Orthopedics & Trauma, Laser Urology & Andrology, and Gynecology, Maternity & Fertility — supported by 24/7 emergency readiness.',
    heroPrimaryCta: 'Book OP Slot',
    heroEmergencyCta: '24/7 Trauma Call',
    trustItems: [
      { metric: '20+ Years', label: 'Clinical Legacy in Eluru' },
      { metric: '20,000+', label: 'Patients Treated with Care' },
      { metric: 'Laser & OT', label: 'Advanced Laparoscopic Theatres' },
      { metric: 'Cashless', label: 'Aarogyasri, EHS & Insurance' },
    ],
    bookingTitle: 'Book an OP Consultation',
    bookingSubtitle: '30-Second Instant Digital OP Token',
    legacyKicker: 'Nearly Three Decades of Ethical Medicine',
    legacyTitle: 'Built for Eluru Families, Trusted Across West Godavari & Krishna Districts',
    triageKicker: 'Not Sure Which Specialist to Visit?',
    triageTitle: 'Symptom-to-Specialist Triage Guide',
    triageSubtitle:
      'Select what brings you in today to see common conditions treated, recommended diagnostic tests, and the matching Amulya specialist.',
    specialtiesKicker: 'Centers of Excellence',
    specialtiesTitle: 'Three Specialized Clinical Hubs Under One Roof',
    doctorsKicker: 'Our Medical Leadership',
    doctorsTitle: 'Experienced Consultants Dedicated to Your Recovery',
    outstationKicker: 'Outstation Patient Fast-Track',
    outstationTitle: 'Traveling to Eluru? Finish Lab, Scan & Specialist Review in One Day',
    storiesKicker: 'Verified Patient Voices',
    storiesTitle: 'Real Recoveries Shared by Families We Have Cared For',
  },
  te: {
    utilityInsurance: 'క్యాష్‌లెస్ ఇన్సూరెన్స్ · ఆరోగ్యశ్రీ & EHS సదుపాయం',
    emergencyPrefix: '24/7 అత్యవసర హెల్ప్‌లైన్',
    navAbout: 'మా చరిత్ర',
    navSpecialties: 'ప్రత్యేక విభాగాలు',
    navDoctors: 'మా వైద్యులు',
    navOutstation: 'పొరుగు ప్రాంతాల సేవ',
    navStories: 'రోగుల అనుభవాలు',
    bookOpCta: 'OP స్లాట్ బుక్ చేయండి',
    heroKicker: 'రామమహల్ సెంటర్ · రామచంద్ర రావు పేట · ఏలూరు',
    heroTitle: 'ఏలూరు నడిబొడ్డున ప్రపంచ స్థాయి శస్త్రచికిత్స & ప్రసూతి వైద్య సేవలు',
    heroSubtitle:
      'ఆర్థోపెడిక్స్ & ట్రామా, లేజర్ యూరాలజీ & ఆండ్రాలజీ, మరియు గైనకాలజీ, ప్రసూతి & సంతాన సాఫల్య విభాగాలలో నమ్మకమైన వైద్య సేవలు — 24/7 అత్యవసర విభాగంతో.',
    heroPrimaryCta: 'OP అపాయింట్‌మెంట్ బుక్ చేయండి',
    heroEmergencyCta: '24/7 అత్యవసర కాల్',
    trustItems: [
      { metric: '20+ ఏళ్లు', label: 'ఏలూరులో వైద్య నమ్మకం' },
      { metric: '20,000+', label: 'చికిత్స పొందిన రోగులు' },
      { metric: 'లేజర్ & OT', label: 'ఆధునిక లాపరోస్కోపిక్ థియేటర్లు' },
      { metric: 'క్యాష్‌లెస్', label: 'ఆరోగ్యశ్రీ, EHS & ఇన్సూరెన్స్' },
    ],
    bookingTitle: 'OP కన్సల్టేషన్ బుక్ చేయండి',
    bookingSubtitle: '30 సెకన్లలో డిజిటల్ OP టోకెన్ పొందండి',
    legacyKicker: 'దాదాపు మూడు దశాబ్దాల విశ్వసనీయ వైద్య సేవ',
    legacyTitle: 'ఏలూరు మరియు చుట్టుపక్కల జిల్లాల కుటుంబాల నమ్మకానికి చిరునామా',
    triageKicker: 'ఏ డాక్టర్‌ను కలవాలో సందేహంగా ఉందా?',
    triageTitle: 'లక్షణాల ఆధారిత వైద్య నిపుణుల మార్గదర్శి',
    triageSubtitle:
      'మీ ఆరోగ్య సమస్యను ఎంచుకుని సంబంధిత పరీక్షలు మరియు సరైన అమూల్య హాస్పిటల్ నిపుణుడిని తెలుసుకోండి.',
    specialtiesKicker: 'ప్రత్యేక వైద్య కేంద్రాలు',
    specialtiesTitle: 'ఒకే పైకప్పు క్రింద మూడు ప్రధాన సూపర్-స్పెషాలిటీ విభాగాలు',
    doctorsKicker: 'మా వైద్య బృందం',
    doctorsTitle: 'మీ సంపూర్ణ ఆరోగ్యానికి అంకితమైన అనుభవజ్ఞులైన వైద్య నిపుణులు',
    outstationKicker: 'పొరుగు పట్టణాల రోగుల కోసం ఫాస్ట్-ట్రాక్ సేవ',
    outstationTitle: 'ఇతర పట్టణాల నుండి వస్తున్నారా? ఒకే రోజులో ల్యాబ్, స్కాన్ & డాక్టర్ పరీక్ష',
    storiesKicker: 'రోగుల నిజమైన అనుభవాలు',
    storiesTitle: 'మా వద్ద చికిత్స పొంది కోలుకున్న కుటుంబాల మాటలు',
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

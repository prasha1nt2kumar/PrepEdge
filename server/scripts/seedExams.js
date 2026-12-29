
import { db } from "../config/firebaseAdmin.js";

const exams = [

  // Engineering
  { id: "jee-main", name: "JEE Main", category: "Engineering" },
  { id: "jee-advanced", name: "JEE Advanced", category: "Engineering" },
  { id: "bitsat", name: "BITSAT", category: "Engineering" },
  { id: "viteee", name: "VITEEE", category: "Engineering" },

  // Medical
  { id: "neet-ug", name: "NEET UG", category: "Medical" },

  // Government
  { id: "ssc-cgl", name: "SSC CGL", category: "Government" },
  { id: "ssc-chsl", name: "SSC CHSL", category: "Government" },
  { id: "ssc-mts", name: "SSC MTS", category: "Government" },
  { id: "upsc-cse", name: "UPSC Civil Services", category: "Government" },

  // Banking
  { id: "ibps-po", name: "IBPS PO", category: "Banking" },
  { id: "ibps-clerk", name: "IBPS Clerk", category: "Banking" },
  { id: "ibps-so", name: "IBPS SO", category: "Banking" },
  { id: "sbi-po", name: "SBI PO", category: "Banking" },
  { id: "sbi-clerk", name: "SBI Clerk", category: "Banking" },

  // Management
  { id: "cat", name: "CAT", category: "MBA" },
  { id: "xat", name: "XAT", category: "MBA" },
  { id: "nmat", name: "NMAT", category: "MBA" },
  { id: "snap", name: "SNAP", category: "MBA" },
  { id: "cmat", name: "CMAT", category: "MBA" },
  { id: "mat", name: "MAT", category: "MBA" },

  // Placement
  {
    id: "placement-quants",
    name: "Quantitative Aptitude",
    category: "Placement"
  },
  {
    id: "placement-logical",
    name: "Logical Reasoning",
    category: "Placement"
  },
  {
    id: "placement-verbal",
    name: "Verbal Ability",
    category: "Placement"
  },
  {
    id: "placement-technical",
    name: "Technical Aptitude",
    category: "Placement"
  }
];

const seedExams = async () => {
  try {

    const batch = db.batch();

    for (const exam of exams) {

      const examRef = db
        .collection("exams")
        .doc(exam.id);

      batch.set(
        examRef,
        {
          ...exam,
          status: "active"
        },
        { merge: true }
      );
    }

    await batch.commit();

    console.log(
      `${exams.length} examinations added successfully!`
    );

    process.exit(0);

  } catch (error) {

    console.error("Error seeding examinations:", error);
    process.exit(1);

  }
};

seedExams();

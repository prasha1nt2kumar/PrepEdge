import { db } from "../config/firebaseAdmin.js";

export const createProfile = async (req, res) => {
  try {
    const {
      name,
      phone,
      selectedExams,
      preparationLevel
    } = req.body;

    if (
      !name ||
      !Array.isArray(selectedExams) ||
      selectedExams.length === 0
    ) {
      return res.status(400).json({
        message: "Please provide your name and exam selections"
      });
    }

    const uniqueExams = [...new Set(selectedExams)];

    if (uniqueExams.length !== selectedExams.length) {
      return res.status(400).json({
        message: "Duplicate exam selections"
      });
    }

  
console.log("Selected exams received:", selectedExams);
console.log("Unique exams:", uniqueExams);
console.log("Firebase project:", db.projectId);

const examDocs = await Promise.all(
  uniqueExams.map(id =>
    db.collection("exams").doc(id).get()
  )
);

const invalidExams = [];

examDocs.forEach((doc, index) => {

  console.log({
    requestedId: uniqueExams[index],
    documentId: doc.id,
    exists: doc.exists,
    status: doc.data()?.status
  });

  if (!doc.exists) {
    invalidExams.push({
      id: uniqueExams[index],
      reason: "Exam not found in Firestore"
    });
  } else if (doc.data().status !== "active") {
    invalidExams.push({
      id: uniqueExams[index],
      reason: "Exam is not active"
    });
  }
});

if (invalidExams.length > 0) {
  return res.status(400).json({
    message: "Invalid examination selection",
    invalidExams
  });
}


    const userRef = db.collection("users").doc(req.user.uid);

    const existing = await userRef.get();

    if (existing.exists) {
      return res.status(409).json({
        message: "Profile already exists"
      });
    }

    const profile = {
      uid: req.user.uid,
      name,
      email: req.user.email,
      phone: phone || "",
      selectedExams: uniqueExams,
      preparationLevel: preparationLevel || "Beginner",
      role: "student",
      plan: "free",
      createdAt: new Date()
    };

    await userRef.create(profile);

    return res.status(201).json({
      message: "Profile created successfully",
      profile
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

export const getProfile = async (req, res) => {
  try {
    const snapshot = await db
      .collection("users")
      .doc(req.user.uid)
      .get();

    if (!snapshot.exists) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    return res.json(snapshot.data());

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};
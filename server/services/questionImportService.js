import { db } from "../config/firebaseAdmin.js";

export const saveQuestions = async (questions) => {

  const BATCH_SIZE = 400;

  let imported = 0;

  for (
    let i = 0;
    i < questions.length;
    i += BATCH_SIZE
  ) {

    const batch = db.batch();

    const currentBatch = questions.slice(
      i,
      i + BATCH_SIZE
    );

    for (const question of currentBatch) {

      const ref = db
        .collection("questions")
        .doc();

      batch.set(ref, {
        ...question,
        createdAt: new Date()
      });

    }

    await batch.commit();

    imported += currentBatch.length;

  }

  return imported;

};
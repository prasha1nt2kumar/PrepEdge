import crypto from "crypto";

export const generateQuestionHash = (question) => {

  const normalized = question.questionText
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  return crypto
    .createHash("sha256")
    .update(
      `${question.examId}|${question.subject}|${normalized}`
    )
    .digest("hex");

};
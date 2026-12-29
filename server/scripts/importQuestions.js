import { importCSV } from "../importers/csvImporter.js";

import { saveQuestions } from "../services/questionImportService.js";

const runImport = async () => {

  try {

    const questions = importCSV(
      "./data/questions.csv"
    );

    const count = await saveQuestions(
      questions
    );

    console.log(
      `${count} questions imported successfully`
    );

  } catch (error) {

    console.error(
      "Import failed:",
      error.message
    );

  }

};

runImport();
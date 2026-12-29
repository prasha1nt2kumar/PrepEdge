
import { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

// Examination IDs must match Firestore document IDs
const examOptions = [
  {
    category: "Engineering",
    exams: [
      { id: "jee-main", name: "JEE Main" },
      { id: "jee-advanced", name: "JEE Advanced" },
      { id: "bitsat", name: "BITSAT" },
      { id: "viteee", name: "VITEEE" }
    ]
  },
  {
    category: "Medical",
    exams: [
      { id: "neet-ug", name: "NEET UG" }
    ]
  },
  {
    category: "Government",
    exams: [
      { id: "ssc-cgl", name: "SSC CGL" },
      { id: "ssc-chsl", name: "SSC CHSL" },
      { id: "ssc-mts", name: "SSC MTS" },
      { id: "upsc-cse", name: "UPSC Civil Services" }
    ]
  },
  {
    category: "Banking",
    exams: [
      { id: "ibps-po", name: "IBPS PO" },
      { id: "ibps-clerk", name: "IBPS Clerk" },
      { id: "ibps-so", name: "IBPS SO" },
      { id: "sbi-po", name: "SBI PO" },
      { id: "sbi-clerk", name: "SBI Clerk" }
    ]
  },
  {
    category: "Management",
    exams: [
      { id: "cat", name: "CAT" },
      { id: "xat", name: "XAT" },
      { id: "nmat", name: "NMAT" },
      { id: "snap", name: "SNAP" },
      { id: "cmat", name: "CMAT" },
      { id: "mat", name: "MAT" }
    ]
  },
  {
    category: "Placement",
    exams: [
      {
        id: "placement-quants",
        name: "Quantitative Aptitude"
      },
      {
        id: "placement-logical",
        name: "Logical Reasoning"
      },
      {
        id: "placement-verbal",
        name: "Verbal Ability"
      },
      {
        id: "placement-technical",
        name: "Technical Aptitude"
      }
    ]
  }
];

export default function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    preparationLevel: "Beginner",
    selectedExams: []
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input fields
  const handleInputChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

  };

  // Handle examination selection
  // Store exam ID instead of exam name
  const handleExamChange = (examId) => {

    setForm((prev) => {

      const selected = prev.selectedExams;

      return {
        ...prev,

        selectedExams: selected.includes(examId)
          ? selected.filter((item) => item !== examId)
          : [...selected, examId]
      };

    });

  };

  // Handle registration
  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    if (loading) return;

    if (!form.name.trim()) {
      setError("Please enter your full name");
      return;
    }

    if (form.selectedExams.length === 0) {
      setError("Select at least one examination");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }

    try {

      setLoading(true);

      console.log(
        "FINAL EXAM IDS:",
        form.selectedExams
      );

      await registerUser({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim()
      });

      navigate("/dashboard");

    } catch (err) {

      console.error("Registration failed:", err);

      setError(
        err.message || "Unable to create account"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-slate-50 p-6">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow">

        <h1 className="text-3xl font-bold mb-2">
          Create your PrepEdge account
        </h1>

        <p className="text-gray-500 mb-8">
          Choose your examinations and start preparing.
        </p>

        <form onSubmit={handleSubmit}>

          {/* Personal information */}

          <div className="grid md:grid-cols-2 gap-4">

            <input
              required
              type="text"
              name="name"
              placeholder="Full Name"
              className="border p-3 rounded-lg"
              value={form.name}
              onChange={handleInputChange}
            />

            <input
              required
              type="email"
              name="email"
              placeholder="Email Address"
              className="border p-3 rounded-lg"
              value={form.email}
              onChange={handleInputChange}
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              className="border p-3 rounded-lg"
              value={form.phone}
              onChange={handleInputChange}
            />

            <input
              required
              minLength={8}
              type="password"
              name="password"
              placeholder="Password (8+ characters)"
              className="border p-3 rounded-lg"
              value={form.password}
              onChange={handleInputChange}
            />

          </div>

          {/* Examination selection */}

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Select your examinations
          </h2>

          <p className="text-sm text-gray-500 mb-5">
            You can select multiple examinations.
          </p>

          {examOptions.map((group) => (

            <div
              key={group.category}
              className="mb-6"
            >

              <h3 className="font-semibold mb-3">
                {group.category}
              </h3>

              <div className="grid sm:grid-cols-2 gap-3">

                {group.exams.map((exam) => (

                  <label
                    key={exam.id}
                    className={`border rounded-lg p-3 flex gap-3 items-center cursor-pointer transition-colors ${
                      form.selectedExams.includes(exam.id)
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                  >

                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-blue-600"
                      checked={
                        form.selectedExams.includes(exam.id)
                      }
                      onChange={() =>
                        handleExamChange(exam.id)
                      }
                    />

                    <span>
                      {exam.name}
                    </span>

                  </label>

                ))}

              </div>

            </div>

          ))}

          {/* Selected examination count */}

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6">

            <p className="text-blue-700 font-medium">
              {form.selectedExams.length} examination(s) selected
            </p>

          </div>

          {/* Preparation level */}

          <h2 className="font-semibold mb-3">
            Preparation level
          </h2>

          <select
            name="preparationLevel"
            className="border p-3 rounded-lg w-full mb-6"
            value={form.preparationLevel}
            onChange={handleInputChange}
          >

            <option value="Beginner">
              Beginner
            </option>

            <option value="Intermediate">
              Intermediate
            </option>

            <option value="Advanced">
              Advanced
            </option>

          </select>

          {/* Error message */}

          {error && (

            <div
              role="alert"
              className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4"
            >

              <p className="text-red-600 text-sm">
                {error}
              </p>

            </div>

          )}

          {/* Registration button */}

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg w-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >

            {loading
              ? "Creating account..."
              : "Create Account"}

          </button>

          {/* Login link */}

          <p className="text-center text-gray-600 mt-5">

            Already have an account?{" "}

            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-blue-600 font-semibold hover:underline"
            >
              Login
            </button>

          </p>

        </form>

      </div>

    </div>

  );

}

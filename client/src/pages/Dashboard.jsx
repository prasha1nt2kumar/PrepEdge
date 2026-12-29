import { useEffect, useState } from "react";

import { useAuth } from "../context/AuthContext";

import { logoutUser } from "../services/authService";

import { useNavigate } from "react-router-dom";

export default function Dashboard() {

  const { user } = useAuth();

  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const loadProfile = async () => {

      try {

        const token = await user.getIdToken();

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/users/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load profile");
        }

        const data = await response.json();

        setProfile(data);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    };

    if (user) {
      loadProfile();
    }

  }, [user]);

  const handleLogout = async () => {

    await logoutUser();

    navigate("/login");

  };

  if (loading) {
    return <div className="p-10">Loading dashboard...</div>;
  }

  if (!profile) {
    return <div className="p-10">
      Your profile is not ready. Please complete registration.
    </div>;
  }

  return (

    <div className="min-h-screen bg-slate-50">

      <nav className="bg-white p-5 flex justify-between border-b">

        <h1 className="text-2xl font-bold text-blue-700">
          PrepEdge
        </h1>

        <button
          onClick={handleLogout}
          className="text-red-600"
        >
          Logout
        </button>

      </nav>

      <main className="max-w-6xl mx-auto p-6">

        <h1 className="text-3xl font-bold mb-2">
          Welcome, {profile.name}
        </h1>

        <p className="text-gray-500 mb-8">
          Continue your exam preparation.
        </p>

        <div className="grid md:grid-cols-3 gap-5">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">Subscription</p>
            <h2 className="text-2xl font-bold mt-2">
              {profile.plan}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">Selected Exams</p>
            <h2 className="text-2xl font-bold mt-2">
              {profile.selectedExams.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">Preparation Level</p>
            <h2 className="text-2xl font-bold mt-2">
              {profile.preparationLevel}
            </h2>
          </div>

        </div>

        <h2 className="text-xl font-bold mt-10 mb-5">
          Your Examinations
        </h2>

        <div className="grid md:grid-cols-3 gap-5">

          {profile.selectedExams.map((exam) => (

            <div
              key={exam}
              className="bg-white p-5 rounded-xl shadow-sm border"
            >

              <h3 className="font-bold text-lg">
                {exam.replaceAll("-", " ").toUpperCase()}
              </h3>

              <button
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
                onClick={() =>
                  navigate(`/exams/${exam}`)
                }
              >
                View Mock Tests
              </button>

            </div>

          ))}

        </div>

      </main>

    </div>

  );

}
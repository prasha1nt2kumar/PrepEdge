import { Link } from "react-router-dom";

export default function Home() {

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">

        <h1 className="text-2xl font-bold text-blue-400">
          PrepEdge
        </h1>

        <div className="flex gap-5">

          <Link to="/login">
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-blue-600 px-5 py-2 rounded-lg"
          >
            Get Started
          </Link>

        </div>

      </nav>

      <section className="max-w-6xl mx-auto px-6 py-28 text-center">

        <span className="text-blue-400 font-semibold">
          ONE PLATFORM. EVERY EXAM.
        </span>

        <h1 className="text-5xl md:text-7xl font-bold mt-6 leading-tight">

          Your preparation.
          <br />

          <span className="text-blue-400">
            Your next breakthrough.
          </span>

        </h1>

        <p className="text-slate-400 max-w-2xl mx-auto mt-6 text-lg">

          Prepare for JEE, NEET, SSC, Banking, CAT, XAT,
          NMAT and placement aptitude through realistic
          mock tests and detailed performance analysis.

        </p>

        <div className="flex justify-center gap-4 mt-10">

          <Link
            to="/signup"
            className="bg-blue-600 px-8 py-4 rounded-xl font-semibold"
          >
            Start Preparing
          </Link>

          <Link
            to="/login"
            className="border border-slate-600 px-8 py-4 rounded-xl"
          >
            Login
          </Link>

        </div>

      </section>

    </div>

  );

}
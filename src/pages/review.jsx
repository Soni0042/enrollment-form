// pages/Review.jsx
import { useFormStore } from "../store/formStore";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ProgressBar from "../components/ProgressBar";

export default function Review() {
  const navigate = useNavigate();
  const { step1, step2, step3, reset } = useFormStore();
  const [loading, setLoading] = useState(false);

  // 🔒 Proper Guard (FIXED)
  useEffect(() => {
    if (!step1 || !step2 || !step3) {
      navigate("/");
    }
  }, []);

  const handleSubmit = async () => {
    setLoading(true);

    await new Promise((r) => setTimeout(r, 1000));

    const finalData = { step1, step2, step3 };

    console.log("FINAL DATA:", finalData);

    setLoading(false);
    alert("Enrollment Successful 🎉");

    reset();
    navigate("/");
  };

  return (
    <div className="p-4 max-w-md mx-auto">

      {/* ✅ Progress */}
      <ProgressBar step={4} />

      <h2 className="text-xl font-bold mb-4">
        Review & Submit
      </h2>

      {/* 🔹 Step 1 */}
      <div className="border p-4 mb-3 rounded shadow-sm">
        <div className="flex justify-between mb-2">
          <h3 className="font-semibold">Student Details</h3>
          <button
            onClick={() => navigate("/")}
            className="text-blue-500 text-sm"
          >
            Edit
          </button>
        </div>

        <p>Name: {step1.fullName}</p>
        <p>Email: {step1.email}</p>
        <p>Mobile: +91 {step1.mobile}</p>
        <p>Class: {step1.class}</p>
        <p>Board: {step1.board}</p>
        <p>Language: {step1.language}</p>
      </div>

      {/* 🔹 Step 2 */}
      <div className="border p-4 mb-3 rounded shadow-sm">
        <div className="flex justify-between mb-2">
          <h3 className="font-semibold">Academic Details</h3>
          <button
            onClick={() => navigate("/step-2")}
            className="text-blue-500 text-sm"
          >
            Edit
          </button>
        </div>

        <p>Subjects: {step2.subjects?.join(", ")}</p>
        <p>Goal: {step2.goal}</p>
        <p>Study Hours: {step2.studyHours}</p>
        <p>Scholarship: {step2.scholarship ? "Yes" : "No"}</p>

        {step2.scholarship && (
          <>
            <p>Percentage: {step2.percentage}</p>
            <p>Achievements: {step2.achievements}</p>
          </>
        )}
      </div>

      {/* 🔹 Step 3 */}
      <div className="border p-4 mb-4 rounded shadow-sm">
        <div className="flex justify-between mb-2">
          <h3 className="font-semibold">Address & Guardian</h3>
          <button
            onClick={() => navigate("/step-3")}
            className="text-blue-500 text-sm"
          >
            Edit
          </button>
        </div>

        <p>PIN: {step3.pin}</p>
        <p>State: {step3.state}</p>
        <p>City: {step3.city}</p>
        <p>Address: {step3.address}</p>

        <p>Guardian: {step3.guardianName}</p>
        <p>Mobile: {step3.guardianMobile}</p>

        <p>Plan: {step3.plan}</p>
        <p>Payment: {step3.paymentMode}</p>
      </div>

      {/* ✅ Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className={`w-full p-2 text-white rounded ${
          loading ? "bg-gray-400" : "bg-green-500"
        }`}
      >
        {loading ? "Submitting..." : "Submit"}
      </button>

      {/* 🔹 Debug JSON */}
      <details className="mt-4">
        <summary className="cursor-pointer text-sm">
          View JSON
        </summary>
        <pre className="bg-gray-100 p-2 text-xs overflow-auto">
          {JSON.stringify({ step1, step2, step3 }, null, 2)}
        </pre>
      </details>
    </div>
  );
}
// pages/Step1.jsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step1Schema } from "../schemas/step1";
import { useFormStore } from "../store/formStore";
import { useNavigate } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";

export default function Step1() {
  const navigate = useNavigate();
  const setData = useFormStore((s) => s.setData);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(step1Schema),
    mode: "onBlur",
  });

  const onSubmit = (data) => {
    console.log("STEP 1 DATA:", data); // ✅ debug
    setData("step1", data);
    navigate("/step-2");
  };

  return (
    <div className="p-4 max-w-md mx-auto">

      {/* ✅ Progress */}
      <ProgressBar step={1} />

      <h2 className="text-xl font-bold mb-4">
        Student Details
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">

        {/* Full Name */}
        <input
          {...register("fullName")}
          placeholder="Full Name"
          className="w-full p-2 border rounded"
        />
        <p className="text-red-500 text-sm">
          {errors.fullName?.message}
        </p>

        {/* Email */}
        <input
          {...register("email")}
          placeholder="Email"
          className="w-full p-2 border rounded"
        />
        <p className="text-red-500 text-sm">
          {errors.email?.message}
        </p>

        {/* Mobile */}
        <input
          {...register("mobile")}
          placeholder="+91 Mobile"
          className="w-full p-2 border rounded"
        />
        <p className="text-red-500 text-sm">
          {errors.mobile?.message}
        </p>

        {/* Class */}
        <select
          {...register("class")}
          className="w-full p-2 border rounded"
        >
          <option value="">Select Class</option>
          <option value="9">9</option>
          <option value="10">10</option>
          <option value="11">11</option>
          <option value="12">12</option>
        </select>
        <p className="text-red-500 text-sm">
          {errors.class?.message}
        </p>

        {/* Board */}
        <select
          {...register("board")}
          className="w-full p-2 border rounded"
        >
          <option value="">Select Board</option>
          <option value="CBSE">CBSE</option>
          <option value="ICSE">ICSE</option>
          <option value="State Board">State Board</option>
        </select>
        <p className="text-red-500 text-sm">
          {errors.board?.message}
        </p>

        {/* Language */}
        <select
          {...register("language")}
          className="w-full p-2 border rounded"
        >
          <option value="">Preferred Language</option>
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
          <option value="Hinglish">Hinglish</option>
        </select>
        <p className="text-red-500 text-sm">
          {errors.language?.message}
        </p>

        {/* Button */}
        <button
          type="submit"
          disabled={!isValid}
          className={`w-full p-2 text-white rounded ${
            isValid ? "bg-blue-500" : "bg-gray-400"
          }`}
        >
          Next
        </button>
      </form>
    </div>
  );
}
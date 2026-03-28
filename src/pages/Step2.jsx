// pages/Step2.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormStore } from "../store/formStore";
import ProgressBar from "../components/ProgressBar";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step2Schema } from "../schemas/step2";

import { subjectMap } from "../utils/subjectMap";
import SubjectSelect from "../components/SubjectSelect";

export default function Step2() {
  const navigate = useNavigate();
  const { step1, step2, setData } = useFormStore();

  const [selectedSubjects, setSelectedSubjects] = useState(
    step2?.subjects || []
  );

  // 🔒 Route Guard
  useEffect(() => {
    if (!step1) navigate("/");
  }, []);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(step2Schema),
    mode: "onBlur",
    defaultValues: {
      goal: step2?.goal || "",
      studyHours: step2?.studyHours || "",
      scholarship: step2?.scholarship || false,
      percentage: step2?.percentage || "",
      achievements: step2?.achievements || "",
      class: step1?.class,
      subjects: step2?.subjects || [],
    },
  });

  const scholarship = watch("scholarship");

  // ✅ FIX 1: Register subjects (MOST IMPORTANT)
  useEffect(() => {
    register("subjects");
  }, [register]);

  // ✅ FIX 2: Sync subjects
  useEffect(() => {
    setValue("subjects", selectedSubjects, {
      shouldValidate: true,
    });
  }, [selectedSubjects, setValue]);

  const subjects = subjectMap[step1?.class] || [];

  const onSubmit = (data) => {
    console.log("STEP 2 DATA:", data); // 🔥 debug
    setData("step2", data);
    navigate("/step-3");
  };

  return (
    <div className="p-4 max-w-md mx-auto">

      {/* ✅ Progress */}
      <ProgressBar step={2} />

      <h2 className="text-xl font-bold mb-4">
        Academic Details
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-3"
      >

        {/* 🔹 Subjects */}
        <div>
          <label className="block mb-1 font-medium">
            Subjects
          </label>
          <SubjectSelect
            options={subjects}
            selected={selectedSubjects}
            setSelected={setSelectedSubjects}
          />
          <p className="text-red-500 text-sm">
            {errors.subjects?.message}
          </p>
        </div>

        {/* 🔹 Goal */}
        <div>
          <label className="block font-medium">Goal</label>
          <select
            {...register("goal")}
            className="w-full p-2 border rounded"
          >
            <option value="">Select Goal</option>
            <option value="Board Excellence">Board Excellence</option>
            <option value="Concept Mastery">Concept Mastery</option>
            <option value="Competitive Prep">Competitive Prep</option>
          </select>
          <p className="text-red-500 text-sm">
            {errors.goal?.message}
          </p>
        </div>

        {/* 🔹 Study Hours */}
        <div>
          <label className="block font-medium">
            Weekly Study Hours
          </label>
          <input
            type="number"
            {...register("studyHours", { valueAsNumber: true })}
            className="w-full p-2 border rounded"
          />
          <p className="text-red-500 text-sm">
            {errors.studyHours?.message}
          </p>
        </div>

        {/* 🔹 Scholarship */}
        <label className="flex items-center gap-2">
          <input type="checkbox" {...register("scholarship")} />
          Apply for Scholarship?
        </label>

        {/* 🔹 Conditional Fields */}
        {scholarship && (
          <div className="space-y-2">
            <div>
              <label className="block font-medium">
                Last Percentage
              </label>
              <input
                type="number"
                {...register("percentage", { valueAsNumber: true })}
                className="w-full p-2 border rounded"
              />
              <p className="text-red-500 text-sm">
                {errors.percentage?.message}
              </p>
            </div>

            <div>
              <label className="block font-medium">
                Achievements
              </label>
              <textarea
                {...register("achievements")}
                className="w-full p-2 border rounded"
              />
            </div>
          </div>
        )}

        {/* 🔹 Buttons */}
        <div className="flex justify-between mt-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Back
          </button>

          {/* ✅ TEMP: No disable to avoid blocking */}
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
}
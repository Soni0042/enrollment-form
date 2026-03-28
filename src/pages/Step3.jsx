// pages/Step3.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFormStore } from "../store/formStore";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step3Schema } from "../schemas/step3";

import { pinMap } from "../utils/pinMap";
import ProgressBar from "../components/ProgressBar";

export default function Step3() {
  const navigate = useNavigate();
  const { step2, step3, setData } = useFormStore();

  // ✅ FIXED Guard
  useEffect(() => {
    if (!step2) navigate("/step-2");
  }, [step2, navigate]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(step3Schema),
    mode: "onBlur",
    defaultValues: {
      pin: step3?.pin || "",
      state: step3?.state || "",
      city: step3?.city || "",
      address: step3?.address || "",
      guardianName: step3?.guardianName || "",
      guardianMobile: step3?.guardianMobile || "",
      plan: step3?.plan || "",
      paymentMode: step3?.paymentMode || "",
    },
  });

  const pin = watch("pin");

  // 🔥 PIN Auto Fill
  useEffect(() => {
    if (pin && pinMap[pin]) {
      setValue("state", pinMap[pin].state);
      setValue("city", pinMap[pin].city);
    }
  }, [pin, setValue]);

  const onSubmit = (data) => {
    console.log("STEP 3 DATA:", data);
    setData("step3", data);
    navigate("/review");
  };

  return (
    <div className="p-4 max-w-md mx-auto">

      <ProgressBar step={3} />

      <h2 className="text-xl font-bold mb-4">
        Address & Guardian Details
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Address */}
        <div className="border p-4 rounded shadow-sm">
          <h3 className="font-semibold mb-2">Address</h3>

          <input {...register("pin")} placeholder="PIN Code" className="w-full p-2 border rounded mb-2" />
          <p className="text-red-500 text-sm">{errors.pin?.message}</p>

          <input {...register("state")} placeholder="State" className="w-full p-2 border rounded mb-2" />
          <p className="text-red-500 text-sm">{errors.state?.message}</p>

          <input {...register("city")} placeholder="City" className="w-full p-2 border rounded mb-2" />
          <p className="text-red-500 text-sm">{errors.city?.message}</p>

          <textarea {...register("address")} placeholder="Full Address" className="w-full p-2 border rounded" />
          <p className="text-red-500 text-sm">{errors.address?.message}</p>
        </div>

        {/* Guardian */}
        <div className="border p-4 rounded shadow-sm">
          <h3 className="font-semibold mb-2">Guardian</h3>

          <input {...register("guardianName")} placeholder="Guardian Name" className="w-full p-2 border rounded mb-2" />
          <p className="text-red-500 text-sm">{errors.guardianName?.message}</p>

          <input {...register("guardianMobile")} placeholder="Guardian Mobile" className="w-full p-2 border rounded" />
          <p className="text-red-500 text-sm">{errors.guardianMobile?.message}</p>
        </div>

        {/* Payment */}
        <div className="border p-4 rounded shadow-sm">
          <h3 className="font-semibold mb-2">Payment</h3>

          <select {...register("plan")} className="w-full p-2 border rounded mb-2">
            <option value="">Select Plan</option>
            <option value="Quarterly">Quarterly</option>
            <option value="Half-Yearly">Half-Yearly</option>
            <option value="Annual">Annual</option>
          </select>
          <p className="text-red-500 text-sm">{errors.plan?.message}</p>

          <select {...register("paymentMode")} className="w-full p-2 border rounded">
            <option value="">Payment Mode</option>
            <option value="UPI">UPI</option>
            <option value="Card">Card</option>
            <option value="NetBanking">NetBanking</option>
          </select>
          <p className="text-red-500 text-sm">{errors.paymentMode?.message}</p>
        </div>

        {/* Buttons */}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => navigate("/step-2")}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Back
          </button>

          {/* ✅ Removed disabled for now */}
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
export default function ProgressBar({ step }) {
  const totalSteps = 4;
  const percentage = Math.round((step / totalSteps) * 100);

  return (
    <div className="mb-4">

      <div className="flex justify-between text-sm mb-1">
  <span>Step {step} of {totalSteps}</span>
  <span>{percentage}%</span>
</div>

      <div className="w-full bg-gray-300 h-2 rounded">
        <div
          className="bg-blue-500 h-2 rounded"
          style={{ width: `${percentage}%` }}
        />
      </div>

    </div>
  );
}
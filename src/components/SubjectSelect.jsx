// components/SubjectSelect.jsx

export default function SubjectSelect({ options, selected, setSelected }) {
  
  const toggle = (subject) => {
    if (selected.includes(subject)) {
      setSelected(selected.filter((s) => s !== subject));
    } else {
      setSelected([...selected, subject]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((sub) => (
        <button
          key={sub}
          type="button"
          onClick={() => toggle(sub)}
          className={`px-3 py-1 rounded-full border ${
            selected.includes(sub)
              ? "bg-blue-500 text-white"
              : "bg-gray-200"
          }`}
        >
          {sub}
        </button>
      ))}
    </div>
  );
}
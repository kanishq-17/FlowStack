export default function StepPersonal({ data, onChange }) {
  const fields = [
    { key: "name", label: "Full Name", type: "text", placeholder: "Arjun Mehta" },
    { key: "age", label: "Age", type: "number", placeholder: "27" },
    { key: "email", label: "Email", type: "email", placeholder: "arjun@gmail.com" },
    { key: "password", label: "Password", type: "password", placeholder: "••••••••" },
  ];

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-white">
          Let's get started 👋
        </h2>
        <p className="text-sm font-body text-gray-500 dark:text-gray-400 mt-1">
          Apna basic info bharo
        </p>
      </div>

      {fields.map((f) => (
        <div key={f.key}>
          <label className="block text-xs font-body font-medium text-gray-600 dark:text-gray-400 mb-1.5">
            {f.label}
          </label>
          <input
            type={f.type}
            placeholder={f.placeholder}
            value={data[f.key] || ""}
            onChange={(e) => onChange(f.key, e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border text-gray-900 dark:text-white font-body text-sm placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none focus:border-indigo dark:focus:border-indigo transition-colors"
          />
        </div>
      ))}
    </div>
  );
}

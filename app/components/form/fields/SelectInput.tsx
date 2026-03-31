"use client";
import { useField } from "formik";

const SelectInput = ({ label, options, ...props }: any) => {
  const [field, meta] = useField(props);

  return (
    <div className="mb-4">
      <label className="block mb-1">{label}</label>
      <select {...field} className="border p-2 w-full">
        <option value="">Select...</option>
        {options.map((opt: any) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {meta.touched && meta.error && (
        <p className="text-red-500 text-sm">{meta.error}</p>
      )}
    </div>
  );
};

export default SelectInput;

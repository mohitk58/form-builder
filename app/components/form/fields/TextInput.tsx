"use client";
import { useField } from "formik";

const TextInput = ({ label, ...props }: any) => {
  const [field, meta] = useField(props);

  return (
    <div className="mb-4">
      <label className="block mb-1">{label}</label>
      <input {...field} {...props} className="border p-2 w-full" />
      {meta.touched && meta.error && (
        <p className="text-red-500 text-sm">{meta.error}</p>
      )}
    </div>
  );
};

export default TextInput;

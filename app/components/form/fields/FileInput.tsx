"use client";
import { useState } from "react";
import { useFormikContext } from "formik";

const FileInput = ({ name, label }: any) => {
  const { setFieldValue } = useFormikContext<any>();
  const [preview, setPreview] = useState<string | null>(null);

  const handleChange = (e: any) => {
    const file = e.target.files[0];
    setFieldValue(name, file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="mb-4">
      <label className="block mb-1">{label}</label>
      <input type="file" onChange={handleChange} />

      {preview && (
        <img src={preview} alt="preview" className="mt-2 w-24 h-24" />
      )}
    </div>
  );
};

export default FileInput;

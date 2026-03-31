"use client";

import FormBuilder from "./components/form/formBuilder";
import { formConfig } from "./config/formConfig";

export default function Home() {
  return (
    <main className="w-100 p-6 flex-col justify-center items-center">
      <h1 className="text-xl mb-4 font-bold">Dynamic Form System</h1>
      <FormBuilder config={formConfig} />
    </main>
  );
}

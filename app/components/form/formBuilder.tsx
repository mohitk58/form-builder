"use client";

import { Formik, Form } from "formik";
import { buildValidationSchema } from "../../utils/validationBuilder";
import { FormField } from "../../config/formConfig";
import { FieldRenderer } from "./fieldRenderer";

const FormBuilder = ({ config }: { config: FormField[] }) => {
  const initialValues: Record<string, any> = {};

  config.forEach((field) => {
    initialValues[field.name] = "";
  });

  const validationSchema = buildValidationSchema(config);

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        console.log("Form Values:", values);
      }}
    >
      <Form className="max-w-md">
        {config.map((field) => FieldRenderer(field))}

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </Form>
    </Formik>
  );
};

export default FormBuilder;

import * as Yup from "yup";
import { FormField } from "../config/formConfig";

export const buildValidationSchema = (fields: FormField[]) => {
  const shape: Record<string, any> = {};

  fields.forEach((field) => {
    let validator = Yup.string();

    if (field.validation?.required) {
      validator = validator.required(`${field.label} is required`);
    }

    if (field.validation?.email) {
      validator = validator.email("Invalid email");
    }

    shape[field.name] = validator;
  });

  return Yup.object().shape(shape);
};

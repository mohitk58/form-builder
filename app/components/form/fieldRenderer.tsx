"use client";

import TextInput from "./fields/TextInput";
import SelectInput from "./fields/SelectInput";
import FileInput from "./fields/FileInput";
import { FormField } from "../../config/formConfig";

export const FieldRenderer = (field: FormField) => {
  switch (field.type) {
    case "text":
    case "email":
    case "password":
      return <TextInput key={field.name} {...field} name={field.name} />;

    case "select":
      return (
        <SelectInput
          key={field.name}
          name={field.name}
          label={field.label}
          options={field.options}
        />
      );

    case "file":
      return (
        <FileInput key={field.name} name={field.name} label={field.label} />
      );

    default:
      return null;
  }
};

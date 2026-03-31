export type FieldType = "text" | "email" | "password" | "select" | "file";

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: { label: string; value: string }[];
  validation?: {
    required?: boolean;
    email?: boolean;
  };
}

export const formConfig: FormField[] = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your name",
    validation: { required: true },
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Enter your email",
    validation: { required: true, email: true },
  },
  {
    name: "role",
    label: "Role",
    type: "select",
    options: [
      { label: "Frontend", value: "frontend" },
      { label: "Backend", value: "backend" },
    ],
    validation: { required: true },
  },
  {
    name: "profile",
    label: "Profile Image",
    type: "file",
  },
];

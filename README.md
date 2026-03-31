# 🚀 Dynamic Form Builder (Next.js)

A scalable, config-driven form system built with Next.js, Formik, and Yup.
This project demonstrates how to build dynamic, reusable, and production-ready forms using modern frontend architecture.

# ✨ Features

    ⚡ Config-driven form generation
    🧩 Reusable field components
    🧪 Dynamic validation with Yup
    📁 File upload with preview
    🏗️ Scalable architecture
    🔁 Easily extendable
    🧠 TypeScript support
    🧠 Architecture

    `Form Config (Schema)
            ↓
    Form Builder Engine
            ↓
    Field Renderer
            ↓
    Reusable Components
            ↓
    Validation Layer (Yup)`

# 📂 Project Structure

````src/
  app/
    page.tsx
  components/
    form/
      FormBuilder.tsx
      FieldRenderer.tsx
      fields/
        TextInput.tsx
        SelectInput.tsx
        FileInput.tsx
  config/
    formConfig.ts
  utils/
    validationBuilder.ts```

# 🛠️ Tech Stack

Next.js (App Router)
React
TypeScript
Formik
Yup
Tailwind CSS (optional)


# 📦 Installation & Setup
git clone https://github.com/your-username/dynamic-form-builder.git
cd dynamic-form-builder
npm install
npm run dev

# Open 👉 http://localhost:3000

# ⚙️ How It Works
1️⃣ Define Form Schema

```export const formConfig = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    validation: { required: true },
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    validation: { required: true, email: true },
  },
];```


2️⃣ Auto Render Form

The system dynamically renders fields using:

FieldRenderer
Reusable components
Formik
3️⃣ Dynamic Validation

Validation schema is generated automatically:

buildValidationSchema(formConfig);
🖼️ Supported Fields
Text Input
Email Input
Password Input
Select Dropdown
File Upload (with preview)


# 🚀 Extending the System

You can easily:

➕ Add new field types (checkbox, date picker, etc.)
🧾 Create multi-step forms
🔗 Integrate APIs
💾 Save form schema to backend
🎨 Add UI libraries (MUI, Chakra, etc.)
💡 Use Cases
SaaS Form Builders
Admin Panels
CMS Systems
Survey & Feedback Forms
📸 Demo (Optional)

Add screenshots or GIF here

🧑‍💻 Author

Mohit Kumar
Frontend Developer (React | Next.js | TypeScript)

⭐ Show Your Support

If you like this project, please ⭐ the repo!
````

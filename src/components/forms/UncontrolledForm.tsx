import { useRef, useState } from 'react';
import { useFormsStore } from '../../store/useFormsStore';
import { formSchema } from '../../schema/formSchema';
import { getPasswordStrength } from '../../utils/passwordStrength';
import FormField from './FormField';
import PasswordStrength from './PasswordStrength';

const UncontrolledForm = ({ onClose }: { onClose: () => void }) => {
  const nameRef = useRef<HTMLInputElement>(null);
  const ageRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const genderRef = useRef<HTMLSelectElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmPasswordRef = useRef<HTMLInputElement>(null);
  const countryRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLInputElement>(null);
  const termsRef = useRef<HTMLInputElement>(null);

  const { addSubmission, markAsOld, countries } = useFormsStore();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [strength, setStrength] = useState({
    hasNumber: false,
    hasUppercase: false,
    hasLowercase: false,
    hasSpecial: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const file = imageRef.current?.files?.[0];
    const raw = {
      name: nameRef.current?.value ?? '',
      age: Number(ageRef.current?.value),
      email: emailRef.current?.value ?? '',
      gender: genderRef.current?.value ?? '',
      password: passwordRef.current?.value ?? '',
      confirmPassword: confirmPasswordRef.current?.value ?? '',
      country: countryRef.current?.value ?? '',
      image: file as File,
      terms: termsRef.current?.checked ?? false,
    };

    const schema = formSchema(countries);
    const result = schema.safeParse(raw);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        const field = err.path[0] as string;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const id = crypto.randomUUID();
      addSubmission({
        id,
        name: result.data.name,
        age: result.data.age,
        email: result.data.email,
        gender: result.data.gender,
        password: result.data.password,
        country: result.data.country,
        terms: result.data.terms,
        imageBase64: reader.result as string,
        isNew: true,
      });
      setTimeout(() => markAsOld(id), 3000);
      onClose();
    };
    reader.readAsDataURL(file!);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 p-6 bg-white rounded-xl shadow-sm border border-slate-100 max-w-md mx-auto"
    >
      <h2 className="text-2xl font-bold text-slate-800 tracking-tight border-b border-slate-100 pb-3">
        Uncontrolled Form
      </h2>

      <FormField label="Name" htmlFor="name" error={errors.name}>
        <input
          id="name"
          type="text"
          ref={nameRef}
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
      </FormField>

      <FormField label="Age" htmlFor="age" error={errors.age}>
        <input
          id="age"
          type="number"
          ref={ageRef}
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
      </FormField>

      <FormField label="Email" htmlFor="email" error={errors.email}>
        <input
          id="email"
          type="text"
          ref={emailRef}
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
      </FormField>

      <FormField label="Gender" htmlFor="gender" error={errors.gender}>
        <select
          id="gender"
          ref={genderRef}
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm cursor-pointer"
        >
          <option value="">Select...</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </FormField>

      <FormField label="Password" htmlFor="password" error={errors.password}>
        <input
          id="password"
          type="password"
          onChange={(e) => setStrength(getPasswordStrength(e.target.value))}
          ref={passwordRef}
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
        <PasswordStrength strength={strength} />
      </FormField>

      <FormField
        label="Confirm Password"
        htmlFor="confirmPassword"
        error={errors.confirmPassword}
      >
        <input
          id="confirmPassword"
          type="password"
          ref={confirmPasswordRef}
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
      </FormField>

      <FormField label="Country" htmlFor="country" error={errors.country}>
        <input
          id="country"
          type="text"
          ref={countryRef}
          list="countries-list"
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
        <datalist id="countries-list">
          {countries.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </FormField>

      <FormField
        label="Profile Image (PNG/JPEG, max 5MB)"
        htmlFor="image"
        error={errors.image}
      >
        <input
          id="image"
          type="file"
          accept="image/png,image/jpeg"
          ref={imageRef}
          className="border border-slate-300 rounded-lg p-2 text-sm text-slate-500 bg-slate-50 file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer transition-all"
        />
      </FormField>

      <FormField
        label="I accept the terms and conditions"
        htmlFor="terms"
        error={errors.terms}
        row
      >
        <input
          id="terms"
          type="checkbox"
          ref={termsRef}
          className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 cursor-pointer"
        />
      </FormField>

      <button
        type="submit"
        className="bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium text-sm hover:bg-blue-700 active:bg-blue-800 shadow-sm transition-all duration-150 mt-2"
      >
        Submit
      </button>
    </form>
  );
};

export default UncontrolledForm;

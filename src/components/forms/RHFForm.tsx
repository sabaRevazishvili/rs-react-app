import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFormsStore } from '../../store/useFormsStore';
import { formSchema, type FormData } from '../../schema/formSchema';
import { getPasswordStrength } from '../../utils/passwordStrength';
import FormField from './FormField';
import PasswordStrength from './PasswordStrength';

const RHFForm = ({ onClose }: { onClose: () => void }) => {
  const { addSubmission, markAsOld, countries } = useFormsStore();
  const schema = formSchema(countries);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
  });

  const password = useWatch({ control, name: 'password' });
  const strength = getPasswordStrength(password ?? '');

  const onSubmit = (data: FormData) => {
    const file = data.image as File;
    const reader = new FileReader();
    reader.onload = () => {
      const id = crypto.randomUUID();
      addSubmission({
        id,
        name: data.name,
        age: data.age,
        email: data.email,
        gender: data.gender,
        password: data.password,
        country: data.country,
        terms: data.terms,
        imageBase64: reader.result as string,
        isNew: true,
      });
      setTimeout(() => markAsOld(id), 3000);
      onClose();
    };
    reader.readAsDataURL(file);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 p-6 bg-white rounded-xl shadow-sm border border-slate-100 max-w-md mx-auto"
    >
      <h2 className="text-2xl font-bold text-slate-800 tracking-tight border-b border-slate-100 pb-3">
        RHF Form
      </h2>

      <FormField label="Name" htmlFor="rhf-name" error={errors.name?.message}>
        <input
          id="rhf-name"
          type="text"
          {...register('name')}
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
      </FormField>

      <FormField label="Age" htmlFor="rhf-age" error={errors.age?.message}>
        <input
          id="rhf-age"
          type="number"
          {...register('age')}
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
      </FormField>

      <FormField
        label="Email"
        htmlFor="rhf-email"
        error={errors.email?.message}
      >
        <input
          id="rhf-email"
          type="text"
          {...register('email')}
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
      </FormField>

      <FormField
        label="Gender"
        htmlFor="rhf-gender"
        error={errors.gender?.message}
      >
        <select
          id="rhf-gender"
          {...register('gender')}
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm cursor-pointer"
        >
          <option value="">Select...</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </FormField>

      <FormField
        label="Password"
        htmlFor="rhf-password"
        error={errors.password?.message}
      >
        <input
          id="rhf-password"
          type="password"
          {...register('password')}
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
        <PasswordStrength strength={strength} />
      </FormField>

      <FormField
        label="Confirm Password"
        htmlFor="rhf-confirmPassword"
        error={errors.confirmPassword?.message}
      >
        <input
          id="rhf-confirmPassword"
          type="password"
          {...register('confirmPassword')}
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
      </FormField>

      <FormField
        label="Country"
        htmlFor="rhf-country"
        error={errors.country?.message}
      >
        <input
          id="rhf-country"
          type="text"
          {...register('country')}
          list="rhf-countries-list"
          className="border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
        <datalist id="rhf-countries-list">
          {countries.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </FormField>

      <FormField
        label="Profile Image (PNG/JPEG, max 5MB)"
        htmlFor="rhf-image"
        error={errors.image?.message as string}
      >
        <input
          id="rhf-image"
          type="file"
          accept="image/png,image/jpeg"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) setValue('image', file, { shouldValidate: true });
          }}
          className="border border-slate-300 rounded-lg p-2 text-sm text-slate-500 bg-slate-50 file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer transition-all"
        />
      </FormField>

      <FormField
        label="I accept the terms and conditions"
        htmlFor="rhf-terms"
        error={errors.terms?.message}
        row
      >
        <input
          id="rhf-terms"
          type="checkbox"
          {...register('terms')}
          className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 cursor-pointer"
        />
      </FormField>

      <button
        type="submit"
        disabled={!isValid}
        className="bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium text-sm hover:bg-blue-700 active:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm transition-all duration-150 mt-2"
      >
        Submit
      </button>
    </form>
  );
};

export default RHFForm;

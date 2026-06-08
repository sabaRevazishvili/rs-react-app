import { z } from 'zod';

export type FormData = {
  name: string;
  age: number;
  email: string;
  gender: string;
  terms: boolean;
  password: string;
  confirmPassword: string;
  country: string;
  image: File;
};

export const formSchema = (countries: string[]) =>
  z
    .object({
      name: z
        .string()
        .min(1, 'Required')
        .refine(
          (val) => val.length > 0 && val[0] === val[0].toUpperCase(),
          'First letter must be uppercase'
        ),
      age: z.coerce.number().min(0, 'Must be positive'),
      email: z.string().refine((val) => {
        const parts = val.split('@');
        if (parts.length !== 2) return false;
        const [local, domain] = parts;
        if (!local) return false;
        if (!domain.includes('.')) return false;
        return true;
      }, 'Invalid email'),
      gender: z.string().min(1, 'Required'),
      terms: z
        .boolean()
        .refine((val) => val === true, { message: 'Must accept terms' }),
      password: z.string().min(1, 'Required'),
      confirmPassword: z.string().min(1, 'Required'),
      country: z
        .string()
        .min(1, 'Required')
        .refine((val) => countries.includes(val), 'Must be a valid country'),
      image: z
        .instanceof(File)
        .refine(
          (file) => ['image/png', 'image/jpeg'].includes(file.type),
          'Only PNG or JPEG'
        )
        .refine(
          (file) => /\.(png|jpe?g)$/i.test(file.name),
          'Only PNG or JPEG files'
        )
        .refine((file) => file.size <= 5 * 1024 * 1024, 'Max 5MB'),
    })
    .superRefine((data, ctx) => {
      if (data.password !== data.confirmPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Passwords do not match',
          path: ['confirmPassword'],
        });
      }
    });

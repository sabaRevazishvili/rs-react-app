import { describe, it, expect } from 'vitest';
import { formSchema } from '../schema/formSchema';

const countries = ['Georgia', 'Germany', 'France'];
const schema = formSchema(countries);

const validFile = new File(['hello'], 'photo.png', { type: 'image/png' });

const validData = {
  name: 'John',
  age: 25,
  email: 'john@example.com',
  gender: 'male',
  terms: true,
  password: 'secret',
  confirmPassword: 'secret',
  country: 'Georgia',
  image: validFile,
};

describe('formSchema', () => {
  it('passes with valid data', () => {
    expect(schema.safeParse(validData).success).toBe(true);
  });

  it('fails when name starts with lowercase', () => {
    const result = schema.safeParse({ ...validData, name: 'john' });
    expect(result.success).toBe(false);
  });

  it('fails with invalid email', () => {
    const result = schema.safeParse({ ...validData, email: 'notanemail' });
    expect(result.success).toBe(false);
  });

  it('fails when passwords do not match', () => {
    const result = schema.safeParse({ ...validData, confirmPassword: 'other' });
    expect(result.success).toBe(false);
  });

  it('fails when country not in list', () => {
    const result = schema.safeParse({ ...validData, country: 'Narnia' });
    expect(result.success).toBe(false);
  });

  it('fails when terms is false', () => {
    const result = schema.safeParse({ ...validData, terms: false });
    expect(result.success).toBe(false);
  });

  it('fails when age is negative', () => {
    const result = schema.safeParse({ ...validData, age: -1 });
    expect(result.success).toBe(false);
  });

  it('fails with wrong image type', () => {
    const badFile = new File(['x'], 'file.gif', { type: 'image/gif' });
    const result = schema.safeParse({ ...validData, image: badFile });
    expect(result.success).toBe(false);
  });
});

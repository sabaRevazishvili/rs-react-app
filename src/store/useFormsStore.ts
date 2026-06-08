import { create } from 'zustand';
import { COUNTRIES } from '../constants/countries';

export interface Submission {
  id: string;
  name: string;
  age: number;
  email: string;
  gender: string;
  password: string;
  country: string;
  terms: boolean;
  imageBase64: string;
  isNew: boolean;
}

interface FormsStore {
  submissions: Submission[];
  countries: string[];
  addSubmission: (submission: Submission) => void;
  markAsOld: (id: string) => void;
}

export const useFormsStore = create<FormsStore>((set) => ({
  submissions: [],
  countries: COUNTRIES,

  addSubmission: (submission) =>
    set((state) => ({
      submissions: [submission, ...state.submissions],
    })),
  markAsOld: (id) =>
    set((state) => ({
      submissions: state.submissions.map((s) =>
        s.id === id ? { ...s, isNew: false } : s
      ),
    })),
}));

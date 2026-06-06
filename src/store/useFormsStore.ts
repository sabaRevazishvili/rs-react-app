import { create } from 'zustand';
import { type FormData } from '../schema/formSchema';
import { COUNTRIES } from '../constants/countries';

export interface Submission extends Omit<
  FormData,
  'image' | 'confirmPassword'
> {
  id: string;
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

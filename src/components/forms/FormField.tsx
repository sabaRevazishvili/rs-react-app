import { type ReactNode } from 'react';

type FormFieldProps = {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
  row?: boolean;
};

const FormField = ({
  label,
  htmlFor,
  error,
  children,
  row = false,
}: FormFieldProps) => {
  if (row) {
    return (
      <div className="flex flex-col gap-1.5 group">
        <div className="flex items-center gap-3 cursor-pointer">
          {children}
          <label
            htmlFor={htmlFor}
            className="text-sm font-medium text-slate-700 cursor-pointer select-none group-hover:text-slate-900 transition-colors"
          >
            {label}
          </label>
        </div>
        {error && (
          <p className="text-rose-500 text-xs font-medium tracking-wide animate-fade-in pl-7">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-sm font-semibold text-slate-700 tracking-wide"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="text-rose-500 text-xs font-medium tracking-wide animate-fade-in">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormField;

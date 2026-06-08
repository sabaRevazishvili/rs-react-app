type StrengthResult = {
  hasNumber: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasSpecial: boolean;
};

const PasswordStrength = ({ strength }: { strength: StrengthResult }) => (
  <div className="flex gap-2 flex-wrap mt-2 text-xs font-medium tracking-wide">
    <span
      className={
        strength.hasNumber
          ? 'text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 transition-all'
          : 'text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100'
      }
    >
      Has number
    </span>
    <span
      className={
        strength.hasUppercase
          ? 'text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 transition-all'
          : 'text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100'
      }
    >
      Uppercase
    </span>
    <span
      className={
        strength.hasLowercase
          ? 'text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 transition-all'
          : 'text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100'
      }
    >
      Lowercase
    </span>
    <span
      className={
        strength.hasSpecial
          ? 'text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 transition-all'
          : 'text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100'
      }
    >
      Special char
    </span>
  </div>
);

export default PasswordStrength;

import { type Submission } from '../store/useFormsStore';

const FormCard = ({ submission }: { submission: Submission }) => {
  return (
    <div
      className={`rounded-2xl p-5 border-2 transition-all duration-500 shadow-sm hover:shadow-md ${
        submission.isNew
          ? 'border-blue-500/70 bg-blue-50/70 dark:bg-blue-950/40 shadow-blue-500/10 scale-[1.02] ring-1 ring-blue-400/20'
          : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
      }`}
    >
      {submission.imageBase64 && (
        <img
          src={submission.imageBase64}
          alt={submission.name}
          className="w-full h-36 object-cover rounded-xl mb-4 border border-zinc-200/50 dark:border-zinc-800/50 shadow-inner"
        />
      )}
      <h3 className="font-bold text-zinc-800 dark:text-zinc-100 text-lg tracking-tight mb-1">
        {submission.name}
      </h3>
      <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 truncate mb-3">
        {submission.email}
      </p>

      <div className="space-y-1 border-t border-zinc-100 dark:border-zinc-800/60 pt-2.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 tracking-wide">
        <p className="flex justify-between">
          <span>Age:</span>{' '}
          <span className="text-zinc-900 dark:text-zinc-200 font-semibold">
            {submission.age}
          </span>
        </p>
        <p className="flex justify-between">
          <span>Gender:</span>{' '}
          <span className="text-zinc-900 dark:text-zinc-200 font-semibold capitalize">
            {submission.gender}
          </span>
        </p>
        <p className="flex justify-between">
          <span>Country:</span>{' '}
          <span className="text-zinc-900 dark:text-zinc-200 font-semibold">
            {submission.country}
          </span>
        </p>
      </div>
    </div>
  );
};

export default FormCard;

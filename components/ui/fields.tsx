/** Underline form fields in the observatory register: visible mono labels, hairline rules. */

interface FieldShellProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

function FieldShell({ id, label, error, children }: FieldShellProps) {
  return (
    <div className="group">
      <label htmlFor={id} className="obs-label text-gray-warm block">
        {label}
      </label>
      {children}
      <span
        aria-hidden="true"
        className={`block h-px w-full transition-colors duration-300 ${
          error ? "bg-signal" : "bg-gray-deep group-focus-within:bg-cream"
        }`}
      />
      <p
        id={`${id}-error`}
        className="obs-micro text-signal-text mt-1.5 min-h-4 normal-case"
      >
        {error}
      </p>
    </div>
  );
}

const inputClass =
  "text-body block w-full bg-transparent pt-3 pb-2 text-cream outline-none placeholder:text-gray-deep";

interface UnderlineInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "className"
> {
  id: string;
  label: string;
  error?: string;
}

export function UnderlineInput({
  id,
  label,
  error,
  ...rest
}: UnderlineInputProps) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <input
        id={id}
        className={inputClass}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
    </FieldShell>
  );
}

interface UnderlineTextareaProps extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  "className"
> {
  id: string;
  label: string;
  error?: string;
}

export function UnderlineTextarea({
  id,
  label,
  error,
  ...rest
}: UnderlineTextareaProps) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <textarea
        id={id}
        className={`${inputClass} resize-none`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
    </FieldShell>
  );
}

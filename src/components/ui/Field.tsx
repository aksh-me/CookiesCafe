import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

const base =
  "block w-full rounded-xl border border-chocolate/20 bg-white/70 px-4 py-3 text-sm text-espresso placeholder:text-cocoa/60 transition-colors focus:border-caramel focus:outline-none";

type Common = { label: string; error?: string };

function Wrap({ label, error, children, htmlFor }: Common & { children: React.ReactNode; htmlFor: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="eyebrow mb-2 block text-chocolate/80">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-berry" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  label,
  error,
  id,
  ...rest
}: Common & InputHTMLAttributes<HTMLInputElement> & { id: string }) {
  return (
    <Wrap label={label} error={error} htmlFor={id}>
      <input id={id} className={`${base} ${error ? "border-berry" : ""}`} {...rest} />
    </Wrap>
  );
}

export function SelectField({
  label,
  error,
  id,
  children,
  ...rest
}: Common & SelectHTMLAttributes<HTMLSelectElement> & { id: string }) {
  return (
    <Wrap label={label} error={error} htmlFor={id}>
      <select id={id} className={`${base} ${error ? "border-berry" : ""}`} {...rest}>
        {children}
      </select>
    </Wrap>
  );
}

export function TextAreaField({
  label,
  error,
  id,
  ...rest
}: Common & TextareaHTMLAttributes<HTMLTextAreaElement> & { id: string }) {
  return (
    <Wrap label={label} error={error} htmlFor={id}>
      <textarea id={id} rows={4} className={`${base} resize-y ${error ? "border-berry" : ""}`} {...rest} />
    </Wrap>
  );
}

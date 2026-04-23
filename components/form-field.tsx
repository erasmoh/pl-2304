import { useId } from "react";
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

type FieldType =
  | "text"
  | "email"
  | "tel"
  | "url"
  | "password"
  | "number"
  | "date"
  | "time"
  | "datetime-local"
  | "search"
  | "textarea"
  | "select";

type DefaultValue = string | number | readonly string[];

type BaseProps = {
  label: string;
  name: string;
  type?: FieldType;
  error?: string;
  defaultValue?: DefaultValue;
  required?: boolean;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
  hint?: string;
  children?: ReactNode;
};

type InputExtraProps = Pick<
  InputHTMLAttributes<HTMLInputElement>,
  | "autoComplete"
  | "autoFocus"
  | "inputMode"
  | "max"
  | "maxLength"
  | "min"
  | "minLength"
  | "pattern"
  | "readOnly"
  | "step"
>;

type TextareaExtraProps = Pick<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "autoComplete" | "autoFocus" | "maxLength" | "minLength" | "readOnly" | "rows"
>;

type SelectExtraProps = Pick<
  SelectHTMLAttributes<HTMLSelectElement>,
  "autoComplete" | "autoFocus" | "multiple" | "size"
>;

export type FormFieldProps = BaseProps & InputExtraProps & TextareaExtraProps & SelectExtraProps;

function cn(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

const controlBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-base text-platzi-dark placeholder:text-neutral-airbnb-muted shadow-sm transition-[border-color,box-shadow] focus:outline-none focus:ring-2 focus:ring-platzi-green focus:border-transparent disabled:cursor-not-allowed disabled:opacity-60";

export function FormField(props: FormFieldProps) {
  const {
    label,
    name,
    type = "text",
    error,
    defaultValue,
    required,
    placeholder,
    disabled,
    id: idProp,
    className,
    hint,
    children,
    // extras (split per control below)
    autoComplete,
    autoFocus,
    readOnly,
    // input-only
    inputMode,
    max,
    maxLength,
    min,
    minLength,
    pattern,
    step,
    // textarea-only
    rows,
    // select-only
    multiple,
    size,
  } = props;

  const autoId = useId();
  const id = idProp ?? `field-${name}-${autoId}`;
  const errorId = `${id}-error`;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy = [hintId, error ? errorId : undefined].filter(Boolean).join(" ") || undefined;
  const invalid = Boolean(error);

  const controlClasses = cn(
    controlBase,
    invalid
      ? "border-red-500 focus:ring-red-500"
      : "border-neutral-airbnb-border",
  );

  const commonA11y = {
    id,
    name,
    required,
    disabled,
    "aria-invalid": invalid || undefined,
    "aria-describedby": describedBy,
    className: controlClasses,
  } as const;

  let control: ReactNode;
  if (type === "textarea") {
    control = (
      <textarea
        {...commonA11y}
        defaultValue={defaultValue}
        placeholder={placeholder}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        readOnly={readOnly}
        rows={rows ?? 4}
        maxLength={maxLength}
        minLength={minLength}
      />
    );
  } else if (type === "select") {
    control = (
      <select
        {...commonA11y}
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        multiple={multiple}
        size={size}
      >
        {children}
      </select>
    );
  } else {
    control = (
      <input
        {...commonA11y}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        readOnly={readOnly}
        inputMode={inputMode}
        min={min}
        max={max}
        minLength={minLength}
        maxLength={maxLength}
        pattern={pattern}
        step={step}
      />
    );
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-platzi-dark">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-red-500">
            *
          </span>
        ) : null}
      </label>
      {hint ? (
        <p id={hintId} className="text-sm text-neutral-airbnb-muted">
          {hint}
        </p>
      ) : null}
      {control}
      {error ? (
        <p id={errorId} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default FormField;

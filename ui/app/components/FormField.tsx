// shared styles for form elements
const inputClass =
  "w-full px-3 py-2 bg-dark-4 border border-dark-10 rounded text-sm focus:outline-none focus:border-accent-text";
const labelClass = "block text-sm text-accent-text mb-1";

interface FormInputProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
}

/**
 * labeled text input for forms.
 * used throughout employee and payroll dialogs.
 */
export function FormInput({
  label,
  name,
  type = "text",
  required,
  defaultValue,
}: FormInputProps) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      <input
        defaultValue={defaultValue}
        type={type}
        name={name}
        className={inputClass}
        required={required}
      />
    </div>
  );
}

interface FormSelectProps {
  label: string;
  name: string;
  options: string[];
  defaultValue?: string;
}

/**
 * labeled select dropdown for forms.
 * renders options from a string array.
 */
export function FormSelect({
  label,
  name,
  options,
  defaultValue,
}: FormSelectProps) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      <select defaultValue={defaultValue} name={name} className={inputClass}>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

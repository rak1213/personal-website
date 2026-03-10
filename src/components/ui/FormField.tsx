'use client';

import { cn } from '@/lib/utils';

interface FormFieldProps {
  label: string;
  name: string;
  type?: 'text' | 'email' | 'textarea';
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  placeholder?: string;
}

export default function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  placeholder,
}: FormFieldProps) {
  const inputClasses = cn(
    'w-full bg-background-secondary border rounded-lg px-4 py-3 text-text-primary',
    'placeholder:text-text-muted focus:outline-none focus:ring-2 transition-all duration-300',
    error
      ? 'border-accent-red/50 focus:ring-accent-red/30'
      : 'border-white/[0.08] focus:border-accent-cyan/30 focus:ring-accent-cyan/20'
  );

  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="block text-sm font-medium text-text-secondary">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          rows={5}
          className={cn(inputClasses, 'resize-none')}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          className={inputClasses}
        />
      )}
      {error && (
        <p className="text-xs text-accent-red mt-1">{error}</p>
      )}
    </div>
  );
}

'use client';

import { useState, useCallback } from 'react';
import { contactSchema, type ContactFormData } from '@/schemas/contact';
import { ZodError } from 'zod';

interface FormState {
  values: ContactFormData;
  errors: Partial<Record<keyof ContactFormData, string>>;
  isSubmitting: boolean;
  isSuccess: boolean;
  serverError: string | null;
}

const initialValues: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function useContactForm() {
  const [state, setState] = useState<FormState>({
    values: initialValues,
    errors: {},
    isSubmitting: false,
    isSuccess: false,
    serverError: null,
  });

  const setFieldValue = useCallback((field: keyof ContactFormData, value: string) => {
    setState((prev) => ({
      ...prev,
      values: { ...prev.values, [field]: value },
      errors: { ...prev.errors, [field]: undefined },
      serverError: null,
    }));
  }, []);

  const validateField = useCallback((field: keyof ContactFormData) => {
    try {
      const fieldSchema = contactSchema.shape[field];
      fieldSchema.parse(state.values[field]);
      setState((prev) => ({
        ...prev,
        errors: { ...prev.errors, [field]: undefined },
      }));
    } catch (error) {
      if (error instanceof ZodError) {
        setState((prev) => ({
          ...prev,
          errors: { ...prev.errors, [field]: error.errors[0]?.message },
        }));
      }
    }
  }, [state.values]);

  const submit = useCallback(async () => {
    try {
      const validated = contactSchema.parse(state.values);
      setState((prev) => ({ ...prev, isSubmitting: true, errors: {}, serverError: null }));

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setState((prev) => ({
          ...prev,
          isSubmitting: false,
          serverError: result.error?.message || 'Something went wrong. Please try again.',
          errors: result.error?.details || {},
        }));
        return;
      }

      setState({
        values: initialValues,
        errors: {},
        isSubmitting: false,
        isSuccess: true,
        serverError: null,
      });

      setTimeout(() => {
        setState((prev) => ({ ...prev, isSuccess: false }));
      }, 5000);
    } catch (error) {
      if (error instanceof ZodError) {
        const fieldErrors: Partial<Record<keyof ContactFormData, string>> = {};
        error.errors.forEach((err) => {
          const field = err.path[0] as keyof ContactFormData;
          if (!fieldErrors[field]) fieldErrors[field] = err.message;
        });
        setState((prev) => ({ ...prev, errors: fieldErrors }));
      } else {
        setState((prev) => ({
          ...prev,
          isSubmitting: false,
          serverError: 'Something went wrong. Please try again.',
        }));
      }
    }
  }, [state.values]);

  return {
    ...state,
    setFieldValue,
    validateField,
    submit,
  };
}

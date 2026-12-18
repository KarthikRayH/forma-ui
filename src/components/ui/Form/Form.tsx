"use client";
import * as React from "react";
import {
  FormProvider,
  useForm,
  type FieldValues,
  type UseFormReturn,
  type SubmitHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ZodType } from "zod";
export function useSchemaForm<T extends FieldValues>(schema: ZodType<T>) {
  return useForm<T>({ resolver: zodResolver(schema) });
}
export interface FormProps<T extends FieldValues> extends Omit<
  React.FormHTMLAttributes<HTMLFormElement>,
  "onSubmit"
> {
  methods: UseFormReturn<T>;
  onSubmit: SubmitHandler<T>;
}
/** Provide form context for registered fields and schema validation. */
export const Form = React.forwardRef(function Form<T extends FieldValues>(
  { methods, onSubmit, ...props }: FormProps<T>,
  ref: React.ForwardedRef<HTMLFormElement>,
) {
  return (
    <FormProvider {...methods}>
      <form
        noValidate
        {...props}
        ref={ref}
        onSubmit={methods.handleSubmit(onSubmit)}
      />
    </FormProvider>
  );
}) as <T extends FieldValues>(
  props: FormProps<T> & React.RefAttributes<HTMLFormElement>,
) => React.ReactElement;

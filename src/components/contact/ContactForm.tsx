"use client";

import { actions } from "astro:actions";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast, Toaster } from "sonner";
import {
  FiUser,
  FiPhone,
  FiMail,
  FiMessageCircle,
  FiBriefcase,
  FiStar,
  FiDollarSign,
  FiGrid,
  FiSend,
  FiLoader,
  FiCheck,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import {
  contactSchema,
  type ContactFormData,
  SERVICE_OPTIONS,
  BUDGET_OPTIONS,
  BRANCH_OPTIONS,
} from "./contact.schema";
import type {
  CheckboxGroupFieldProps,
  FieldWrapperProps,
  InputFieldProps,
  SelectFieldProps,
  TextareaFieldProps,
} from "./formTypes";

function FieldWrapper({
  label,
  fieldId,
  required,
  error,
  icon: Icon,
  children,
}: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={fieldId}
        className="flex items-center gap-2 text-sm font-medium text-ink"
      >
        {Icon && (
          <Icon size={14} className="shrink-0 text-sub" aria-hidden="true" />
        )}
        {label}
        {required && (
          <span className="text-strategic" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${fieldId}-error`}
          role="alert"
          className="text-sm font-medium text-red-700 dark:text-red-300"
        >
          {error}
        </p>
      )}
    </div>
  );
}

const inputBase =
  "min-h-12 w-full rounded-xl border border-ink/45 bg-canvas px-4 py-3 text-base text-ink " +
  "placeholder:text-muted transition-[border-color,box-shadow] duration-200 outline-none " +
  "focus:border-senal focus:ring-3 focus:ring-senal/30 " +
  "disabled:pointer-events-none disabled:opacity-60";

const inputError = "border-red-600 focus:border-red-600 focus:ring-red-600/25";

const errorProps = (fieldId: string, error?: string) => ({
  "aria-invalid": Boolean(error),
  "aria-describedby": error ? `${fieldId}-error` : undefined,
});

function InputField({
  label,
  fieldId,
  required,
  icon,
  error,
  className,
  ...rest
}: InputFieldProps) {
  return (
    <FieldWrapper
      label={label}
      fieldId={fieldId}
      required={required}
      icon={icon}
      error={error}
    >
      <input
        id={fieldId}
        {...errorProps(fieldId, error)}
        className={`${inputBase} ${error ? inputError : ""} ${className ?? ""}`}
        {...rest}
      />
    </FieldWrapper>
  );
}

function SelectField({
  label,
  fieldId,
  required,
  icon,
  error,
  placeholder,
  options,
  className,
  ...rest
}: SelectFieldProps) {
  return (
    <FieldWrapper
      label={label}
      fieldId={fieldId}
      required={required}
      icon={icon}
      error={error}
    >
      <select
        id={fieldId}
        {...errorProps(fieldId, error)}
        className={`${inputBase} cursor-pointer appearance-none ${error ? inputError : ""} ${className ?? ""}`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke-width='1.5' stroke='%235b86ff'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='m19.5 8.25-7.5 7.5-7.5-7.5' /%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
          backgroundSize: "16px",
          paddingRight: "40px",
        }}
        {...rest}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}

function TextareaField({
  label,
  fieldId,
  required,
  icon,
  error,
  className,
  ...rest
}: TextareaFieldProps) {
  return (
    <FieldWrapper
      label={label}
      fieldId={fieldId}
      required={required}
      icon={icon}
      error={error}
    >
      <textarea
        id={fieldId}
        {...errorProps(fieldId, error)}
        rows={3}
        className={`${inputBase} resize-none ${error ? inputError : ""} ${className ?? ""}`}
        {...rest}
      />
    </FieldWrapper>
  );
}

function CheckboxGroupField({
  legend,
  hint,
  fieldId,
  name,
  required,
  icon: Icon,
  error,
  options,
  value,
  onChange,
  onBlur,
  inputRef,
  disabled,
}: CheckboxGroupFieldProps) {
  const selected = new Set(value);
  const allSelected = options.length > 0 && selected.size === options.length;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;

  // Keep the options' declared order so the payload is stable.
  const toggle = (optionValue: string) => {
    const next = new Set(selected);
    if (next.has(optionValue)) next.delete(optionValue);
    else next.add(optionValue);
    onChange(options.filter((o) => next.has(o.value)).map((o) => o.value));
  };

  const toggleAll = () => {
    onChange(allSelected ? [] : options.map((o) => o.value));
  };

  return (
    <fieldset
      className="flex min-w-0 flex-col gap-2.5"
      aria-describedby={error ? `${hintId} ${errorId}` : hintId}
      disabled={disabled}
    >
      <legend className="mb-1.5 flex items-center gap-2 text-sm font-medium text-ink">
        {Icon && (
          <Icon size={14} className="shrink-0 text-sub" aria-hidden="true" />
        )}
        {legend}
        {required && (
          <span className="text-strategic" aria-hidden="true">
            *
          </span>
        )}
      </legend>

      <div className="-mt-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
        <button
          type="button"
          onClick={toggleAll}
          aria-pressed={allSelected}
          className="cursor-pointer rounded-md text-sm font-medium text-sub underline decoration-1 underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-strategic"
        >
          {allSelected ? "Quitar selección" : "Seleccionar todo"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((opt, index) => {
          const optionId = `${fieldId}-${opt.value}`;
          const checked = selected.has(opt.value);
          return (
            <label
              key={opt.value}
              htmlFor={optionId}
              className={
                "group relative flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border bg-canvas px-4 py-3 text-base text-ink " +
                "transition-[border-color,background-color,box-shadow] duration-200 " +
                "has-focus-visible:border-senal has-focus-visible:ring-3 has-focus-visible:ring-senal/30 " +
                (checked
                  ? "border-strategic bg-strategic/8 "
                  : error
                    ? "border-red-600 hover:border-ink "
                    : "border-ink/45 hover:border-ink ")
              }
            >
              <input
                id={optionId}
                type="checkbox"
                name={name}
                value={opt.value}
                checked={checked}
                onChange={() => toggle(opt.value)}
                onBlur={onBlur}
                ref={index === 0 ? inputRef : undefined}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={
                  "grid size-5 shrink-0 place-items-center rounded-md border transition-colors duration-200 " +
                  (checked
                    ? "border-strategic bg-strategic text-on-cta"
                    : "border-ink/45 bg-transparent text-transparent")
                }
              >
                <FiCheck size={13} strokeWidth={3} />
              </span>
              <span className="leading-snug">{opt.label}</span>
            </label>
          );
        })}
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-sm font-medium text-red-700 dark:text-red-300"
        >
          {error}
        </p>
      )}
    </fieldset>
  );
}

export default function ContactForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { services: [] },
  });

  const onSubmit: SubmitHandler<ContactFormData> = async (data) => {
    try {
      const { error } = await actions.send(data);

      if (error) {
        throw new Error(error.message || "Error al enviar el formulario.");
      }

      toast.success("Mensaje enviado", {
        description: "Nos pondremos en contacto contigo pronto.",
        duration: 6000,
      });
      reset();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Error al enviar el formulario.";
      toast.error("No se pudo enviar el mensaje", {
        description: message,
        duration: 6000,
      });
    }
  };

  return (
    <>
      <Toaster
        position="bottom-center"
        theme="system"
        richColors
        closeButton
        toastOptions={{
          style: {
            fontFamily: "inherit",
            borderRadius: "12px",
          },
        }}
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Formulario de contacto"
        className="flex w-full flex-col space-y-5 rounded-2xl bg-canvas p-6 md:p-10"
      >
        <div>
          <h2 className="text-3xl md:text-4xl">Cuéntanos del proyecto</h2>
          <p className="mt-2 text-sub">
            Contáctanos y hablemos de lo que necesitas.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
          <InputField
            label="Nombre"
            fieldId="cf-name"
            required
            icon={FiUser}
            placeholder="Tu nombre"
            autoComplete="name"
            error={errors.name?.message}
            {...register("name")}
          />
          <InputField
            label="Correo electrónico (Opcional)"
            fieldId="cf-email"
            icon={FiMail}
            type="email"
            placeholder="hola@ejemplo.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <InputField
            label="Empresa (Opcional)"
            fieldId="cf-company"
            icon={FiBriefcase}
            placeholder="Nombre de tu empresa"
            error={errors.company?.message}
            {...register("company")}
          />
          <InputField
            label="Teléfono"
            fieldId="cf-phone"
            required
            icon={FiPhone}
            type="tel"
            placeholder="123 456 7890"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register("phone")}
          />
        </div>

        <Controller
          name="services"
          control={control}
          render={({ field }) => (
            <CheckboxGroupField
              legend="Explorar un paquete integral"
              hint="Elige uno o varios servicios."
              fieldId="cf-services"
              name={field.name}
              required
              icon={FiStar}
              options={SERVICE_OPTIONS}
              value={field.value ?? []}
              onChange={field.onChange}
              onBlur={field.onBlur}
              inputRef={field.ref}
              disabled={isSubmitting}
              error={errors.services?.message ?? errors.services?.root?.message}
            />
          )}
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <SelectField
            label="Presupuesto estimado"
            fieldId="cf-budget"
            required
            icon={FiDollarSign}
            placeholder="Selecciona tu presupuesto..."
            options={BUDGET_OPTIONS}
            error={errors.budget?.message}
            defaultValue=""
            {...register("budget")}
          />
          <SelectField
            label="Rama de interés (Opcional)"
            fieldId="cf-branch"
            icon={FiGrid}
            placeholder="Selecciona una rama..."
            options={BRANCH_OPTIONS}
            error={errors.branch?.message}
            defaultValue=""
            {...register("branch")}
          />
        </div>

        <TextareaField
          label="Contexto del proyecto (Opcional)"
          fieldId="cf-message"
          icon={FiMessageCircle}
          placeholder="Cuéntanos más sobre tu proyecto..."
          error={errors.message?.message}
          {...register("message")}
        />

        <div className="mt-auto pt-2 space-y-5">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? (
              <>
                <FiLoader size={16} className="animate-spin shrink-0" />
                Enviando...
              </>
            ) : (
              <>
                <FiSend size={16} className="shrink-0" />
                Enviar solicitud
              </>
            )}
          </Button>

          <p className="text-center text-sm leading-relaxed">
            Al enviar este formulario aceptas que nos pongamos en contacto
            contigo para responder tu solicitud.
          </p>
        </div>
      </form>
    </>
  );
}

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowDownRight, ArrowRight, Check, ChevronDown, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";
import { adviceGoal, contactFields, contactSchema, goalOptions, type ContactField } from "@/lib/contact-schema";
import { studio } from "@/config/studio";
import styles from "./contact-form.module.css";

type FormValues = z.input<typeof contactSchema>;
type Submission = z.output<typeof contactSchema>;
type Feedback = { phase: "idle" | "pending" | "success" | "error"; text?: string };
type RequestAttempt = { payload: string; id: string };
type ErrorMessages = Partial<Record<ContactField, string>>;

const labels: Record<ContactField, string> = {
  name: "Nombre y apellido",
  email: "Correo electrónico",
  business: "Nombre de tu negocio o emprendimiento",
  goal: "¿Qué te gustaría lograr?",
  message: "Contanos un poco sobre tu idea.",
};

function makeRequestId() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
}

function getErrors(value: unknown): ErrorMessages {
  if (!value || typeof value !== "object" || !("errors" in value)) return {};
  const errors = value.errors;
  if (!errors || typeof errors !== "object") return {};
  const values = errors as Record<string, unknown>;
  const result: ErrorMessages = {};

  for (const field of contactFields) {
    const issue = values[field];
    if (typeof issue === "string" && issue.length > 0) result[field] = issue;
  }
  return result;
}

export function ContactForm({ enabled }: { enabled: boolean }) {
  const [feedback, setFeedback] = useState<Feedback>({ phase: "idle" });
  const attempt = useRef<RequestAttempt | null>(null);
  const sending = useRef(false);
  const honeypot = useRef<HTMLInputElement>(null);
  const success = useRef<HTMLHeadingElement>(null);
  const { control, register, handleSubmit, reset, setError, setFocus, formState: { errors } } = useForm<FormValues, unknown, Submission>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  const goal = useWatch({ control, name: "goal" });
  const showAdvice = goal === adviceGoal;

  useEffect(() => {
    if (feedback.phase === "success") success.current?.focus();
  }, [feedback.phase]);

  async function submit(values: Submission) {
    if (sending.current || !enabled) return;
    sending.current = true;
    setFeedback({ phase: "pending" });
    let timeout: ReturnType<typeof setTimeout> | undefined;

    try {
      const payload = JSON.stringify(values);
      if (attempt.current?.payload !== payload) attempt.current = { payload, id: makeRequestId() };
      const controller = new AbortController();
      timeout = setTimeout(() => controller.abort(), 18_000);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, _gotcha: honeypot.current?.value ?? "", requestId: attempt.current.id }),
        signal: controller.signal,
      });
      const result: unknown = await response.json().catch(() => null);

      if (response.ok && result && typeof result === "object" && "ok" in result && result.ok === true) {
        reset();
        attempt.current = null;
        setFeedback({ phase: "success" });
        return;
      }

      const invalid = getErrors(result);
      const invalidFields = contactFields.filter((field) => invalid[field]);
      const code = result && typeof result === "object" && "code" in result ? result.code : null;
      for (const field of invalidFields) setError(field, { type: "server", message: invalid[field] });

      if (invalidFields.length) {
        setFeedback({ phase: "error", text: "Revisá los datos marcados antes de volver a enviar." });
        setFocus(invalidFields[0]);
      } else if (code === "unavailable") {
        setFeedback({ phase: "error", text: "El formulario no está disponible en este momento." });
      } else if (code === "processing") {
        setFeedback({ phase: "error", text: "Tu consulta todavía se está procesando. Esperá un momento." });
      } else {
        setFeedback({ phase: "error", text: "No pudimos enviar tu consulta." });
      }
    } catch {
      setFeedback({ phase: "error", text: "No pudimos confirmar el envío de tu consulta." });
    } finally {
      clearTimeout(timeout);
      sending.current = false;
    }
  }

  const pending = feedback.phase === "pending";
  const fieldProps = (field: ContactField, hintId?: string) => ({
    id: `contact-${field}`,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": [hintId, errors[field] && `contact-${field}-error`].filter(Boolean).join(" ") || undefined,
    ...register(field),
  });

  function fieldError(field: ContactField) {
    const message = errors[field]?.message;
    return message ? <p id={`contact-${field}-error`} className={styles.fieldError}>{message}</p> : null;
  }

  if (feedback.phase === "success") {
    return <section id="consulta" className={`${styles.panel} ${styles.confirmation}`} tabIndex={-1} aria-labelledby="contact-success">
      <div className={styles.successIcon}><Check aria-hidden="true" size={25} /></div>
      <h2 id="contact-success" ref={success} tabIndex={-1}>¡Recibimos tu consulta!</h2>
      <p>Gracias por contarnos sobre tu proyecto. Nos pondremos en contacto con vos.</p>
      <button className={styles.secondary} type="button" onClick={() => {
        setFeedback({ phase: "idle" });
        requestAnimationFrame(() => setFocus("name"));
      }}>Enviar otra consulta <ArrowRight aria-hidden="true" size={16} /></button>
    </section>;
  }

  return <section id="consulta" className={styles.panel} tabIndex={-1} aria-labelledby="contact-heading">
    <div className={styles.eyebrow}><span aria-hidden="true" /> CONTACTO <ArrowDownRight aria-hidden="true" size={15} /></div>
    <h2 id="contact-heading">Hablemos de tu proyecto.</h2>
    <p className={styles.description}>Completá estos datos y nos pondremos en contacto con vos.</p>
    {!enabled && <p className={styles.unavailable}>
      Estamos preparando el envío de consultas. Por ahora, <a href={studio.instagramDM}>escribinos por Instagram</a>.
    </p>}
    <form noValidate onSubmit={(event) => {
      if (sending.current || !enabled) {
        event.preventDefault();
        return;
      }
      void handleSubmit(submit, () => {
        setFeedback({ phase: "error", text: "Revisá los datos marcados antes de volver a enviar." });
      })(event);
    }}>
      <fieldset className={styles.fields} disabled={!enabled} aria-busy={pending}>
        <legend className={styles.srOnly}>Datos de contacto y del proyecto</legend>
        <div className={styles.field}>
          <label htmlFor="contact-name">{labels.name}</label>
          <input {...fieldProps("name")} autoComplete="name" placeholder="Tu nombre y apellido" maxLength={100} required />
          {fieldError("name")}
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email">{labels.email}</label>
          <input {...fieldProps("email")} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder="vos@ejemplo.com" maxLength={254} required />
          {fieldError("email")}
        </div>
        <div className={`${styles.field} ${styles.wide}`}>
          <label htmlFor="contact-business">{labels.business} <span className={styles.optional}>Opcional</span></label>
          <input {...fieldProps("business")} autoComplete="organization" placeholder="Ej. Estudio del Sur" maxLength={120} />
          {fieldError("business")}
        </div>
        <div className={`${styles.field} ${styles.wide}`}>
          <label htmlFor="contact-goal">{labels.goal}</label>
          <div className={styles.selectWrap}>
            <select {...fieldProps("goal", showAdvice ? "contact-goal-advice" : undefined)} defaultValue="" required>
              <option value="" disabled>Seleccioná una opción.</option>
              {goalOptions.map((option) => <option value={option} key={option}>{option}</option>)}
            </select>
            <span className={styles.selectValue} aria-hidden="true">{goal || "Seleccioná una opción."}</span>
            <ChevronDown aria-hidden="true" size={17} />
          </div>
          <div className={styles.adviceStatus} aria-live="polite" aria-atomic="true">
            {showAdvice && <p id="contact-goal-advice" className={styles.fieldHelp}>
              ¡No hay problema! Contanos un poco sobre tu negocio y buscamos juntos la mejor solución.
            </p>}
          </div>
          {fieldError("goal")}
        </div>
        <div className={`${styles.field} ${styles.wide}`}>
          <label htmlFor="contact-message">{labels.message}</label>
          <textarea {...fieldProps("message", "contact-message-help")} rows={4} maxLength={3000} placeholder="Tengo un emprendimiento y me gustaría…" required />
          <p id="contact-message-help" className={styles.fieldHelp}>No hace falta que utilices términos técnicos.</p>
          {fieldError("message")}
        </div>
        <div hidden>
          <label htmlFor="contact-company-website">Dejá este campo vacío</label>
          <input id="contact-company-website" name="_gotcha" ref={honeypot} tabIndex={-1} autoComplete="off" />
        </div>
      </fieldset>
      <button type="submit" className={styles.submit} disabled={pending || !enabled}>
        {pending ? <><LoaderCircle className={styles.spinner} aria-hidden="true" size={18} /> Enviando consulta…</>
          : <>Enviar consulta <ArrowRight aria-hidden="true" size={19} /></>}
      </button>
      <span role="status" className={styles.srOnly}>{pending ? "Enviando tu consulta." : ""}</span>
      {feedback.phase === "error" && <p className={styles.notice} role="alert">
        {feedback.text} Intentá nuevamente o <a href={studio.instagramDM}>escribinos por Instagram</a>.
      </p>}
      <p className={styles.privacy}>Utilizaremos tus datos únicamente para responder a tu consulta.{" "}
        <a href="/privacidad">Aviso de privacidad</a>.
      </p>
    </form>
  </section>;
}

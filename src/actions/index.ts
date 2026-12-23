import { ActionError, defineAction } from 'astro:actions';
import { Resend } from 'resend';
import { contactSchema, getLabelByValue, getLabelsByValues, SERVICE_OPTIONS, BUDGET_OPTIONS, BRANCH_OPTIONS } from "@/components/contact/contact.schema";
import { EmailTemplate } from "@/components/contact/email-template";
import { renderToString } from 'react-dom/server';
import React from 'react';

const resend = new Resend(import.meta.env.RESEND_API_KEY);

/** Short, inbox-friendly summary of the selected services for the subject line. */
function summarizeServices(labels: string[]): string {
  if (labels.length === SERVICE_OPTIONS.length) return "Paquete integral";
  if (labels.length <= 2) return labels.join(" + ");
  return `${labels.length} servicios`;
}

export const server = {
  send: defineAction({
    accept: 'json',
    input: contactSchema,
    handler: async (data) => {
      // ── 1. Build human-readable labels ───────────────────────────────────────
      const serviceLabels = getLabelsByValues(SERVICE_OPTIONS, data.services);
      const isFullPackage = serviceLabels.length === SERVICE_OPTIONS.length;
      const budgetLabel = getLabelByValue(BUDGET_OPTIONS, data.budget);
      const branchLabel = data.branch ? getLabelByValue(BRANCH_OPTIONS, data.branch) : undefined;

      // ── 2. Render React component to HTML string ─────────────────────────────
      // We render it to HTML manually to avoid Resend requiring @react-email/render
      const htmlOutput = renderToString(
        React.createElement(EmailTemplate, {
          ...data,
          serviceLabels,
          isFullPackage,
          budgetLabel,
          branchLabel,
        })
      );

      // ── 3. Send email via Resend ─────────────────────────────────────────────
      const { data: resendData, error } = await resend.emails.send({
        from: "Contacto Optim MKT <contacto@send.optimmkt.com>",
        to: ["contacto.negocios@optimmkt.com"],
        // Email is optional: only set replyTo when we actually have one.
        ...(data.email ? { replyTo: data.email } : {}),
        subject: `Nuevo contacto: ${data.name} — ${summarizeServices(serviceLabels)}`,
        html: htmlOutput,
      });

      if (error) {
        throw new ActionError({
          code: 'INTERNAL_SERVER_ERROR',
          message: error.message,
        });
      }

      return { success: true, id: resendData?.id };
    },
  }),
};
"use client";

import dynamic from "next/dynamic";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import { DeferredScene } from "@/components/ui/DeferredScene";
import { SceneFallback } from "@/components/ui/SceneFallback";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { personal } from "@/data/personal";
import { socials } from "@/data/social";
import { shell, sectionPadding } from "@/lib/constants";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { cn } from "@/lib/utils";

const ContactGlobe = dynamic(() => import("@/components/canvas/ContactGlobe"), {
  ssr: false,
  loading: () => <SceneFallback label="Loading globe" />,
});

const inputClass =
  "w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3 text-[14px] text-bone placeholder:text-ash/45 transition-colors duration-200 focus:border-lime/50 focus:bg-white/[0.05] focus:outline-none";

type ContactApiResponse = {
  ok?: boolean;
  code?: string;
  message?: string;
  fieldErrors?: Record<string, string>;
};

const directEmail = personal.email;
const emailFallback = directEmail
  ? ` You can also email ${directEmail} directly.`
  : "";

function deliveryMessage(code: string | undefined): string {
  switch (code) {
    case "not_configured":
      return `Email delivery is unavailable right now, so your message was not sent.${emailFallback}`;
    case "rate_limited":
      return `Too many messages from this network in a short window. Please try again in a few minutes.${emailFallback}`;
    case "delivery_failed":
      return `The email service could not deliver the message. Please try again.${emailFallback}`;
    case "validation_failed":
      return "Some fields were rejected by the server. Check the highlighted fields and try again.";
    default:
      return `Something went wrong and the message was not sent. Please try again.${emailFallback}`;
  }
}

type FieldProps = {
  id: keyof ContactInput;
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
};

function Field({ id, label, error, children, className }: FieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block text-[10px] tracking-[0.22em] text-ash uppercase"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[11.5px] text-[#ff9b9b]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type ContactProps = {
  /** `h1` when this section is the page's primary title (see /contact). */
  headingAs?: "h1" | "h2";
};

export function Contact({ headingAs = "h2" }: ContactProps) {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitted, setSubmitted] = useState<ContactInput | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema) as Resolver<ContactInput>,
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
    mode: "onBlur",
  });

  const onSubmit = async (values: ContactInput) => {
    setStatus("submitting");
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        setSubmitted(values);
        setStatus("success");
        reset();
        toast.success("Message sent", {
          description: `Thanks — I'll reply to ${values.email} as soon as I can.`,
        });
        return;
      }

      const data = (await response
        .json()
        .catch(() => null)) as ContactApiResponse | null;
      const message = deliveryMessage(data?.code);
      setStatus("error");
      setServerError(message);
      toast.error("Message not sent", { description: message });
    } catch {
      const message = `A network error stopped the message from being sent. Check your connection and try again.${emailFallback}`;
      setStatus("error");
      setServerError(message);
      toast.error("Message not sent", { description: message });
    }
  };

  const copyEmail = async () => {
    if (!personal.email) return;
    try {
      await navigator.clipboard.writeText(personal.email);
      toast.success("Email copied", { description: personal.email });
    } catch {
      toast.error("Could not copy the address — select it instead.");
    }
  };

  const writeAnother = () => {
    setStatus("idle");
    setSubmitted(null);
    setServerError(null);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/8 bg-ink-soft/30"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_40%_at_80%_10%,rgba(197,255,69,0.06),transparent_70%)]"
      />

      <div className={cn(shell, sectionPadding, "relative")}>
        <SectionHeading
          as={headingAs}
          index="10"
          eyebrow={personal.contact.eyebrow}
          title={
            <>
              Have an idea? Let&apos;s build{" "}
              <span className="text-gradient">something extraordinary.</span>
            </>
          }
          description={personal.contact.supporting}
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="rounded-[1.6rem] border border-white/10 bg-ink/50 p-6 sm:p-8">
            {status === "success" && submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex h-full min-h-[24rem] flex-col justify-center"
              >
                <span className="grid size-12 place-items-center rounded-2xl border border-lime/30 bg-lime/10 text-lime">
                  <CheckCircle2 className="size-6" strokeWidth={1.7} />
                </span>
                <h3 className="mt-6 text-[1.6rem] leading-tight">
                  Thanks, {submitted.name.split(" ")[0]}.
                </h3>
                <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-ash">
                  Your message was sent. I&apos;ll reply to{" "}
                  <span className="text-bone/85">{submitted.email}</span> as soon
                  as I can.
                </p>
                <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <p className="text-[10px] tracking-[0.2em] text-ash uppercase">
                    Message details
                  </p>
                  <dl className="mt-3 space-y-1.5 text-[12px]">
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 text-ash">Subject</dt>
                      <dd className="text-bone/80">{submitted.subject}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 text-ash">Reply to</dt>
                      <dd className="text-bone/80">{submitted.email}</dd>
                    </div>
                  </dl>
                </div>
                <button
                  type="button"
                  onClick={writeAnother}
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[13px] text-bone transition-colors hover:border-lime/40 hover:bg-white/[0.04]"
                >
                  Write another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="grid gap-5 sm:grid-cols-2"
              >
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                  />
                </div>
                <Field id="name" label="Full name" error={errors.name?.message}>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={cn(inputClass, errors.name && "border-[#ff9b9b]/60")}
                    {...register("name")}
                  />
                </Field>

                <Field id="email" label="Email address" error={errors.email?.message}>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={cn(inputClass, errors.email && "border-[#ff9b9b]/60")}
                    {...register("email")}
                  />
                </Field>

                <Field
                  id="subject"
                  label="Subject"
                  error={errors.subject?.message}
                  className="sm:col-span-2"
                >
                  <input
                    id="subject"
                    type="text"
                    placeholder="What are we building?"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    className={cn(inputClass, errors.subject && "border-[#ff9b9b]/60")}
                    {...register("subject")}
                  />
                </Field>

                <Field
                  id="message"
                  label="Message"
                  error={errors.message?.message}
                  className="sm:col-span-2"
                >
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me about the project, the timeline, or the problem you're trying to solve."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={cn(
                      inputClass,
                      "resize-y",
                      errors.message && "border-[#ff9b9b]/60",
                    )}
                    {...register("message")}
                  />
                </Field>

                {status === "error" && serverError ? (
                  <div
                    role="alert"
                    className="flex gap-3 rounded-xl border border-[#ff9b9b]/30 bg-[#ff9b9b]/[0.06] p-4 sm:col-span-2"
                  >
                    <Mail
                      className="mt-0.5 size-4 shrink-0 text-[#ff9b9b]"
                      strokeWidth={1.7}
                    />
                    <p className="text-[12px] leading-relaxed text-[#ffc9c9]">
                      {serverError}
                    </p>
                  </div>
                ) : null}

                <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 text-[14px] font-medium text-ink transition-colors hover:bg-[#d4ff70] disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" strokeWidth={2} />
                        Sending
                      </>
                    ) : (
                      <>
                        Send message
                        <Send
                          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                          strokeWidth={1.9}
                        />
                      </>
                    )}
                  </button>
                  <p className="max-w-[19rem] text-[11px] leading-relaxed text-ash/70">
                    {personal.contact.note}
                  </p>
                </div>
              </form>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.02] p-6">
              <h3 className="text-[10px] tracking-[0.22em] text-ash uppercase">
                Direct
              </h3>
              <ul className="mt-5 space-y-4">
                {personal.email ? (
                  <li className="flex items-center gap-2">
                    <a
                      href={`mailto:${personal.email}`}
                      className="group flex min-w-0 flex-1 items-center justify-between gap-3 text-[13.5px] text-bone transition-colors hover:text-lime"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Mail className="size-4 shrink-0 text-ash" strokeWidth={1.6} />
                        <span className="truncate">{personal.email}</span>
                      </span>
                      <ArrowUpRight
                        className="size-3.5 shrink-0 text-ash transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.8}
                      />
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="grid size-8 shrink-0 place-items-center rounded-full border border-white/10 text-ash transition-colors hover:border-lime/40 hover:text-lime"
                    >
                      <Copy className="size-3.5" strokeWidth={1.8} />
                    </button>
                  </li>
                ) : (
                  <li className="flex items-start gap-3 text-[12.5px] leading-relaxed text-ash">
                    <Mail className="size-4 shrink-0 text-ash" strokeWidth={1.6} />
                    A direct email address is published here once it is
                    confirmed — the form is the fastest way to reach me.
                  </li>
                )}
                {personal.phone ? (
                  <li className="flex items-center gap-3 text-[13.5px] text-bone/80">
                    <Phone className="size-4 shrink-0 text-ash" strokeWidth={1.6} />
                    <a
                      href={`tel:${personal.phone.replace(/\s+/g, "")}`}
                      className="transition-colors hover:text-lime"
                    >
                      {personal.phone}
                    </a>
                  </li>
                ) : null}
                {personal.location ? (
                  <li className="flex items-center gap-3 text-[13.5px] text-bone/80">
                    <MapPin className="size-4 text-ash" strokeWidth={1.6} />
                    {personal.location}
                  </li>
                ) : null}
                <li className="flex items-center gap-3 text-[13.5px] text-bone/80">
                  <Sparkles className="size-4 text-lime" strokeWidth={1.6} />
                  {personal.availability.label}
                </li>
              </ul>

              {socials.length > 0 ? (
                <div className="mt-6 border-t border-white/8 pt-5">
                  <h3 className="text-[10px] tracking-[0.22em] text-ash uppercase">
                    Elsewhere
                  </h3>
                  <SocialLinks className="mt-3.5" variant="labelled" />
                </div>
              ) : null}
            </div>

            <div className="relative hidden min-h-[16rem] flex-1 overflow-hidden rounded-[1.6rem] border border-white/10 bg-[radial-gradient(90%_80%_at_50%_20%,rgba(197,255,69,0.05),transparent_65%)] sm:block">
              <DeferredScene className="absolute inset-0" fallback={null}>
                <ContactGlobe />
              </DeferredScene>
              <span className="pointer-events-none absolute bottom-4 left-5 text-[10px] tracking-[0.2em] text-ash/70 uppercase">
                Always somewhere online
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

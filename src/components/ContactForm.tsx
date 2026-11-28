import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { contact } from "@/data/site";
import {
  contactErrors,
  contactSchema,
  services,
  type ContactErrorCode,
  type ContactInput,
  type ContactValues,
} from "@/lib/contact-schema";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const empty: ContactInput = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "" as ContactInput["service"],
  message: "",
  website: "",
};

const fieldClass = "h-12 rounded-xl bg-background text-base";

const ContactForm = () => {
  const [sent, setSent] = useState(false);
  const form = useForm<ContactInput, unknown, ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: empty,
  });
  const submitting = form.formState.isSubmitting;

  const onSubmit = async (values: ContactValues) => {
    let code: ContactErrorCode = "send_failed";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        form.reset(empty);
        setSent(true);
        toast.success("Message sent. We'll be in touch soon.");
        return;
      }
      const body = (await res.json().catch(() => ({}))) as {
        error?: ContactErrorCode;
        fields?: Partial<Record<keyof ContactValues, string[]>>;
      };
      if (body.error && body.error in contactErrors) code = body.error;
      // Show the server's field errors under the matching inputs.
      for (const [field, messages] of Object.entries(body.fields ?? {})) {
        if (messages?.[0]) form.setError(field as keyof ContactInput, { message: messages[0] });
      }
    } catch {
      code = "send_failed";
    }
    toast.error(contactErrors[code], {
      action: { label: "Email us", onClick: () => (window.location.href = `mailto:${contact.email}`) },
    });
  };

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-card p-8 md:p-10"
        >
          <CheckCircle2 className="h-10 w-10 text-gold-deep" aria-hidden />
          <h2 className="font-display text-2xl font-bold">Message sent.</h2>
          <p className="text-muted-foreground">
            Thanks for reaching out. We'll review your message and get back to you with next steps.
          </p>
          <Button variant="outline" onClick={() => setSent(false)}>
            Send another message
          </Button>
        </motion.div>
      ) : (
        <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              noValidate
              className="grid gap-5 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2 md:p-10"
            >
              {/* Honeypot: invisible to people, tempting to bots. */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Website
                  <input type="text" tabIndex={-1} autoComplete="off" {...form.register("website")} />
                </label>
              </div>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input autoComplete="name" className={fieldClass} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Work email</FormLabel>
                    <FormControl>
                      <Input type="email" autoComplete="email" className={fieldClass} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input type="tel" autoComplete="tel" inputMode="tel" className={fieldClass} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Company <span className="font-normal text-muted-foreground">(optional)</span>
                    </FormLabel>
                    <FormControl>
                      <Input autoComplete="organization" className={fieldClass} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="service"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>What do you need help with?</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className={fieldClass}>
                          <SelectValue placeholder="Choose a service" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {services.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Project details</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={6}
                        placeholder="What are you building, and what does success look like?"
                        className="resize-y rounded-xl bg-background text-base"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex flex-col-reverse items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">We'll only use your details to reply. No spam.</p>
                <Button type="submit" variant="dark" size="lg" disabled={submitting}>
                  {submitting ? <Loader2 className="animate-spin" /> : <Send />}
                  {submitting ? "Sending…" : "Send message"}
                </Button>
              </div>
            </form>
          </Form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactForm;

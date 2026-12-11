"use client";

import { createContext, useCallback, useContext, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { content } from "@/lib/content";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SongketDivider } from "@/components/motifs/SongketDivider";

export type ModalMode = "member" | "volunteer" | "affiliate" | "partner" | "tickets" | "stall";

type ModalState = { title: string; description: string; mode: ModalMode };
type OpenModal = (title: string, description: string, mode: ModalMode) => void;

const ModalContext = createContext<OpenModal | null>(null);

export function useActionModal() {
  const open = useContext(ModalContext);
  if (!open) throw new Error("useActionModal must be used inside <ActionModalProvider>");
  return open;
}

const chapters = content.about.chapters;
const tickets = content.flagship_event.tickets;

const submitLabel: Record<ModalMode, string> = {
  member: "Join Rantau UK",
  volunteer: "Sign up to volunteer",
  affiliate: "Send affiliation request",
  partner: "Send partnership enquiry",
  tickets: "Reserve tickets",
  stall: "Send stall application",
};

const doneMessage: Record<ModalMode, string> = {
  member: "You've joined Rantau UK. Selamat datang!",
  volunteer: "You're signed up to volunteer. Terima kasih!",
  affiliate: "Your affiliation request is sent.",
  partner: "Your partnership enquiry is sent.",
  tickets: "Your tickets are reserved. Jumpa di Riverside Fields!",
  stall: "Your stall application is sent.",
};

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="text-ink">
        {label}
      </Label>
      {children}
    </div>
  );
}

function ChoiceField({ id, label, options, placeholder }: { id: string; label: string; options: string[]; placeholder: string }) {
  return (
    <Field id={id} label={label}>
      <Select name={id} required>
        <SelectTrigger id={id} className="w-full bg-white">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

function ModeFields({ mode }: { mode: ModalMode }) {
  switch (mode) {
    case "tickets":
      return (
        <>
          <ChoiceField id="tier" label="Ticket tier" placeholder="Choose a ticket" options={tickets.map((t) => `${t.type} — ${t.price}`)} />
          <ChoiceField id="day" label="Day" placeholder="Choose a day" options={content.flagship_event.programme.map((p) => p.day)} />
        </>
      );
    case "volunteer":
      return (
        <ChoiceField
          id="role"
          label="Role preference"
          placeholder="Choose a role"
          options={["Festival crew", "Arrival Buddy mentor", "Welfare helpline rota", "Kampung Kids helper"]}
        />
      );
    case "affiliate":
      return (
        <>
          <Field id="association" label="Association name">
            <Input id="association" name="association" required placeholder="e.g. Example University Malaysian Society" />
          </Field>
          <ChoiceField id="chapter" label="Chapter" placeholder="Choose a chapter" options={chapters} />
        </>
      );
    case "partner":
      return (
        <>
          <Field id="organisation" label="Organisation name">
            <Input id="organisation" name="organisation" required placeholder="e.g. Example Ltd" />
          </Field>
          <ChoiceField
            id="interest"
            label="Interested in"
            placeholder="Choose an option"
            options={["Sponsor Festival Rantau 2027", "Sponsor a community programme", "Something else"]}
          />
        </>
      );
    case "stall":
      return (
        <>
          <Field id="stall" label="Stall name">
            <Input id="stall" name="stall" required placeholder="e.g. Example Nasi Lemak" />
          </Field>
          <ChoiceField id="stallType" label="Stall type" placeholder="Choose a type" options={["Food (Jalan Makan)", "Craft (Pasar Malam)"]} />
        </>
      );
    default:
      return <ChoiceField id="chapter" label="Your chapter" placeholder="Choose a chapter" options={chapters} />;
  }
}

export function ActionModalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ModalState | null>(null);
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);

  const openModal = useCallback<OpenModal>((title, description, mode) => {
    setState({ title, description, mode });
    setDone(false);
    setOpen(true);
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    // Demo only: nothing is sent, stored or written to cookies/localStorage.
    e.preventDefault();
    setDone(true);
  }

  return (
    <ModalContext.Provider value={openModal}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-md">
          <SongketDivider className="border-t-0" />
          {state && !done && (
            <form onSubmit={handleSubmit} className="grid gap-4 p-5">
              <DialogHeader>
                <DialogTitle className="font-display text-2xl font-bold text-ink">{state.title}</DialogTitle>
                <DialogDescription className="text-ink-muted">{state.description}</DialogDescription>
              </DialogHeader>
              <p className="flex gap-2 rounded-lg border border-gold bg-accent p-3 text-xs leading-relaxed text-ink">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-crimson" aria-hidden="true" />
                Demo form only — do not enter real personal data. Nothing is saved or transmitted.
              </p>
              <Field id="name" label="Name">
                <Input id="name" name="name" required autoComplete="off" placeholder="e.g. Anak Rantau" />
              </Field>
              <Field id="email" label="Email">
                <Input id="email" name="email" type="email" required autoComplete="off" placeholder="you@example.com" />
              </Field>
              <ModeFields mode={state.mode} />
              <DialogFooter className="mx-0 mb-0 rounded-none border-0 bg-transparent p-0 pt-1">
                <Button type="submit" size="lg" className="w-full bg-crimson px-5 text-white hover:bg-crimson-dark sm:w-auto">
                  {submitLabel[state.mode]}
                </Button>
              </DialogFooter>
            </form>
          )}
          {state && done && (
            <div className="grid justify-items-center gap-3 p-8 text-center" role="status">
              <CheckCircle2 className="size-12 text-crimson animate-in zoom-in-50 duration-300" aria-hidden="true" />
              <DialogTitle className="font-display text-2xl font-bold text-ink">{doneMessage[state.mode]}</DialogTitle>
              <DialogDescription className="max-w-xs text-ink-muted">
                This is a demo, so nothing was sent or saved. Close this window to keep exploring.
              </DialogDescription>
              <Button variant="outline" size="lg" className="mt-2 px-5" onClick={() => setOpen(false)}>
                Close
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </ModalContext.Provider>
  );
}

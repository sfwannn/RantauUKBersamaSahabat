"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

export type ModalMode = "member" | "volunteer" | "affiliate" | "partner" | "tickets" | "stall";

export type ModalState = { title: string; description: string; mode: ModalMode };
type OpenModal = (title: string, description: string, mode: ModalMode) => void;

// Loaded on the first openModal call, not with the page.
const ActionModalDialog = dynamic(() => import("@/components/ActionModalDialog"), { ssr: false });

const ModalContext = createContext<OpenModal | null>(null);

export function useActionModal() {
  const open = useContext(ModalContext);
  if (!open) throw new Error("useActionModal must be used inside <ActionModalProvider>");
  return open;
}

export function ActionModalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ModalState | null>(null);
  const [open, setOpen] = useState(false);

  const openModal = useCallback<OpenModal>((title, description, mode) => {
    setState({ title, description, mode });
    setOpen(true);
  }, []);

  return (
    <ModalContext.Provider value={openModal}>
      {children}
      {state && <ActionModalDialog state={state} open={open} onOpenChange={setOpen} />}
    </ModalContext.Provider>
  );
}

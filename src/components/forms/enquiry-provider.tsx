"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

type Receipt = {
  intent: "consultation" | "quote" | "audit";
  whatsAppUrl: string;
};

const ReceiptContext = createContext<{
  receipt: Receipt | null;
  confirm: (value: Receipt) => void;
} | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [previous, setPrevious] = useState(path);
  const [receipt, confirm] = useState<Receipt | null>(null);

  // Keep the prefilled message in memory only for the confirmation screen.
  if (previous !== path) {
    setPrevious(path);
    if (previous.replace(/\/$/, "") === "/thank-you") confirm(null);
  }

  return <ReceiptContext.Provider value={{ receipt, confirm }}>{children}</ReceiptContext.Provider>;
}

export function useEnquiry() {
  const value = useContext(ReceiptContext);
  if (!value) throw new Error("EnquiryProvider is missing");
  return value;
}

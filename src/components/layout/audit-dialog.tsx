"use client";

import type { RefObject } from "react";
import { X } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import "./audit-dialog.css";

export function AuditDialog({ ref, onClose }: { ref: RefObject<HTMLDialogElement | null>; onClose: () => void }) {
  return <dialog ref={ref} className="audit-dialog" aria-labelledby="audit-dialog-title" aria-describedby="audit-dialog-description" onClose={onClose}>
    <div className="audit-dialog-content">
      <div className="audit-dialog-heading">
        <h2 id="audit-dialog-title">Get a Free Marketing Audit</h2>
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close audit popup">
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      <p id="audit-dialog-description" className="copy">Get a quick review of your website, search visibility, and enquiry flow.</p>
      <ContactForm intent="audit" location="audit_dialog" auditPopup />
    </div>
  </dialog>;
}

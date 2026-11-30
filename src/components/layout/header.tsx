"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { navigation, servicesSection } from "@/data/navigation";
import { servicePath } from "@/data/route-slugs";
import { serviceMenuGroups } from "@/lib/siteConfig";
import { SignalServiceIcon } from "@/components/home/signal-service-icon";
import { AuditDialog } from "./audit-dialog";
import "./header.css";

const normalize = (path: string) => path.replace(/\/$/, "") || "/";
const auditPromptKey = "ortix-audit-prompt-shown";

function auditPromptWasShown() {
  try {
    return sessionStorage.getItem(auditPromptKey) === "yes";
  } catch {
    return false;
  }
}

function showAuditDialog(dialog: HTMLDialogElement | null) {
  if (!dialog || typeof dialog.showModal !== "function") return false;
  if (!dialog.open) dialog.showModal();
  try {
    sessionStorage.setItem(auditPromptKey, "yes");
  } catch {
    // The header also tracks the prompt while this page is mounted.
  }
  return true;
}

export default function Header({ brand }: { brand: ReactNode }) {
  const pathname = normalize(usePathname());
  const [menu, setMenu] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const auditDialog = useRef<HTMLDialogElement>(null);
  const auditPromptSeen = useRef(false);
  const auditReturnFocus = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = auditDialog.current;
    const timer = pathname !== "/audit" && !auditPromptSeen.current && !auditPromptWasShown()
      ? window.setTimeout(() => {
        if (!auditPromptSeen.current && showAuditDialog(dialog)) auditPromptSeen.current = true;
      }, 600)
      : undefined;

    return () => {
      window.clearTimeout(timer);
      if (dialog?.open) dialog.close();
    };
  }, [pathname]);

  function close() {
    setMenu(false);
    setServicesOpen(false);
  }

  function openAudit(event: { preventDefault: () => void }, returnFocus: HTMLButtonElement | null = null) {
    if (!showAuditDialog(auditDialog.current)) return;
    event.preventDefault();
    auditPromptSeen.current = true;
    auditReturnFocus.current = returnFocus;
    close();
  }

  return (
    <header className="site-header" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }} onKeyDown={(event) => {
      if (event.key !== "Escape" || auditDialog.current?.open) return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesButton.current?.focus();
      } else if (menu) {
        setMenu(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="shell header-row">
        <div onClick={close}>{brand}</div>
        <button ref={menuButton} className="menu-toggle" type="button" aria-label={menu ? "Close navigation" : "Open navigation"} aria-expanded={menu} aria-controls="site-navigation" onClick={() => {
          setMenu(!menu);
          setServicesOpen(false);
        }}>{menu ? <X /> : <Menu />}</button>
        <nav id="site-navigation" className="site-nav" aria-label="Main navigation" data-open={menu}>
          {navigation.map(({ label, href }) => {
            const current = pathname === normalize(href);
            const link = <Link href={href} aria-current={current ? "page" : undefined} onClick={close}>{label}</Link>;
            return href === servicesSection ? (
              <div
                key={href}
                className="nav-service"
                data-active={pathname.startsWith("/services/")}
                onPointerEnter={event => {
                  if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1024px) and (hover: hover)").matches) {
                    setServicesOpen(true);
                  }
                }}
                onPointerLeave={event => {
                  if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1024px) and (hover: hover)").matches &&
                    !event.currentTarget.contains(document.activeElement)) {
                    setServicesOpen(false);
                  }
                }}
                onBlur={event => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
                }}
              >
                <div className="nav-service-row">
                  <button className="nav-service-toggle" ref={servicesButton} type="button" aria-expanded={servicesOpen} aria-controls="service-navigation" onClick={() => setServicesOpen(open => !open)}>
                    {label}
                    <span className="nav-service-chevron"><ChevronDown size={16} strokeWidth={2.5} aria-hidden="true" /></span>
                  </button>
                </div>
                <div className="service-menu" id="service-navigation" hidden={!servicesOpen}>
                  <div className="service-menu-groups">
                    {serviceMenuGroups.map(({ title, entries }) => (
                      <div className="service-menu-group" key={title}>
                        <h2>{title}</h2>
                        <ul>
                          {entries.map(({ id, name }) => {
                            const path = servicePath(id);
                            return <li key={id}>
                              <Link href={path} aria-current={pathname === normalize(path) ? "page" : undefined} onClick={close}>
                                <span className="service-menu-icon"><SignalServiceIcon service={id} /></span>
                                <span>{name}</span>
                                <ArrowRight className="service-menu-arrow" size={16} aria-hidden="true" />
                              </Link>
                            </li>;
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="service-menu-footer">
                    <Link href={servicesSection} onClick={close}>Explore all services <ArrowRight size={16} aria-hidden="true" /></Link>
                    <Link className="button" data-cta="audit" href="/audit/" aria-haspopup="dialog" onNavigate={event => {
                      openAudit(event, menu ? menuButton.current : servicesButton.current);
                    }}>Get a Free Growth Audit</Link>
                  </div>
                </div>
              </div>
            ) : <div key={href}>{link}</div>;
          })}
          <Link className="button mobile-cta" data-cta="audit" href="/audit/" aria-haspopup="dialog" onNavigate={event => openAudit(event, menuButton.current)}>Get a Free Marketing Audit</Link>
        </nav>
        <Link className="button desktop-cta" data-cta="audit" href="/audit/" aria-haspopup="dialog" onNavigate={event => openAudit(event)}>Get a Free Marketing Audit</Link>
      </div>
      <AuditDialog ref={auditDialog} onClose={() => {
        auditReturnFocus.current?.focus();
        auditReturnFocus.current = null;
      }} />
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { navigation, servicesDirectoryPath } from "@/data/navigation";
import { auditContactPath, servicePath } from "@/data/route-slugs";
import { serviceGroups } from "@/lib/siteConfig";
import { SignalServiceIcon } from "@/components/home/signal-service-icon";
import { AuditDialog } from "./audit-dialog";
import "./header.css";

const normalize = (path: string) => path.replace(/\/$/, "") || "/";

export default function Header({ brand }: { brand: ReactNode }) {
  const pathname = normalize(usePathname());
  const [menu, setMenu] = useState(false);
  const [servicesMode, setServicesMode] = useState<"hover" | "toggle" | null>(null);
  const servicesOpen = servicesMode !== null;
  const menuButton = useRef<HTMLButtonElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const auditDialog = useRef<HTMLDialogElement>(null);
  const auditReturnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = auditDialog.current;
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, [pathname]);

  function close() {
    setMenu(false);
    setServicesMode(null);
  }

  function openAudit(event: MouseEvent<HTMLAnchorElement>, returnFocus: HTMLElement | null = event.currentTarget) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const dialog = auditDialog.current;
    if (!dialog || typeof dialog.showModal !== "function") return;
    event.preventDefault();
    auditReturnFocus.current = returnFocus;
    if (!dialog.open) dialog.showModal();
    close();
  }

  return (
    <header className="site-header" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }} onKeyDown={(event) => {
      if (event.key !== "Escape" || auditDialog.current?.open) return;
      if (servicesOpen) {
        setServicesMode(null);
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
          setServicesMode(null);
        }}>{menu ? <X /> : <Menu />}</button>
        <nav id="site-navigation" className="site-nav" aria-label="Main navigation" data-open={menu}>
          {navigation.map(({ label, href }) => {
            const current = pathname === normalize(href);
            const link = <Link href={href} aria-current={current ? "page" : undefined} onClick={close}>{label}</Link>;
            return href === servicesDirectoryPath ? (
              <div
                key={href}
                className="nav-service"
                data-active={current || pathname.startsWith("/services/")}
                onPointerEnter={event => {
                  if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1024px) and (hover: hover)").matches) {
                    setServicesMode(mode => mode ?? "hover");
                  }
                }}
                onPointerLeave={event => {
                  if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1024px) and (hover: hover)").matches &&
                    !event.currentTarget.contains(document.activeElement)) {
                    setServicesMode(mode => mode === "hover" ? null : mode);
                  }
                }}
                onBlur={event => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setServicesMode(null);
                }}
              >
                <div className="nav-service-row">
                  <button className="nav-service-toggle" ref={servicesButton} type="button" aria-expanded={servicesOpen} aria-controls="service-navigation" onClick={() => setServicesMode(mode => mode === "toggle" ? null : "toggle")}>
                    {label}
                    <span className="nav-service-chevron"><ChevronDown size={16} strokeWidth={2.5} aria-hidden="true" /></span>
                  </button>
                </div>
                <div className="service-menu" id="service-navigation" hidden={!servicesOpen}>
                  <div className="service-menu-groups">
                    {serviceGroups.map(({ title, entries }, index) => (
                      <div className="service-menu-group" key={title}>
                        <p className="service-menu-group-label" id={`service-menu-group-${index}`}>{title}</p>
                        <ul aria-labelledby={`service-menu-group-${index}`}>
                          {entries.map(({ id, name, shortDescription }) => {
                            const path = servicePath(id);
                            return <li key={id}>
                              <Link href={path} aria-current={pathname === normalize(path) ? "page" : undefined} onClick={close}>
                                <span className="service-menu-icon"><SignalServiceIcon service={id} /></span>
                                <span className="service-menu-copy">
                                  <span>{name}</span>
                                  <span className="service-menu-description">{shortDescription}</span>
                                </span>
                                <ArrowRight className="service-menu-arrow" size={16} aria-hidden="true" />
                              </Link>
                            </li>;
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="service-menu-cta">
                    <p className="service-menu-cta-title">Which service fits your goals?</p>
                    <p className="service-menu-cta-copy">Start with a marketing audit to find out where to focus.</p>
                    <Link className="button" data-cta="audit" href={auditContactPath} aria-haspopup="dialog" onClick={event => {
                      openAudit(event, menu ? menuButton.current : servicesButton.current);
                    }}>Get a Free Marketing Audit</Link>
                    <Link href={servicesDirectoryPath} onClick={close}>Explore all services <ArrowRight size={16} aria-hidden="true" /></Link>
                  </div>
                </div>
              </div>
            ) : <div key={href}>{link}</div>;
          })}
          <Link className="button mobile-cta" data-cta="audit" href={auditContactPath} aria-haspopup="dialog" onClick={event => openAudit(event, menuButton.current)}>Get a Free Marketing Audit <ArrowRight size={16} aria-hidden="true" /></Link>
        </nav>
        <Link className="button desktop-cta" data-cta="audit" href={auditContactPath} aria-haspopup="dialog" onClick={openAudit}>Get a Free Marketing Audit <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <AuditDialog ref={auditDialog} onClose={() => {
        auditReturnFocus.current?.focus();
        auditReturnFocus.current = null;
      }} />
    </header>
  );
}

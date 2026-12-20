"use client";

import {
  AudioLines,
  ChevronDown,
  CircleHelp,
  FileClock,
  LayoutDashboard,
  LogOut,
  Menu,
  Mic2,
  Settings2,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

const navigation = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/verify", label: "Quick Verify", icon: Sparkles },
  { href: "/sessions", label: "Live workspace", icon: Mic2 },
  { href: "/history", label: "Session history", icon: FileClock },
];

export function AppShell({
  children,
  breadcrumb,
}: {
  children: React.ReactNode;
  breadcrumb: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user.email ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function signOut() {
    const supabase = getSupabaseBrowserClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/auth");
  }

  return (
    <div className="app-shell">
      {menuOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-10 bg-slate-950/30 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <Link className="brand" href="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><AudioLines size={19} /></span>
          <span>TalkProof<small>Evidence, in conversation</small></span>
        </Link>
        <p className="nav-label">Workspace</p>
        <nav className="nav-list" aria-label="Main navigation">
          {navigation.map(({ href, label, icon: Icon }) => (
            <Link
              aria-current={pathname === href ? "page" : undefined}
              className={`nav-item ${pathname === href || (href !== "/" && pathname.startsWith(href)) ? "active" : ""}`}
              href={href}
              key={href}
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={17} strokeWidth={1.8} />
              {label}
            </Link>
          ))}
        </nav>
        <p className="nav-label">Preferences</p>
        <nav className="nav-list" aria-label="Preferences">
          <Link className={`nav-item ${pathname === "/settings" ? "active" : ""}`} href="/settings">
            <Settings2 size={17} strokeWidth={1.8} />
            Settings
          </Link>
          <a className="nav-item" href="mailto:support@talkproof.app">
            <CircleHelp size={17} strokeWidth={1.8} />
            Help & feedback
          </a>
        </nav>
        <div className="side-bottom">
          <div className="privacy-card">
            <strong><ShieldCheck size={14} color="#59c8aa" /> Evidence first</strong>
            <p>Every verdict links to retrieved sources. Uncertainty is a valid result.</p>
          </div>
          <div className="side-user">
            <span className="avatar">{email ? email.slice(0, 1).toUpperCase() : "G"}</span>
            <span className="user-meta">
              <strong>{email ?? "Guest workspace"}</strong>
              <span>{email ? "Signed in" : "Connect an account"}</span>
            </span>
            {email ? (
              <button aria-label="Sign out" onClick={signOut}><LogOut size={15} /></button>
            ) : (
              <Link aria-label="Sign in" href="/auth"><ChevronDown size={16} /></Link>
            )}
          </div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="flex items-center gap-3">
            <button aria-label="Open navigation" className="icon-button mobile-menu" onClick={() => setMenuOpen(true)}>
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
            <span className="breadcrumbs">TalkProof <span className="mx-2 text-slate-300">/</span> {breadcrumb}</span>
          </div>
          <div className="top-actions">
            <span className="hidden text-[10px] text-slate-400 sm:inline">Evidence-led · Human-reviewed</span>
            <Link className="button small" href="/verify"><Sparkles size={14} /> Verify a claim</Link>
          </div>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  );
}

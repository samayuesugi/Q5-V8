import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Q5Logo } from "./Q5Logo";
import { Button } from "@/components/ui/button";
import { LogOut, Wallet, ChevronDown, Sun, Moon, Menu, X, KeyRound, Settings } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { useWallet } from "@/lib/walletContext";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SettingsDrawer } from "@/components/SettingsDrawer";

function truncateAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function Navbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const { isLoggedIn, address, email, logout } = useWallet();
  const { theme, toggleTheme } = useTheme();

  const allLinks = [
    { href: "/vault",      label: "Dashboard" },
    { href: "/wallet",     label: "Wallet" },
    { href: "/bridge",     label: "Swap" },
    { href: "/governance", label: "Governance" },
  ];

  // Only show nav links after wallet is connected
  const links = isLoggedIn ? allLinks : [];

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
  };

  // On desktop, the sidebar handles everything when logged in
  if (isLoggedIn) {
    return (
      <>
        {/* Mobile-only top bar when logged in (sidebar is desktop nav) */}
        <nav className="md:hidden fixed top-0 left-0 right-0 z-50 glass-card rounded-none border-t-0 border-l-0 border-r-0 border-b border-primary/20">
          <div className="flex items-center justify-between px-4 py-3 gap-3">
            <Link href="/" className="flex items-center gap-2 cursor-pointer shrink-0">
              <Q5Logo />
              <span className="text-lg font-bold text-gradient">Q5 Protocol</span>
            </Link>
            <div className="flex items-center gap-2">
              <button onClick={toggleTheme} aria-label="Toggle theme"
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200">
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <button
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
                onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle mobile menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileOpen
                    ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><X size={18} /></motion.span>
                    : <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><Menu size={18} /></motion.span>}
                </AnimatePresence>
              </button>
            </div>
          </div>
          <AnimatePresence>
            {mobileOpen && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22, ease: "easeInOut" }}
                className="overflow-hidden border-t border-primary/10">
                <div className="px-4 py-3 flex flex-col gap-1">
                  {allLinks.map((link, i) => (
                    <motion.div key={link.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05, duration: 0.18 }}>
                      <Link href={link.href} onClick={() => setMobileOpen(false)}
                        className={`block text-sm font-medium py-2.5 px-3 rounded-lg transition-colors hover:bg-primary/10 hover:text-primary ${location === link.href ? "text-primary bg-primary/10" : "text-muted-foreground"}`}>
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                  <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: allLinks.length * 0.05 + 0.05, duration: 0.18 }}
                    className="pt-2 border-t border-primary/10 mt-2 space-y-2">
                    <Button onClick={() => { setMobileOpen(false); setSettingsOpen(true); }}
                      variant="outline"
                      className="w-full border-primary/20 text-muted-foreground hover:text-primary hover:bg-primary/10 h-11 rounded-xl">
                      <Settings size={15} className="mr-2" /> Settings
                    </Button>
                    <Button onClick={handleLogout} variant="outline"
                      className="w-full border-destructive/40 text-destructive hover:bg-destructive/10 h-11 rounded-xl">
                      <LogOut size={15} className="mr-2" /> Sign Out
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
        <SettingsDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      </>
    );
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card rounded-none border-t-0 border-l-0 border-r-0 border-b border-primary/20">
        <div className="flex items-center justify-between px-6 py-4 gap-4">
          <Link href="/" className="flex items-center gap-2 cursor-pointer shrink-0">
            <Q5Logo />
            <span className="text-xl font-bold text-gradient">Q5 Protocol</span>
          </Link>

          <div className="hidden md:flex items-center gap-5 flex-1 px-4">
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button onClick={toggleTheme} data-testid="button-toggle-theme" aria-label="Toggle theme"
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200">
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {isLoggedIn && address ? (
              <>
                {/* Settings gear icon */}
                <button
                  onClick={() => setSettingsOpen(true)}
                  aria-label="Settings"
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
                >
                  <Settings size={16} />
                </button>

                {/* Wallet address dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="flex items-center gap-2 bg-primary/10 text-primary border border-primary/40 hover:bg-primary/20 glow-primary px-3 md:px-4" data-testid="button-wallet-connected">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <Wallet size={14} />
                      <span className="font-mono text-sm hidden sm:inline">
                        {truncateAddress(address)}
                      </span>
                      <ChevronDown size={14} className="opacity-60" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-64 border border-primary/20">
                    <div className="px-3 py-2.5">
                      <p className="text-xs text-muted-foreground">Q5 Wallet</p>
                      {email && <p className="text-xs text-primary/80 font-medium mt-0.5">{email}</p>}
                      <p className="font-mono text-xs mt-1 break-all text-muted-foreground">
                        {address}
                      </p>
                      <p className="text-xs text-primary mt-1">20 Networks · Self-Custodial</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/wallet" className="cursor-pointer flex items-center">
                        <KeyRound size={14} className="mr-2" />
                        Manage Wallet
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="cursor-pointer"
                      onClick={() => setSettingsOpen(true)}
                    >
                      <Settings size={14} className="mr-2" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-destructive hover:text-destructive cursor-pointer focus:text-destructive"
                      onClick={handleLogout}
                      data-testid="button-disconnect-wallet"
                    >
                      <LogOut size={14} className="mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Link href="/wallet">
                <Button className="bg-primary text-white hover:bg-primary/90 glow-primary hidden sm:flex" data-testid="button-connect-wallet">
                  <Wallet size={14} className="mr-1.5" /> Open Wallet
                </Button>
              </Link>
            )}

            <button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
              onClick={() => setMobileOpen(!mobileOpen)} data-testid="button-mobile-menu" aria-label="Toggle mobile menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen
                  ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><X size={18} /></motion.span>
                  : <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><Menu size={18} /></motion.span>}
              </AnimatePresence>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22, ease: "easeInOut" }}
              className="md:hidden overflow-hidden border-t border-primary/10">
              <div className="px-6 py-4 flex flex-col gap-1">
                {links.map((link, i) => (
                  <motion.div key={link.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05, duration: 0.18 }}>
                    <Link href={link.href} onClick={() => setMobileOpen(false)}
                      className={`block text-sm font-medium py-2.5 px-3 rounded-lg transition-colors hover:bg-primary/10 hover:text-primary ${location === link.href ? "text-primary bg-primary/10" : "text-muted-foreground"}`}>
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: links.length * 0.05 + 0.05, duration: 0.18 }}
                  className="pt-2 border-t border-primary/10 mt-2 space-y-2"
                >
                  {!isLoggedIn ? (
                    <Link href="/wallet" onClick={() => setMobileOpen(false)}>
                      <Button className="w-full bg-primary text-white hover:bg-primary/90 glow-primary h-11 rounded-xl">
                        <Wallet size={15} className="mr-2" /> Open Wallet
                      </Button>
                    </Link>
                  ) : (
                    <>
                      <Button
                        onClick={() => { setMobileOpen(false); setSettingsOpen(true); }}
                        variant="outline"
                        className="w-full border-primary/20 text-muted-foreground hover:text-primary hover:bg-primary/10 h-11 rounded-xl"
                      >
                        <Settings size={15} className="mr-2" /> Settings
                      </Button>
                      <Button
                        onClick={handleLogout}
                        variant="outline"
                        className="w-full border-destructive/40 text-destructive hover:bg-destructive/10 h-11 rounded-xl"
                      >
                        <LogOut size={15} className="mr-2" /> Sign Out
                      </Button>
                    </>
                  )}
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Settings drawer — rendered outside nav to avoid z-index clipping */}
      <SettingsDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}

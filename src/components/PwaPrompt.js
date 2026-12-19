"use client";

import { useEffect, useState } from "react";
import { Bell, Download, X } from "lucide-react";

const PROMPT_KEY = "guideshala-pwa-last-prompt";
const INSTALLED_KEY = "guideshala-pwa-installed";
const PROMPT_INTERVAL = 7 * 24 * 60 * 60 * 1000;

export default function PwaPrompt() {
  const [installEvent, setInstallEvent] = useState(null);
  const [visible, setVisible] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [notification, setNotification] = useState("");

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
    if (standalone || localStorage.getItem(INSTALLED_KEY) === "1") {
      setInstalled(true);
      return;
    }
    const canShowPrompt = () => Date.now() - Number(localStorage.getItem(PROMPT_KEY) || 0) >= PROMPT_INTERVAL;
    const showPrompt = () => {
      if (!canShowPrompt()) return;
      localStorage.setItem(PROMPT_KEY, String(Date.now()));
      setVisible(true);
    };
    const onInstall = (event) => {
      event.preventDefault();
      setInstallEvent(event);
      showPrompt();
    };
    const onInstalled = () => {
      localStorage.setItem(INSTALLED_KEY, "1");
      setInstalled(true);
      setVisible(false);
    };
    window.addEventListener("beforeinstallprompt", onInstall);
    window.addEventListener("appinstalled", onInstalled);
    if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const timer = window.setTimeout(() => {
      showPrompt();
    }, 1800);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", onInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!installEvent) return;
    await installEvent.prompt();
    const choice = await installEvent.userChoice;
    if (choice.outcome === "accepted") {
      localStorage.setItem(INSTALLED_KEY, "1");
      setInstalled(true);
      setVisible(false);
    }
    setInstallEvent(null);
  }

  async function enableNotifications() {
    if (!("Notification" in window)) {
      setNotification("Notifications aren’t supported by this browser.");
      return;
    }
    const permission = await Notification.requestPermission();
    setNotification(permission === "granted" ? "Notifications enabled on this device." : "Permission wasn’t granted. You can change this in browser settings.");
  }

  if (!visible || installed) return null;
  return (
    <div className="pwa-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setVisible(false); }}>
      <section className="pwa-dialog" role="dialog" aria-modal="true" aria-labelledby="pwa-title">
        <button className="pwa-close" onClick={() => setVisible(false)} aria-label="Close"><X size={20} /></button>
        <div className="pwa-mark"><img src="/guideshala-logo-180-icon.png" alt="" /></div>
        <p className="pwa-eyebrow">YOUR GUIDANCE, ALWAYS CLOSE</p>
        <h2 id="pwa-title">Get GuideShala on your device</h2>
        <p className="pwa-copy">Install the app for a faster, full-screen experience and stay up to date with important reminders.</p>
        <button className="pwa-primary" onClick={install} disabled={!installEvent}><Download size={18} />{installEvent ? "Install app" : "Install from your browser menu"}</button>
        {!installEvent && <p className="pwa-hint">On iPhone or iPad, tap Share, then “Add to Home Screen”.</p>}
        <button className="pwa-secondary" onClick={enableNotifications}><Bell size={17} />Enable notifications</button>
        {notification && <p className="pwa-feedback" role="status">{notification}</p>}
      </section>
    </div>
  );
}

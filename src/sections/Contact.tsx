import DownloadCV from "../components/DownloadCV";
import { useEffect, useState } from "react";
import SectionLabel from "../components/SectionLabel";
import { profile, contact } from "../data/portfolio";
export default function Contact({ onCommand }: { onCommand: () => void }) {
  const [time, setTime] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    update();
    const id = setInterval(update, 1000 * 15);
    return () => clearInterval(id);
  }, []);
  return (
    <footer id="contact" className="block">
      <SectionLabel>Contact</SectionLabel>
      <div className="contact-status">
        <i />
        Open for internships &amp; collaborations
      </div>
      <h2 data-reveal>
        Let’s <em>connect</em>
      </h2>
      <div className="contact-links">
        <a
          className="social"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          Find me on LinkedIn ↗
        </a>
        <a
          className="social"
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>
        {contact.email && (
          <button
            className="social"

            onClick={async () => {
              try {
                await navigator.clipboard.writeText(contact.email);
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}
          >
            {copied ? "Copied!" : "Copy email"}
          </button>
        )}
        <DownloadCV className="social" />
      </div>
      <div className="foot">
        <span>© 2026 {profile.name}</span>
        <span>Jember, ID — {time} WIB</span>
        <button onClick={onCommand}>
          Commands <kbd>K</kbd>
        </button>
        <a href="#home">Back to top ↑</a>
      </div>
      <div className="footer-brand" aria-hidden="true">
        {profile.brand}
      </div>
    </footer>
  );
}

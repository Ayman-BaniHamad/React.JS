import React from "react";

function IconLink({ href, label, children }) {
  return (
    <a
      className="social-link"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
    >
      {children}
    </a>
  );
}

// Simple inline SVG icons (clean + lightweight)
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="social-ico" role="img" aria-hidden="true">
      <path
        fill="currentColor"
        d="M19.11 17.53c-.27-.14-1.62-.8-1.87-.89-.25-.09-.43-.14-.61.14-.18.27-.7.89-.86 1.07-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.34-.81-.72-1.35-1.6-1.51-1.87-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.48-.84-2.03-.22-.53-.45-.46-.61-.47l-.52-.01c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27 0 1.34.98 2.63 1.11 2.82.14.18 1.93 2.95 4.67 4.13.65.28 1.15.45 1.55.58.65.21 1.24.18 1.71.11.52-.08 1.62-.66 1.85-1.3.23-.64.23-1.18.16-1.3-.07-.12-.25-.2-.52-.34z"
      />
      <path
        fill="currentColor"
        d="M16.03 5.33c-5.9 0-10.7 4.8-10.7 10.7 0 1.85.47 3.66 1.36 5.26L5.33 26.67l5.54-1.3a10.65 10.65 0 0 0 5.16 1.33c5.9 0 10.7-4.8 10.7-10.7s-4.8-10.7-10.7-10.7zm0 19.62c-1.69 0-3.35-.45-4.8-1.3l-.34-.2-3.29.77.88-3.2-.22-.33a8.83 8.83 0 0 1-1.38-4.76c0-4.9 3.99-8.89 8.89-8.89 4.9 0 8.89 3.99 8.89 8.89 0 4.9-3.99 8.89-8.89 8.89z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="social-ico" role="img" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3z"
      />
      <path
        fill="currentColor"
        d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
      />
      <path fill="currentColor" d="M17.5 6.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="social-ico" role="img" aria-hidden="true">
      <path
        fill="currentColor"
        d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.7-1.6h1.5V5c-.3 0-1.4-.1-2.7-.1-2.7 0-4.6 1.6-4.6 4.6V11H7v3h2.9v8h3.6z"
      />
    </svg>
  );
}

function SnapchatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="social-ico" role="img" aria-hidden="true">
      {/* simple ghost-like silhouette */}
      <path
        fill="currentColor"
        d="M12 2c-2.9 0-5.2 2.3-5.2 5.2v3.2c0 .3-.2.6-.5.7l-1 .4c-.6.2-1 .8-.9 1.4.1.6.6 1 1.2 1.1.8.1 1.5.6 1.8 1.3.4.9 1.3 1.5 2.3 1.5.4 0 .8.1 1 .4.3.4.7.7 1.3.7s1-.3 1.3-.7c.2-.3.6-.4 1-.4 1 0 1.9-.6 2.3-1.5.3-.7 1-1.2 1.8-1.3.6-.1 1.1-.5 1.2-1.1.1-.6-.3-1.2-.9-1.4l-1-.4c-.3-.1-.5-.4-.5-.7V7.2C17.2 4.3 14.9 2 12 2z"
      />
    </svg>
  );
}

export default function Footer() {
  // ✅ Replace these with your real profile links
  const links = {
    whatsapp: "https://wa.me/966573765769", // put your number without +
    instagram: "https://instagram.com/ayman_banihamad",
    facebook: "https://facebook.com/ayman.aleid",
    snapchat: "https://snapchat.com/add/ayman_banihamad",
  };

  return (
    <footer className="footer">
      <div>© {new Date().getFullYear()} Arab Fields</div>

      <div className="footer-right">
        <div className="socials">
          <IconLink href={links.whatsapp} label="WhatsApp">
            <WhatsAppIcon />
          </IconLink>
          <IconLink href={links.instagram} label="Instagram">
            <InstagramIcon />
          </IconLink>
          <IconLink href={links.facebook} label="Facebook">
            <FacebookIcon />
          </IconLink>
          <IconLink href={links.snapchat} label="Snapchat">
            <SnapchatIcon />
          </IconLink>
        </div>
      </div>
    </footer>
  );
}
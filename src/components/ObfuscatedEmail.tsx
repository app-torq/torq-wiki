import React, {useState} from 'react';

/**
 * Renders the contact address without exposing a raw mailto: in static HTML.
 * Clicking reveals and triggers mailto: in the browser.
 */
export default function ObfuscatedEmail(): React.JSX.Element {
  const user = 'info';
  const domain = 'torq-app.tech';
  const [name, tld] = domain.split('.');
  const [revealed, setRevealed] = useState(false);

  const handleClick = () => {
    setRevealed(true);
    window.location.href = `mailto:${user}@${domain}`;
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      style={{
        background: 'none',
        border: 'none',
        padding: 0,
        font: 'inherit',
        color: 'var(--ifm-link-color)',
        textDecoration: 'underline',
        textUnderlineOffset: '2px',
        cursor: 'pointer',
      }}>
      {revealed ? `${user}@${domain}` : `${user} [at] ${name} [dot] ${tld}`}
    </button>
  );
}

import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [showCard, setShowCard] = useState(false);
  const [bg, setBg] = useState('#0b1020');

  function randomColor() {
    const r = Math.floor(Math.random() * 200) + 30;
    const g = Math.floor(Math.random() * 200) + 30;
    const b = Math.floor(Math.random() * 200) + 30;
    return `rgb(${r}, ${g}, ${b})`;
  }

  function handleIncrement() {
    setCount((c) => c + 1);
  }

  function handleToggleCard() {
    setShowCard((s) => !s);
  }

  function handleRandomBg() {
    const c = randomColor();
    setBg(c);
    document.body.style.transition = 'background-color 400ms ease';
    document.body.style.backgroundColor = c;
  }

  // safe public path helper (works with CRA PUBLIC_URL)
  const pub = (p) => `${process.env.PUBLIC_URL || ''}${p}`;

  return (
    <div style={{ minHeight: '100vh', background: bg }}>
      <style>{`
        :root {
          --brand-bg: #6a00a6;
          --brand-bg-2: #2600bc;
          --text: #638be0;
          --muted: #bc56ce;
        }

        body {
          margin: 20px;
          color: var(--text);
          font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          background: #000;
          line-height: 1.1;
          text-align: center;
        }

        header {
          background: linear-gradient(135deg, var(--brand-bg), var(--brand-bg-2));
          padding: 18px;
          border-radius: 10px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.6);
          margin: 8px 0 20px;
        }
        header h1 {
          margin: 0;
          color: #f104ca;
          font-size: clamp(1.8rem, 5vw, 3rem);
          font-weight: 800;
          letter-spacing: .5px;
        }

        main {
          max-width: 900px;
          margin: 0 auto 60px;
          color: #dfefff;
          padding: 8px;
        }

        .hero img {
          width: 70%;
          max-width: 360px;
          border-radius: 12px;
          box-shadow: 0 12px 36px rgba(0,0,0,0.6);
          margin: 12px 0 20px;
          display: block;
          margin-left: auto;
          margin-right: auto;
        }

        .gallery {
          margin-top: 30px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 24px;
          align-items: start;
        }
        .gallery img {
          width: 100%;
          aspect-ratio: 4 / 5;
          object-fit: cover;
          border-radius: 10px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.6);
          display: block;
        }

        /* interactive card styles */
        .interactive-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 28px;
        }
        .card {
          background: rgba(255,255,255,0.04);
          border-radius: 12px;
          padding: 20px;
          width: 420px;
          box-shadow: 0 6px 18px rgba(2,6,23,0.6);
          backdrop-filter: blur(6px);
          color: #fff;
        }
        .btn {
          appearance: none;
          border: 0;
          padding: 10px 14px;
          margin-right: 8px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
          color: #071028;
          transition: transform .12s ease, box-shadow .12s ease, opacity .12s;
        }
        .btn:active { transform: translateY(1px) scale(.99); }
        .btn-primary { background: linear-gradient(90deg,#7b61ff,#3ad0ff); box-shadow: 0 6px 16px rgba(60, 100, 255, 0.18); }
        .btn-ghost { background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02)); color: #fff; border: 1px solid rgba(255,255,255,0.06); }
        .btn-accent { background: linear-gradient(90deg,#ffd15c,#ff7ab6); color: #071028; }
        .count { font-size: 20px; font-weight: 700; display: inline-block; margin-left: 10px; background: rgba(0,0,0,0.18); padding: 6px 10px; border-radius: 8px; color: #fff; }
        .toggle-card { margin-top: 12px; padding: 12px; background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01)); border-radius: 10px; color: #dfefff; }

        /* ensure no accidental button appearance for images if image fails */
        .gallery img { outline: none; }
      `}</style>

      <header>
        <h1>Abhi Mahajan</h1>
      </header>

      <main>
        <p>This is my AKPSi deliverable.</p>
        <p>Computer Science class of 2029 | Hobbies: Soccer, music, movies, sports, hanging with friends, food.</p>

        <figure className="hero">
          <img src={pub('/Abhi_M.png')} alt="Abhi Mahajan" />
        </figure>

        <section className="gallery" aria-label="Favorites">
          <img src={pub('/Neymar.jpg')} alt="Neymar" />
          <img src={pub('/SPOT.png')} alt="Spotify logo" />
          <img src={pub('/TB.png')} alt="Favorite" />
        </section>

        <div className="interactive-wrap">
          <div className="card" role="region" aria-label="Interactive buttons card">
            <header style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <h2 style={{ margin: 0 }}>Abhis cool &amp; nice buttons</h2>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
                  Three buttons below — click them.... or not.
                </div>
              </div>
            </header>

            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
              <button className="btn btn-primary" onClick={handleIncrement} aria-label="increment counter">
                Click me
              </button>
              <span className="count">x{count}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
              <button className="btn btn-ghost" onClick={handleToggleCard} aria-pressed={showCard}>
                {showCard ? 'Hide' : 'Surprise'}
              </button>
              <div style={{ marginLeft: 10, color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>
                {showCard ? 'Card visible' : 'Reveal a little card'}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center' }}>
              <button className="btn btn-accent" onClick={handleRandomBg}>
                Randomize background
              </button>
              <div style={{ marginLeft: 10, color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>
              </div>
            </div>

            {showCard && (
              <div className="toggle-card" role="region" aria-live="polite">
                <strong>Hello!</strong> You clicked this cool little button. Have a great day! 🙂
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
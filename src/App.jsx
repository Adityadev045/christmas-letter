import React from 'react';

function ChristmasTree() {
  const ornaments = [
    [174, 54], [145, 101], [202, 117], [117, 158],
    [226, 178], [90, 210], [200, 230], [143, 256]
  ];

  return (
    <div className="tree-container" aria-label="A Christmas tree made from red and green thread">
      <svg className="christmas-tree" viewBox="0 0 320 310" role="img" aria-hidden="true">
        <path
          d="M160 12 L145 42 L174 54 L128 78 L192 91 L112 119 L207 132 L91 163 L226 178 L69 210 L248 228 L48 255 L270 275"
          fill="none" stroke="#176b43" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"
        />
        <path
          d="M160 12 L176 40 L145 57 L188 76 L119 96 L202 117 L99 140 L224 161 L76 187 L244 210 L53 235 L266 259"
          fill="none" stroke="#b21e35" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"
        />
        <path d="M160 0 L164 10 L175 10 L166 17 L169 28 L160 21 L151 28 L154 17 L145 10 L156 10 Z" fill="#d5a13b" />
        {ornaments.map(([x, y], index) => (
          <circle key={index} cx={x} cy={y} r="5" fill="#c69b42" stroke="#805b22" strokeWidth="1.5" />
        ))}
        <path d="M150 277 L143 300 M160 277 L160 303 M170 277 L180 300" stroke="#70402b" strokeWidth="6" strokeLinecap="round" fill="none" />
      </svg>
      <span className="tree-sparkle sparkle-one">✦</span>
      <span className="tree-sparkle sparkle-two">✧</span>
    </div>
  );
}

export default function App() {
  return (
    <main className="page">
      <span className="background-decoration decoration-one">✦</span>
      <span className="background-decoration decoration-two">❄</span>
      <span className="background-decoration decoration-three">✧</span>

      <article className="letter">
        <div className="top-label"><span>✦</span> A LITTLE CHRISTMAS MAGIC <span>✦</span></div>
        <ChristmasTree />
        <h1 className="greeting">Merry Christmas</h1>
        <div className="divider" aria-hidden="true">❧</div>
        <p className="message">
          Wishing you a Merry Christmas filled with love, joy, peace and happiness.
          May this festive season bring beautiful moments and endless blessings in your life.
        </p>
        <p className="closing">With warm wishes,</p>
        <p className="signature">Aditya <span aria-label="heart">♥</span></p>
        <div className="bottom-decoration" aria-hidden="true">
          <span>❦</span><span className="bottom-star">✧</span><span>❦</span>
        </div>
      </article>
    </main>
  );
}

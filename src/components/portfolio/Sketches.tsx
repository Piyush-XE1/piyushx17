import type { ReactNode } from "react";

/* ============================================================================
 *  SKETCHES
 *  The page's illustrations, in one language: a ballpoint outline with a loose
 *  marigold block sitting slightly out of register behind it. All decorative,
 *  so all hidden from assistive tech.
 *
 *  <Line> strokes carry pathLength="1" and draw themselves in the order given
 *  by --n; <g className="sk-fill"> blocks fade in underneath.
 * ==========================================================================*/

function Line({ d, n = 0, thin = false }: { d: string; n?: number; thin?: boolean }) {
  return (
    <path
      d={d}
      pathLength={1}
      className={thin ? "sk-line is-thin" : "sk-line"}
      style={{ "--n": n } as React.CSSProperties}
    />
  );
}

function Sketch({
  box,
  className,
  children,
}: {
  box: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={box}
      className={`sketch ${className}`}
      aria-hidden="true"
      focusable="false"
      data-reveal
    >
      {children}
    </svg>
  );
}

/** Folded paper plane, nose to the upper right. Shared by three scenes. */
export function PlaneShape() {
  return (
    <>
      <path className="plane-wing" d="M4 34L96 4L58 74L42 50Z" />
      <path className="plane-fold" d="M42 50L96 4L46 72Z" />
      <path className="plane-edge" d="M4 34L96 4L58 74L42 50ZM42 50L96 4M42 50L46 72L52 65" />
    </>
  );
}

/** The plane in the hero: it flies in on load, then hangs on the breeze. */
export function HeroPlane() {
  return (
    <div className="hero-plane" aria-hidden="true" data-scene>
      <svg viewBox="0 0 260 130" className="hero-plane-trail" focusable="false">
        <path d="M4 118C44 126 92 116 104 84S84 34 66 52S84 100 132 88S196 58 222 44" />
      </svg>
      <span className="hero-plane-fly">
        <svg viewBox="0 0 100 80" className="plane" focusable="false">
          <PlaneShape />
        </svg>
      </span>
    </div>
  );
}

/** The back of an open laptop. The hero's stickers are stuck to its lid. */
export function Laptop() {
  return (
    <svg viewBox="0 0 420 300" className="laptop" aria-hidden="true" focusable="false">
      <path className="laptop-block" d="M44 34H400Q412 34 412 46V262H32V46Q32 34 44 34Z" />
      <path className="laptop-lid" d="M42 18H378Q392 18 392 32V250H28V32Q28 18 42 18Z" />
      <g className="laptop-hatch">
        <path d="M300 250L392 158M318 250L392 176M336 250L392 194M354 250L392 212M372 250L392 230" />
      </g>
      <path
        className="laptop-line"
        pathLength={1}
        d="M42 18H378Q392 18 392 32V250H28V32Q28 18 42 18Z"
      />
      <path className="laptop-base" d="M6 250H414L402 272Q399 277 392 277H28Q21 277 18 272Z" />
      <path
        className="laptop-line"
        pathLength={1}
        d="M160 250Q164 260 174 260H246Q256 260 260 250"
      />
      <path className="laptop-ground" d="M0 288C90 284 180 292 270 287S390 289 420 286" />
    </svg>
  );
}

/** An instant camera that flashes and pushes out a print. */
export function Camera() {
  return (
    <Sketch box="0 0 340 330" className="sketch-camera">
      <g className="camera-print">
        <path className="sk-paper" d="M102 190H238V312H102Z" />
        <path className="sk-ink" d="M114 200H226V282H114Z" />
        <path className="camera-hill" d="M114 282L150 238L174 262L196 230L226 270V282Z" />
      </g>
      <g className="sk-fill">
        <path d="M52 66H306V222H52Z" />
      </g>
      <path
        className="sk-paper"
        d="M54 52H282Q294 52 294 64V196Q294 208 282 208H54Q42 208 42 196V64Q42 52 54 52Z"
      />
      <Line
        d="M54 52H282Q294 52 294 64V196Q294 208 282 208H54Q42 208 42 196V64Q42 52 54 52Z"
        n={0}
      />
      <Line d="M42 172H294" n={1} thin />
      <Line d="M76 190H260" n={2} />
      <Line d="M168 66A48 48 0 1 1 167.900 66Z" n={1} />
      <Line d="M168 82A32 32 0 1 1 167.900 82Z" n={2} />
      <path className="sk-ink" d="M168 98A16 16 0 1 1 167.900 98Z" />
      <path className="sk-glint" d="M162 104A9 9 0 0 1 171 105" />
      <Line d="M60 68H104V94H60Z" n={2} />
      <Line d="M234 68H276V98H234Z" n={2} />
      <Line d="M66 52V40H92V52" n={3} />
      <g className="camera-flash">
        <path d="M82 28V4M54 36L38 16M110 36L128 16M32 62L6 56M34 88L10 100" />
      </g>
    </Sketch>
  );
}

/** A climb with five camps on it, one for each year in the log. */
export function Mountain() {
  return (
    <Sketch box="0 0 460 300" className="sketch-mountain">
      <g className="sk-fill">
        <circle cx="352" cy="74" r="44" />
      </g>
      <g className="mountain-cloud">
        <path
          className="sk-paper"
          d="M52 96Q40 96 40 84T56 72Q62 52 84 58Q98 42 116 58Q136 58 134 78Q146 82 140 96Z"
        />
        <Line
          d="M52 96Q40 96 40 84T56 72Q62 52 84 58Q98 42 116 58Q136 58 134 78Q146 82 140 96Z"
          n={3}
          thin
        />
      </g>
      <path className="sk-paper" d="M10 280L128 142L176 190L268 58L342 170L372 136L450 280Z" />
      <Line d="M10 280L128 142L176 190L268 58L342 170L372 136L450 280" n={0} />
      <Line d="M232 110L252 124L266 106L284 126L302 110" n={1} thin />
      <Line d="M106 168L122 176L134 162L148 164" n={1} thin />
      <Line d="M300 240L336 190M320 250L356 200M340 260L376 210M360 268L394 222" n={2} thin />
      <Line d="M2 281C120 277 300 285 458 280" n={1} />
      <path
        className="mountain-route"
        d="M44 272C96 262 118 236 104 214S150 206 186 224S246 210 226 178S262 142 268 62"
      />
      <g className="mountain-camps">
        <circle cx="44" cy="272" r="6" />
        <circle cx="104" cy="214" r="6" />
        <circle cx="186" cy="224" r="6" />
        <circle cx="226" cy="178" r="6" />
      </g>
      <Line d="M268 58V14" n={4} />
      <path className="mountain-flag" d="M268 14L304 25L268 38Z" />
    </Sketch>
  );
}

/** Pencil, brush and ruler in a cup, on the blueprint. */
export function PencilCup() {
  return (
    <Sketch box="0 0 300 320" className="sketch-cup">
      <g className="cup-tool" style={{ "--n": 0 } as React.CSSProperties}>
        <path className="sk-paper" d="M78 196L48 62L58 26L82 54L112 190Z" />
        <Line d="M78 196L48 62L58 26L82 54L112 190M48 62L82 54M54 42L68 39M65 58L95 192" n={1} />
      </g>
      <g className="cup-tool" style={{ "--n": 1 } as React.CSSProperties}>
        <path className="sk-paper" d="M126 200V20H168V200Z" />
        <Line
          d="M126 200V20H168V200M168 40H154M168 60H146M168 80H154M168 100H146M168 120H154M168 140H146"
          n={2}
        />
      </g>
      <g className="cup-tool" style={{ "--n": 2 } as React.CSSProperties}>
        <path className="sk-gold" d="M218 70Q206 40 240 12Q252 48 236 74Z" />
        <Line
          d="M186 196L218 70L236 74L206 198M218 70Q206 40 240 12Q252 48 236 74M214 86L232 90"
          n={3}
        />
      </g>
      <path className="sk-gold" d="M66 164H246L230 304H84Z" />
      <path className="sk-paper" d="M56 154H236L220 294H74Z" />
      <Line d="M56 154H236L220 294H74Z" n={0} />
      <Line d="M60 180H233M71 268H223" n={1} thin />
      <Line d="M126 208L104 226L126 244M166 208L188 226L166 244M154 202L138 250" n={4} />
    </Sketch>
  );
}

/** Night sky over the contact section, crossed by the plane. */
export function NightFlight() {
  return (
    <div className="night" aria-hidden="true" data-reveal data-scene>
      <svg viewBox="0 0 640 420" className="night-sky" focusable="false">
        <g className="night-stars">
          <path d="M70 60V84M58 72H82M61 63L79 81M79 63L61 81" />
          <path d="M560 250V270M550 260H570M553 253L567 267M567 253L553 267" />
          <path d="M250 34V50M242 42H258" />
          <path d="M604 120V134M597 127H611" />
          <path d="M170 210V224M163 217H177" />
        </g>
        <path className="night-moon" d="M420 14A46 46 0 1 0 466 78A38 38 0 0 1 420 14Z" />
        <path
          className="night-trail"
          d="M10 390C120 400 236 360 250 268S176 150 128 206S186 330 300 282S420 190 462 166"
        />
      </svg>
      <span className="night-plane">
        <svg viewBox="0 0 100 80" className="plane" focusable="false">
          <PlaneShape />
        </svg>
      </span>
    </div>
  );
}

/** A margin drawing for each year of the log. */
const YEAR_SKETCHES: Record<string, readonly string[]> = {
  // a phone with a prompt on it
  "2021": [
    "M22 6H50Q56 6 56 12V68Q56 74 50 74H22Q16 74 16 68V12Q16 6 22 6Z",
    "M26 28L34 36L26 44M38 46H47",
    "M32 66H40",
  ],
  // an open book
  "2023": [
    "M40 20Q24 8 6 14V62Q24 56 40 68Q56 56 74 62V14Q56 8 40 20Z",
    "M40 20V68",
    "M14 26Q24 24 32 30M14 38Q24 36 32 42M48 30Q56 24 66 26M48 42Q56 36 66 38",
  ],
  // a snake after its apple
  "2024": [
    "M6 62H34Q44 62 44 52T34 42H22Q12 42 12 32T22 22H52",
    "M52 22Q64 22 64 16T52 12Q44 14 46 22",
    "M66 40Q74 34 76 44T66 56T56 44T66 40Q66 34 70 31",
  ],
  // a closed book, bookmarked
  "2025": [
    "M18 10H64V64H18Q10 64 10 56V18Q10 10 18 10Z",
    "M10 56Q10 48 18 48H64M18 64Q10 72 18 72H64V64",
    "M44 10V32L50 26L56 32V10",
  ],
  // a rocket
  "2026": [
    "M40 4Q58 20 54 50H26Q22 20 40 4Z",
    "M26 34L12 50V60L27 50M54 34L68 50V60L53 50",
    "M40 20A7 7 0 1 1 39.900 20ZM33 58L30 70M40 58V76M47 58L50 70",
  ],
};

export function YearSketch({ year }: { year: string }) {
  const lines = YEAR_SKETCHES[year];
  if (!lines) return null;
  return (
    <svg viewBox="0 0 80 80" className="entry-sketch" aria-hidden="true" focusable="false">
      {lines.map((d, index) => (
        <Line key={d} d={d} n={index} />
      ))}
    </svg>
  );
}

/* ---------------------------------------------------------------------------
 *  Torn paper edge. Generated from a fixed seed, so server and client agree.
 * -------------------------------------------------------------------------*/
function tornPath(seed: number, depth: number): string {
  let state = seed;
  const next = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  const points: string[] = [];
  let drift = 0;
  for (let x = 0; x <= 1440; x += 9) {
    drift = Math.max(-1, Math.min(1, drift + (next() - 0.5) * 0.7));
    const y = 18 + drift * 7 + (next() - 0.5) * 5 + depth;
    points.push(`${x} ${y.toFixed(1)}`);
  }
  return `M0 48L${points.join("L")}L1440 48Z`;
}

const TEARS = [7, 4211, 90533].map((seed) => ({
  fibre: tornPath(seed, -5),
  sheet: tornPath(seed, 0),
}));

/** Sits on top of a section, so its sheet looks torn off over the last one. */
export function TornEdge({ variant }: { variant: 0 | 1 | 2 }) {
  return (
    <svg
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      className="torn"
      aria-hidden="true"
      focusable="false"
    >
      <path className="torn-fibre" d={TEARS[variant].fibre} />
      <path className="torn-sheet" d={TEARS[variant].sheet} />
    </svg>
  );
}

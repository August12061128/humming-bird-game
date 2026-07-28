const shots = [
  {
    src: "./media/classroom.png",
    alt: "Students sit an exam in a dimly lit classroom",
    label: "01 / CLASSROOM",
    caption: "The bell stopped. The exam did not.",
    className: "shot-wide",
  },
  {
    src: "./media/hallway.png",
    alt: "The seventh-floor corridor of the school",
    label: "02 / SEVENTH FLOOR",
    caption: "Seven floors. Each one holds a memory that was forced into silence.",
    className: "shot-pano",
  },
  {
    src: "./media/restroom.png",
    alt: "A dark school restroom",
    label: "03 / RESTROOM",
    caption: "Hiding in a room does not mean you are safe.",
    className: "shot-wide",
  },
  {
    src: "./media/diary.png",
    alt: "The worn cover of Xu Yuan's diary",
    label: "04 / XU YUAN'S DIARY",
    caption: "Scattered entries are leading you back to the truth.",
    className: "shot-tall",
  },
  {
    src: "./media/teachers-office.png",
    alt: "Top-down view of the teachers' office from the game",
    label: "05 / TEACHERS' OFFICE",
    caption: "Every desk keeps a record. Every drawer keeps a secret.",
    className: "shot-wide",
  },
  {
    src: "./media/director-office.png",
    alt: "Top-down view of the discipline director's office from the game",
    label: "06 / DIRECTOR'S OFFICE",
    caption: "The rules were written here. So were the punishments.",
    className: "shot-wide",
  },
  {
    src: "./media/carved-classroom.png",
    alt: "A classroom with Roman numerals carved into its walls",
    label: "07 / CARVED CLASSROOM",
    caption: "The numbers on the wall are not decoration.",
    className: "shot-wide",
  },
];

const characters = [
  {
    src: "./media/student-sprite.png",
    name: "THE STUDENT",
    file: "SUBJECT / 01",
    alt: "Pixel-art student character sprite from Humming Bird",
  },
  {
    src: "./media/teacher-sprite.png",
    name: "THE TEACHER",
    file: "SUBJECT / 02",
    alt: "Pixel-art teacher character sprite from Humming Bird",
  },
  {
    src: "./media/headteacher-sprite.png",
    name: "THE HEAD TEACHER",
    file: "SUBJECT / 03",
    alt: "Pixel-art head teacher character sprite from Humming Bird",
  },
  {
    src: "./media/pursuer-sprite.png",
    name: "THE PURSUER",
    file: "SUBJECT / 04",
    alt: "Pixel-art school bell pursuer character sprite from Humming Bird",
  },
];

const chapters = [
  ["EXPLORE", "Cross seven floors of classrooms, offices, and corridors in search of clues."],
  ["DECIDE", "Separate rules from lies. Every choice changes how you understand this nightmare."],
  ["ESCAPE", "Before the bell rings again, face the obsession and the past that are hunting you."],
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Humming Bird home">
          <span className="brand-mark">HB</span>
          <span>HUMMING BIRD</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#story">STORY</a>
          <a href="#trailer">TRAILER</a>
          <a href="#play">PLAY</a>
          <a href="#gallery">GALLERY</a>
          <a href="#creators">CREATORS</a>
        </nav>
        <span className="status"><i /> 2026 · IN DEVELOPMENT</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-noise" />
        <div className="hero-copy">
          <p className="eyebrow">A 2D PSYCHOLOGICAL HORROR GAME</p>
          <h1 aria-label="Humming Bird">
            <span className="title-blue">HUMMING</span>
            <span className="title-red">BIRD</span>
          </h1>
          <p className="hero-cn">MEMORY · MIRROR · IDENTITY</p>
          <p className="tagline">The final exam is over.<br />Senior year is not.</p>
          <div className="hero-actions">
            <a className="primary-action" href="#trailer"><span>▶</span> WATCH THE INTRO</a>
            <a className="text-action" href="#story">ENTER THE MEMORY <span>↓</span></a>
          </div>
        </div>
        <div className="hero-poster">
          <img src="./media/poster.png" alt="Humming Bird game poster with a school gate and hummingbirds in red-and-blue glitch art" />
          <div className="poster-stamp">CASE FILE<br /><b>07—16</b></div>
        </div>
        <div className="scroll-cue">SCROLL TO REMEMBER <span>↓</span></div>
      </section>

      <section className="manifesto" id="story">
        <div className="section-index">01 — THE LOOP</div>
        <div className="story-lead">
          <p className="eyebrow red">STORY</p>
          <h2>The last exam is over.<br />You wake up <span>before the bell.</span></h2>
        </div>
        <div className="story-body">
          <p>Xu Yuan wakes in a classroom she knows too well. The blackboard, the desks, the corridor—everything looks like the school in her memory, except there is no way out.</p>
          <p>This seven-storey school was built from anxiety, rules, and obsession. Gather scattered books and diary pages, decipher the rules hidden in each classroom, and recover the past you chose to forget while the discipline director and something unknown watch from the dark.</p>
          <blockquote>“No matter how fast the hummingbird flies, it cannot escape the self in the mirror.”</blockquote>
        </div>
      </section>

      <section className="trailer-section" id="trailer">
        <div className="section-head">
          <div>
            <p className="eyebrow">INTRODUCTION VIDEO</p>
            <h2>The memory begins to play</h2>
          </div>
          <p className="section-note">HEADPHONES RECOMMENDED<br />NO SIGNAL / 00:15</p>
        </div>
        <div className="video-frame">
          <div className="video-corners" />
          <video controls preload="metadata" poster="./media/mirror.png" aria-label="Humming Bird game introduction video">
            <source src="./media/humming-bird-intro.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
          <div className="rec">● REC</div>
          <div className="camera-id">CAM 07 / MEMORY MIRROR</div>
        </div>
      </section>

      <section className="pillars" aria-labelledby="gameplay-title">
        <div className="section-index">02 — HOW TO SURVIVE</div>
        <p className="eyebrow red">GAMEPLAY</p>
        <h2 id="gameplay-title">Explore · Decide · Escape</h2>
        <div className="pillar-grid">
          {chapters.map(([title, copy], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <div className="signal" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="play-section" id="play">
        <div className="play-intro">
          <p className="eyebrow red">ENTER THE SCHOOL</p>
          <h2>Choose how<br />you remember.</h2>
          <p>Download the complete Windows build or enter the nightmare instantly in your browser.</p>
        </div>
        <div className="play-options">
          <article className="play-card download-card">
            <span className="play-number">01 / WINDOWS BUILD</span>
            <div>
              <p className="play-kicker">FULL GAME PACKAGE</p>
              <h3>
                <a
                  href="https://github.com/August12061128/humming-bird-game/releases/download/windows-build-v1/Humming-Bird-Windows.zip"
                  download
                  aria-label="Download the Humming Bird Windows EXE package"
                >
                  EXE
                </a>
              </h3>
              <p>Download the complete Windows game folder as a ZIP archive. Extract it, then launch <strong>My project (1).exe</strong>.</p>
            </div>
            <a
              className="play-action"
              href="https://github.com/August12061128/humming-bird-game/releases/download/windows-build-v1/Humming-Bird-Windows.zip"
              download
            >
              DOWNLOAD EXE <span>↓</span>
            </a>
          </article>
          <article className="play-card web-card">
            <span className="play-number">02 / WEB BUILD</span>
            <div>
              <p className="play-kicker">UNITY PLAY</p>
              <h3>HTML</h3>
              <p>Play Humming Bird online with no installation. A modern desktop browser is recommended.</p>
            </div>
            <a
              className="play-action"
              href="https://play.unity.com/en/games/cc13c10f-ec5f-4f36-9d5b-4d74f5867364/hummingbird"
              target="_blank"
              rel="noreferrer"
            >
              PLAY HTML VERSION <span>↗</span>
            </a>
          </article>
          <article className="play-card launcher-card">
            <span className="play-number">03 / WEBSITE FILE</span>
            <div>
              <p className="play-kicker">ONE-CLICK LAUNCHER</p>
              <h3>FILE</h3>
              <p>Download a standalone HTML shortcut. Double-click the file after downloading to open this website automatically in your default browser.</p>
            </div>
            <a
              className="play-action"
              href="https://github.com/August12061128/humming-bird-game/releases/download/windows-build-v1/Humming-Bird-Website.html"
              download
            >
              DOWNLOAD HTML <span>↓</span>
            </a>
          </article>
        </div>
      </section>

      <section className="gallery" id="gallery">
        <div className="section-head">
          <div>
            <p className="eyebrow">ARCHIVE / SCREENSHOTS</p>
            <h2>Recovered school footage</h2>
          </div>
          <p className="section-note">FOUND FOOTAGE<br />11 FILES RECOVERED</p>
        </div>
        <div className="gallery-grid">
          {shots.map((shot) => (
            <figure className={shot.className} key={shot.src}>
              <div className="image-wrap">
                <img src={shot.src} alt={shot.alt} loading="lazy" />
                <span className="scanline" />
              </div>
              <figcaption>
                <span>{shot.label}</span>
                <p>{shot.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="character-archive">
          <div className="character-heading">
            <div>
              <p className="eyebrow red">CHARACTER FILES</p>
              <h3>Figures inside the memory</h3>
            </div>
            <p>ORIGINAL IN-GAME SPRITES<br />4 SUBJECTS IDENTIFIED</p>
          </div>
          <div className="character-grid">
            {characters.map((character) => (
              <figure className="character-card" key={character.name}>
                <div className="character-sprite">
                  <span className="character-code">{character.file}</span>
                  <img src={character.src} alt={character.alt} loading="lazy" />
                </div>
                <figcaption>
                  <span>{character.file}</span>
                  <strong>{character.name}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="creators" id="creators">
        <div className="creator-image">
          <img src="./media/mirror.png" alt="The protagonist faces their reflection and a hummingbird in the mirror" loading="lazy" />
        </div>
        <div className="creator-copy">
          <p className="eyebrow red">03 — THE CREATORS</p>
          <h2>OK-La</h2>
          <p className="creator-intro">An independent game team exploring the narrative boundaries between school memories, rule-based horror, and psychological fear.</p>
          <div className="credits credits-unified">
            <div>
              <span>CREATED BY</span>
              <strong>ZOU HUISIYU &amp; ZHANG YUE</strong>
            </div>
          </div>
          <div className="workshop">
            <span>NUS SOC</span>
            <p>SUMMER WORKSHOP 2026<br />SWS3007_07</p>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-bird">H<span>U</span>MMING BIRD</div>
        <p>HAS IT BROUGHT MY LIFE BACK?</p>
        <div className="footer-bottom">
          <span>© 2026 ZOU HUISIYU &amp; ZHANG YUE</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}

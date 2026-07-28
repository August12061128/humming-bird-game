const shots = [
  {
    src: "./media/classroom.png",
    alt: "昏暗教室内，学生们背对镜头坐着考试",
    label: "01 / 教室",
    caption: "钟声停了，考试却没有结束。",
    className: "shot-wide",
  },
  {
    src: "./media/hallway.png",
    alt: "七楼教学楼走廊",
    label: "02 / 七楼",
    caption: "七层教学楼，每一层都藏着一段被压抑的记忆。",
    className: "shot-pano",
  },
  {
    src: "./media/restroom.png",
    alt: "昏暗的学校男洗手间",
    label: "03 / 洗手间",
    caption: "躲进房间，不代表已经安全。",
    className: "shot-wide",
  },
  {
    src: "./media/diary.png",
    alt: "写着许愿日记的旧笔记本封面",
    label: "04 / 许愿日记",
    caption: "散落的日记，正在把你带回真相。",
    className: "shot-tall",
  },
];

const chapters = [
  ["探索", "穿行于七层教学楼，在教室、办公室与走廊中寻找线索。"],
  ["判断", "分辨规则与谎言。每一次选择都会改变你理解这场噩梦的方式。"],
  ["逃离", "在铃声再次响起之前，直面追逐你的执念与过去。"],
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Humming Bird 首页">
          <span className="brand-mark">HB</span>
          <span>HUMMING BIRD</span>
        </a>
        <nav aria-label="主导航">
          <a href="#story">故事</a>
          <a href="#trailer">预告</a>
          <a href="#gallery">画面</a>
          <a href="#creators">制作</a>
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
          <p className="hero-cn">蜂鸟</p>
          <p className="tagline">高考结束了。<br />高三，却没有结束。</p>
          <div className="hero-actions">
            <a className="primary-action" href="#trailer"><span>▶</span> 观看引入影像</a>
            <a className="text-action" href="#story">进入记忆 <span>↓</span></a>
          </div>
        </div>
        <div className="hero-poster">
          <img src="./media/poster.png" alt="Humming Bird 游戏海报，红蓝故障风格的校门与蜂鸟意象" />
          <div className="poster-stamp">CASE FILE<br /><b>07—16</b></div>
        </div>
        <div className="scroll-cue">SCROLL TO REMEMBER <span>↓</span></div>
      </section>

      <section className="manifesto" id="story">
        <div className="section-index">01 — THE LOOP</div>
        <div className="story-lead">
          <p className="eyebrow red">故事简介 / STORY</p>
          <h2>当最后一场考试结束，<br />你却在<span>铃响之前</span>醒来。</h2>
        </div>
        <div className="story-body">
          <p>主角许愿从一场熟悉的课堂中醒来。黑板、课桌、走廊，一切都像记忆中的学校——唯独没有出口。</p>
          <p>这是一座由焦虑、规则与执念构成的七层教学楼。收集散落的书本与日记，破解教室里的规则，在教导主任与未知追逐者的注视下，一层层找回被自己遗忘的过去。</p>
          <blockquote>“蜂鸟飞得再快，也逃不过镜中的自己。”</blockquote>
        </div>
      </section>

      <section className="trailer-section" id="trailer">
        <div className="section-head">
          <div>
            <p className="eyebrow">INTRODUCTION VIDEO</p>
            <h2>记忆开始回放</h2>
          </div>
          <p className="section-note">建议佩戴耳机<br />NO SIGNAL / 00:28</p>
        </div>
        <div className="video-frame">
          <div className="video-corners" />
          <video controls preload="metadata" poster="./media/mirror.png" aria-label="Humming Bird 游戏引入视频">
            <source src="./media/humming-bird-intro.mp4" type="video/mp4" />
            你的浏览器暂不支持视频播放。
          </video>
          <div className="rec">● REC</div>
          <div className="camera-id">CAM 07 / MEMORY MIRROR</div>
        </div>
      </section>

      <section className="pillars" aria-labelledby="gameplay-title">
        <div className="section-index">02 — HOW TO SURVIVE</div>
        <p className="eyebrow red">游戏内容 / GAMEPLAY</p>
        <h2 id="gameplay-title">探索 · 判断 · 逃离</h2>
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

      <section className="gallery" id="gallery">
        <div className="section-head">
          <div>
            <p className="eyebrow">ARCHIVE / SCREENSHOTS</p>
            <h2>校内影像档案</h2>
          </div>
          <p className="section-note">FOUND FOOTAGE<br />4 FILES RECOVERED</p>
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
      </section>

      <section className="creators" id="creators">
        <div className="creator-image">
          <img src="./media/mirror.png" alt="主角面对镜子中的自己与蜂鸟" loading="lazy" />
        </div>
        <div className="creator-copy">
          <p className="eyebrow red">03 — THE MAKERS</p>
          <h2>OK-La</h2>
          <p className="creator-intro">一支从校园记忆、规则怪谈与心理惊悚中寻找叙事边界的独立游戏小组。</p>
          <div className="credits">
            <div>
              <span>制作人 / 游戏设计</span>
              <strong>ZOU HUISIYU</strong>
            </div>
            <div>
              <span>美术 / 技术实现</span>
              <strong>ZHANG YUE</strong>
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
          <span>© 2026 OK-LA TEAM</span>
          <a href="#top">返回顶部 ↑</a>
        </div>
      </footer>
    </main>
  );
}

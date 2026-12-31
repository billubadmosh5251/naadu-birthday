
import React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Pause,
  Play,
  Volume2,
  VolumeX,
  Sparkles,
  Stars,
  Gift,
  MailOpen,
  ChevronDown
} from "lucide-react";

const birthday = new Date("2027-01-02T05:00:00Z");

function getCountdown() {
  const diff = Math.max(0, birthday.getTime() - Date.now());

  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff <= 0
  };
}

function Starscape() {
  const stars = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        left: `${(i * 37.17) % 100}%`,
        top: `${(i * 61.31) % 100}%`,
        delay: `${(i % 9) * -0.7}s`,
        size: i % 7 === 0 ? 3 : 1 + (i % 2)
      })),
    []
  );

  return (
    <div className="starscape">
      {stars.map((star, i) => (
        <i
          key={i}
          style={{
            left: star.left,
            top: star.top,
            animationDelay: star.delay,
            width: star.size,
            height: star.size
          }}
        />
      ))}
      <div className="nebula nebula-one" />
      <div className="nebula nebula-two" />
    </div>
  );
}

function BirthdayLock() {
  const [count, setCount] = useState(getCountdown);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(getCountdown());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="birthday-lock">
      <Starscape />

      <div className="lock-content page-enter">
        <div className="lock-heart">♡</div>

        <p className="lock-label">
          A LITTLE SURPRISE FOR YOU
        </p>

        <h1>
          Not just <span>yet,</span>
          <br />
          my love...
        </h1>

        <p className="lock-message">
          Your special day is almost here, Naadu.
          <br />
          Something beautiful is waiting for you. 🩷
        </p>

        <div className="lock-countdown">
          <div>
            <strong>{count.days}</strong>
            <span>DAYS</span>
          </div>

          <div>
            <strong>{String(count.hours).padStart(2, "0")}</strong>
            <span>HOURS</span>
          </div>

          <div>
            <strong>{String(count.minutes).padStart(2, "0")}</strong>
            <span>MINUTES</span>
          </div>

          <div>
            <strong>{String(count.seconds).padStart(2, "0")}</strong>
            <span>SECONDS</span>
          </div>
        </div>

        <p className="lock-bottom">
          Until midnight, January 2nd ✨
        </p>

        <div className="lock-divider" />

        <p className="lock-signature">
          Made with love, just for you ♡
        </p>
      </div>

      <div className="lock-footer">
        A LITTLE UNIVERSE FOR NAADU ✦
      </div>
    </main>
  );
}

export default function App() {
  const [page, setPage] = useState(0);
  const [count, setCount] = useState(getCountdown);
  const [letterOpen, setLetterOpen] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);

  const [musicChoice, setMusicChoice] = useState("snowman");
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const audioRef = useRef(null);
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(getCountdown());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch("/memories/photos.json")
      .then((response) => response.json())
      .then((data) => setPhotos(Array.isArray(data) ? data : []))
      .catch(() => setPhotos([]));
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.pause();

    audioRef.current.src =
      musicChoice === "snowman"
        ? "/music/Sia%20-%20Snowman.mp3"
        : "/music/jvke-her.mp3";

    audioRef.current.load();

    if (playing) {
      audioRef.current.play().catch(() => setPlaying(false));
    }
  }, [musicChoice]);

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.volume = muted ? 0 : 0.05;

    if (playing) {
      audioRef.current.play().catch(() => setPlaying(false));
    } else {
      audioRef.current.pause();
    }
  }, [playing, muted]);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (playing) {
      setPlaying(false);
      return;
    }

    try {
      await audioRef.current.play();
      setPlaying(true);
    } catch {
      alert("Add your MP3 song to the public/music folder first!");
    }
  };

  const next = () => {
    setPage((p) => Math.min(3, p + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const back = () => {
    setPage((p) => Math.max(0, p - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Birthday lock: unlock automatically at Melvindale midnight.
  if (!count.done) {
    return <BirthdayLock />;
  }

  return (
    <main className="app-shell">
      <Starscape />

      <audio ref={audioRef} loop />

      <header className="topbar">
        <button className="brand" onClick={() => setPage(0)}>
          <span className="brand-heart">♡</span>
          a little universe
        </button>

        <div className="top-actions">
          <select
            className="song-select"
            value={musicChoice}
            onChange={(e) => setMusicChoice(e.target.value)}
          >
            <option value="snowman">Snowman · Sia</option>
            <option value="her">her · JVKE</option>
          </select>

          <button
            className="icon-button"
            onClick={toggleMusic}
            aria-label="Toggle music"
          >
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>

          <button
            className="icon-button sound-button"
            onClick={() => setMuted((v) => !v)}
          >
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        </div>
      </header>

      <div className="page-dots">
        {[0, 1, 2, 3].map((i) => (
          <button
            key={i}
            className={page === i ? "active" : ""}
            onClick={() => setPage(i)}
            aria-label={`Page ${i + 1}`}
          />
        ))}
      </div>

      {page === 0 && (
        <section className="hero page-enter">
          <div className="eyebrow">
            <Sparkles size={14} />
            MADE WITH ALL MY HEART
            <Sparkles size={14} />
          </div>

          <div className="orbit-wrap">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="orbit-core">
              <span>♡</span>
            </div>
            <div className="orbit-spark s1">✦</div>
            <div className="orbit-spark s2">✧</div>
          </div>

          <p className="script">to my favourite person</p>

          <h1>
            Happy Birthday,
            <br />
            <em>Naadu</em>
            <span className="pink-heart">♡</span>
          </h1>

          <p className="hero-copy">
            A whole little universe, made just to celebrate you.
          </p>

          <div className="countdown-card">
            <div className="countdown-heading">
              <span />
              THE MAGIC BEGINS IN
              <span />
            </div>

            {count.done ? (
              <div className="birthday-now">
                It's your day, my love! 🩷
              </div>
            ) : (
              <div className="countdown">
                {[
                  [count.days, "DAYS"],
                  [count.hours, "HOURS"],
                  [count.minutes, "MINS"],
                  [count.seconds, "SECS"]
                ].map(([number, label]) => (
                  <div className="time-unit" key={label}>
                    <strong>{String(number).padStart(2, "0")}</strong>
                    <small>{label}</small>
                  </div>
                ))}
              </div>
            )}

            <div className="timezone-note">
              counting down to midnight in Melvindale ✧
            </div>
          </div>

          <button className="primary-button" onClick={next}>
            ENTER OUR UNIVERSE
            <ArrowRight size={17} />
          </button>

          <div className="scroll-hint">
            <ChevronDown size={15} />
            a little something for you
          </div>
        </section>
      )}

      {page === 1 && (
        <section className="content-page page-enter">
          <div className="section-kicker">
            <Stars size={15} />
            CHAPTER ONE
          </div>

          <h2>
            Our little <em>memories</em>
          </h2>

          <p className="section-subtitle">
            Little moments, big feelings. Every one of them means
            something to me.
          </p>

          {photos.length > 0 ? (
            <div className="memory-grid">
              {photos.map((photo, i) => (
                <figure className={`polaroid p${i % 4}`} key={photo.src}>
                  <img src={photo.src} alt={`Our memory ${i + 1}`} />
                  <figcaption>
                    {[
                      "a moment to keep ♡",
                      "one of my favourites",
                      "you make me smile",
                      "forever in my heart"
                    ][i % 4]}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="empty-gallery">
              <div className="empty-icon">
                <Heart size={28} />
              </div>

              <h3>Our memories go here</h3>

              <p>
                Drop your favourite photos into
                <code> public/memories </code>
                and they'll appear here automatically after you
                run the project again.
              </p>

              <div className="photo-placeholders">
                <div>♡</div>
                <div>✧</div>
                <div>♡</div>
              </div>

              <span className="tiny-note">
                waiting for our pictures…
              </span>
            </div>
          )}

          <div className="memory-note">
            “If I could keep any moments in a jar, I'd fill it
            with the ones that have you in them.”
          </div>

          <div className="nav-row">
            <button className="back-button" onClick={back}>
              <ArrowLeft size={16} />
              BACK
            </button>

            <button className="primary-button" onClick={next}>
              NEXT CHAPTER
              <ArrowRight size={17} />
            </button>
          </div>
        </section>
      )}

      {page === 2 && (
        <section className="content-page letter-page page-enter">
          <div className="section-kicker">
            <MailOpen size={15} />
            CHAPTER TWO
          </div>

          <h2>
            A letter <em>for you</em>
          </h2>

          <p className="section-subtitle">
            A few words I hope you'll keep close.
          </p>

          <div
            className={`envelope-scene ${letterOpen ? "opened" : ""}`}
            onClick={() => setLetterOpen((v) => !v)}
          >
            <div className="envelope-shadow" />

            <div className="letter-paper">
              <div className="letter-inner">
                <div className="letter-top">
                  TO MY LOVE <span>♡</span>
                </div>

                <h3>My dearest Naadu, 🩷</h3>

                <p>
                  Happy Birthday, my love! 🎂💕 I wish I could be there
                  beside you today, celebrating every little moment with you.
                </p>

                <p>
                  You make my days brighter, my smiles bigger, and my
                  world a little more beautiful. 🌷✨
                </p>

                <p>
                  No matter how many miles are between us, you will
                  always have a special place in my heart. 🌎💗
                </p>

                <p>
                  I hope this year brings you endless happiness,
                  beautiful memories, and everything you've ever wished for. 🦋
                </p>

                <p className="letter-sign">
                  Always yours, 🤍
                  <br />
                  <b>your Meet ♡</b>
                </p>
              </div>
            </div>

            <div className="envelope-body">
              <div className="envelope-flap" />
              <div className="envelope-seal">♡</div>
            </div>
          </div>

          <button
            className="text-button"
            onClick={() => setLetterOpen((v) => !v)}
          >
            {letterOpen
              ? "CLOSE THE LETTER"
              : "TAP THE ENVELOPE TO OPEN"}
            <span>♡</span>
          </button>

          <div className="nav-row">
            <button className="back-button" onClick={back}>
              <ArrowLeft size={16} />
              BACK
            </button>

            <button className="primary-button" onClick={next}>
              ONE LAST THING
              <ArrowRight size={17} />
            </button>
          </div>
        </section>
      )}

      {page === 3 && (
        <section className="content-page final-page page-enter">
          <div className="section-kicker">
            <Gift size={15} />
            THE FINAL SURPRISE
          </div>

          <h2>
            Just for <em>you</em>
          </h2>

          <p className="section-subtitle">
            There's one more little thing waiting…
          </p>

          <button
            className={`gift-scene ${giftOpen ? "gift-open" : ""}`}
            onClick={() => setGiftOpen((v) => !v)}
            aria-label="Open birthday gift"
          >
            <div className="gift-glow" />
            <div className="gift-lid">
              <span className="ribbon ribbon-lid" />
            </div>
            <div className="gift-box">
              <span className="ribbon ribbon-box" />
            </div>
            <div className="gift-bow">
              <i />
              <i />
            </div>
            <div className="gift-sparkles">✦　✧　✦</div>
          </button>

          {giftOpen ? (
            <div className="gift-message page-enter">
              <div className="big-heart">♡</div>
              <h3>You are my favourite kind of magic.</h3>
              <p>
                Happy Birthday, my love. I hope you never forget
                how precious you are to me. No matter how many
                miles are between us, I'm always cheering for you.
              </p>
              <div className="forever">
                LOTS OF LOVE, ALWAYS — MEET 🩷
              </div>
            </div>
          ) : (
            <button
              className="primary-button reveal-button"
              onClick={() => setGiftOpen(true)}
            >
              OPEN YOUR GIFT
              <Heart size={16} />
            </button>
          )}

          <div className="final-footer">
            made with love, just for Naadu <span>♡</span>
          </div>

          <div className="nav-row">
            <button className="back-button" onClick={back}>
              <ArrowLeft size={16} />
              BACK
            </button>

            <button
              className="back-button"
              onClick={() => {
                setPage(0);
                setGiftOpen(false);
                setLetterOpen(false);
              }}
            >
              START AGAIN ↻
            </button>
          </div>
        </section>
      )}

      <footer className="site-footer">
        A LITTLE UNIVERSE FOR NAADU
        <span>✦</span>
        2027
      </footer>
    </main>
  );
}

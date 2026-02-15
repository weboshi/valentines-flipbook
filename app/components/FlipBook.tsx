"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { pages, PageSpread } from "../data/pages";

/* ─── Embers (floating particles) ─── */
function Embers() {
  const [embers, setEmbers] = useState<
    { id: number; left: string; delay: string; duration: string; size: number }[]
  >([]);

  useEffect(() => {
    const arr = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${6 + Math.random() * 8}s`,
      size: 2 + Math.random() * 2,
    }));
    setEmbers(arr);
  }, []);

  return (
    <>
      {embers.map((e) => (
        <div
          key={e.id}
          className="ember"
          style={{
            left: e.left,
            bottom: "-10px",
            animationDelay: e.delay,
            animationDuration: e.duration,
            width: e.size,
            height: e.size,
          }}
        />
      ))}
    </>
  );
}

/* ─── Decorative Divider ─── */
function Divider({ symbol = "⚔" }: { symbol?: string }) {
  return (
    <div className="divider-ornament my-4">
      <span
        style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: 14,
          color: "var(--gold-dim)",
        }}
      >
        {symbol}
      </span>
    </div>
  );
}

/* ─── Cover Page ─── */
function CoverPage({ spread }: { spread: PageSpread }) {
  return (
    <div
      className="h-full flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #1a1208 0%, #2d1f0d 50%, #1a1208 100%)",
        boxShadow: "inset 0 0 100px rgba(0,0,0,0.5)",
      }}
    >
      {/* Decorative border */}
      <div
        className="absolute inset-4 border-2 pointer-events-none"
        style={{
          borderColor: "var(--gold-dim)",
          opacity: 0.3,
        }}
      />
      <div
        className="absolute inset-8 border pointer-events-none"
        style={{
          borderColor: "var(--gold-dim)",
          opacity: 0.2,
        }}
      />

      {/* Top ornament */}
      <div
        className="mb-8"
        style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: 32,
          color: "var(--gold-dim)",
          opacity: 0.6,
        }}
      >
        ❧
      </div>

      {/* Title */}
      <h1
        className="text-center px-8 leading-tight"
        style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: "clamp(28px, 5vw, 48px)",
          color: "var(--gold)",
          fontWeight: 700,
          textShadow: "0 0 30px rgba(212, 175, 55, 0.4)",
          letterSpacing: 4,
        }}
      >
        {spread.title}
      </h1>

      {/* Subtitle divider */}
      <div className="flex items-center gap-4 my-8">
        <div
          className="w-16 h-px"
          style={{ background: "linear-gradient(90deg, transparent, var(--gold-dim))" }}
        />
        <span
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 18,
            color: "var(--gold-dim)",
          }}
        >
          ⚔
        </span>
        <div
          className="w-16 h-px"
          style={{ background: "linear-gradient(90deg, var(--gold-dim), transparent)" }}
        />
      </div>

      {/* Subtitle */}
      <p
        className="tracking-[6px] uppercase"
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "clamp(10px, 1.5vw, 14px)",
          color: "var(--gold-dim)",
          opacity: 0.7,
        }}
      >
        A Tale of a Bald Knight and a Basic Princess of the Seven Kingdoms
      </p>

      {/* Bottom ornament */}
      <div
        className="mt-12"
        style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: 24,
          color: "var(--gold-dim)",
          opacity: 0.4,
        }}
      >
        ✦ ✦ ✦
      </div>

      {/* Click to begin hint */}
      <p
        className="absolute bottom-8 tracking-[3px] uppercase animate-pulse"
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: 11,
          color: "var(--gold-dim)",
          opacity: 0.5,
        }}
      >
        Click to begin your journey
      </p>
    </div>
  );
}

/* ─── Question Gate Page ─── */
function QuestionGatePage({
  spread,
  onAnswerCorrect,
}: {
  spread: PageSpread;
  onAnswerCorrect?: () => void;
}) {
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [shaking, setShaking] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSubmit = useCallback(() => {
    if (!spread.question) return;
    const correct =
      answer.trim().toLowerCase() === spread.question.answer.toLowerCase();
    if (correct) {
      setFeedback("correct");
      setAnswered(true);
      setTimeout(() => onAnswerCorrect?.(), 600);
    } else {
      setFeedback("wrong");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      setTimeout(() => setFeedback(null), 2000);
    }
  }, [answer, spread.question, onAnswerCorrect]);

  const handleYesClick = useCallback(() => {
    setFeedback("correct");
    setAnswered(true);
    setTimeout(() => onAnswerCorrect?.(), 600);
  }, [onAnswerCorrect]);

  const handleNoHover = useCallback(() => {
    // Jump to a random position within the container
    const maxX = 200;
    const maxY = 150;
    const newX = (Math.random() - 0.5) * maxX * 2;
    const newY = (Math.random() - 0.5) * maxY * 2;
    setNoButtonPos({ x: newX, y: newY });
  }, []);

  useEffect(() => {
    setAnswer("");
    setFeedback(null);
    setShaking(false);
    setAnswered(false);
    setNoButtonPos({ x: 0, y: 0 });
  }, [spread.id]);

  return (
    <div
      className="h-full flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #1a1208 0%, #2d1f0d 50%, #1a1208 100%)",
        boxShadow: "inset 0 0 100px rgba(0,0,0,0.5)",
      }}
    >
      {/* Decorative border */}
      <div
        className="absolute inset-4 border-2 pointer-events-none"
        style={{
          borderColor: "var(--blood-red)",
          opacity: 0.3,
        }}
      />

      {/* Crossed swords icon */}
      <div
        className="mb-6"
        style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: 48,
          color: "var(--blood-red)",
          opacity: 0.8,
        }}
      >
        ⚔
      </div>

      {/* Title */}
      <h2
        className="text-center px-8 mb-2 tracking-[4px] uppercase"
        style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: "clamp(20px, 3vw, 28px)",
          color: "var(--gold)",
          fontWeight: 700,
        }}
      >
        {spread.title}
      </h2>

      {/* Description text */}
      {spread.text && (
        <p
          className="text-center px-8 mb-4 max-w-lg"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(14px, 1.8vw, 18px)",
            color: "var(--gold-dim)",
            lineHeight: 1.6,
          }}
        >
          {spread.text}
        </p>
      )}

      <Divider symbol="⚔" />

      {/* Question */}
      {spread.question && !answered && (
        <div ref={containerRef} className="px-8 max-w-lg text-center">
          <p
            className="mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(18px, 2.5vw, 24px)",
              color: "var(--parchment)",
              fontWeight: 600,
              fontStyle: "italic",
            }}
          >
            {spread.question.prompt}
          </p>

          {spread.question.isYesNo ? (
            /* Yes/No buttons */
            <div className="flex gap-6 justify-center items-center relative" style={{ minHeight: 100 }}>
              <button
                className="submit-btn px-8 py-3"
                onClick={handleYesClick}
                style={{
                  fontSize: 18,
                  background: "linear-gradient(180deg, var(--gold) 0%, #b8960c 100%)",
                }}
              >
                Yes
              </button>
              <motion.button
                className="submit-btn px-8 py-3"
                onClick={handleNoHover}
                onMouseEnter={handleNoHover}
                onTouchStart={handleNoHover}
                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                style={{
                  fontSize: 18,
                  background: "linear-gradient(180deg, #8b0000 0%, #5c0000 100%)",
                }}
              >
                No
              </motion.button>
            </div>
          ) : (
            /* Text input */
            <>
              <div className={`flex gap-3 justify-center ${shaking ? "shake" : ""}`}>
                <input
                  type="text"
                  className="question-input flex-1 max-w-xs"
                  placeholder="Speak your answer..."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  disabled={answered}
                />
                <button
                  className="submit-btn"
                  onClick={handleSubmit}
                  disabled={answered}
                >
                  Answer
                </button>
              </div>

              {spread.question.hint && feedback !== "correct" && (
                <p
                  className="mt-4 italic"
                  style={{
                    fontSize: 14,
                    color: "var(--gold-dim)",
                    opacity: 0.7,
                  }}
                >
                  Hint: {spread.question.hint}
                </p>
              )}

              {feedback === "wrong" && (
                <motion.p
                  className="feedback-error mt-4"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Incorrect. Try again.
                </motion.p>
              )}
            </>
          )}
        </div>
      )}

      {/* Victory state */}
      {answered && (
        <motion.div
          className="text-center px-8 max-w-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          {spread.question?.isYesNo ? (
            /* Valentine victory message */
            <>
              <p
                className="tracking-[4px] uppercase mb-4"
                style={{
                  fontFamily: "'Cinzel Decorative', serif",
                  fontSize: "clamp(24px, 4vw, 36px)",
                  color: "var(--gold)",
                  fontWeight: 700,
                  textShadow: "0 0 30px rgba(212, 175, 55, 0.6)",
                }}
              >
                You made the right choice!
              </p>
              <p
                className="mb-4"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(16px, 2vw, 20px)",
                  color: "var(--parchment)",
                  lineHeight: 1.8,
                }}
              >
                Go to the usual spot to choose from gowns of old Valyrian silk, from a time before the Doom. Things were sluttier.
              </p>
              <p
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "clamp(14px, 1.8vw, 18px)",
                  color: "var(--gold)",
                  fontWeight: 600,
                }}
              >
                You will ride to feast in Castle Meteora at 5:30.
              </p>
            </>
          ) : (
            /* Regular victory message */
            <>
              <p
                className="tracking-[8px] uppercase mb-4"
                style={{
                  fontFamily: "'Cinzel Decorative', serif",
                  fontSize: "clamp(32px, 5vw, 48px)",
                  color: "var(--gold)",
                  fontWeight: 700,
                  textShadow: "0 0 30px rgba(212, 175, 55, 0.6)",
                }}
              >
                Victory
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(16px, 2vw, 20px)",
                  color: "var(--gold-dim)",
                  fontStyle: "italic",
                }}
              >
                The knight has fallen. Use the arrow to continue.
              </p>
            </>
          )}
        </motion.div>
      )}
    </div>
  );
}

/* ─── Left Page (Text) ─── */
function TextPage({ spread }: { spread: PageSpread }) {
  return (
    <div className="parchment-bg page-shadow-left h-full flex flex-col relative overflow-hidden">
      <div className="page-content flex-1 overflow-y-auto flex flex-col">
        {/* Chapter label */}
        {spread.chapter && (
          <p
            className="tracking-[4px] uppercase mb-2"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 11,
              color: "var(--gold-dim)",
            }}
          >
            {spread.chapter}
          </p>
        )}

        {/* Title */}
        <h2
          className="mb-4 leading-tight"
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: "clamp(20px, 3vw, 28px)",
            color: "var(--ink)",
            fontWeight: 700,
          }}
        >
          {spread.title}
        </h2>

        <Divider />

        {/* Body text */}
        <div className="flex-1">
          {spread.text.split("\n\n").map((para, i) => (
            <p
              key={i}
              className="mb-4 leading-relaxed"
              style={{
                fontSize: "clamp(15px, 1.8vw, 18px)",
                color: "var(--ink-light)",
                textIndent: i > 0 ? "2em" : 0,
                lineHeight: 1.75,
              }}
            >
              {para}
            </p>
          ))}
        </div>

        {/* Quote */}
        {spread.quote && (
          <div className="mt-auto pt-4">
            <Divider symbol="❧" />
            <blockquote
              className="italic text-center mt-3"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(15px, 1.8vw, 19px)",
                color: "var(--blood-red)",
                fontWeight: 500,
              }}
            >
              &ldquo;{spread.quote}&rdquo;
            </blockquote>
            {spread.quoteAuthor && (
              <p
                className="text-center mt-1 tracking-wider"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: 11,
                  color: "var(--gold-dim)",
                }}
              >
                — {spread.quoteAuthor}
              </p>
            )}
          </div>
        )}

        {/* House Words */}
        {spread.houseWords && (
          <div className="pt-4">
            <Divider symbol="⚔" />
            <p
              className="text-center mt-2 tracking-wider uppercase"
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: 10,
                color: "var(--gold-dim)",
                opacity: 0.7,
              }}
            >
              House Words
            </p>
            <p
              className="italic text-center mt-1"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(14px, 1.6vw, 17px)",
                color: "var(--gold)",
                fontWeight: 600,
              }}
            >
              &ldquo;{spread.houseWords}&rdquo;
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Right Page (Image) ─── */
function ImagePage({
  spread,
  onAnswerCorrect,
}: {
  spread: PageSpread;
  onAnswerCorrect?: () => void;
}) {
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [shaking, setShaking] = useState(false);
  const [answered, setAnswered] = useState(false);

  const handleSubmit = useCallback(() => {
    if (!spread.question) return;
    const correct =
      answer.trim().toLowerCase() === spread.question.answer.toLowerCase();
    if (correct) {
      setFeedback("correct");
      setAnswered(true);
      setTimeout(() => onAnswerCorrect?.(), 600);
    } else {
      setFeedback("wrong");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      setTimeout(() => setFeedback(null), 2000);
    }
  }, [answer, spread.question, onAnswerCorrect]);

  // Reset state when spread changes
  useEffect(() => {
    setAnswer("");
    setFeedback(null);
    setShaking(false);
    setAnswered(false);
  }, [spread.id]);

  return (
    <div className="parchment-bg page-shadow-right h-full flex flex-col relative overflow-hidden">
      <div className="page-content flex-1 overflow-y-auto flex flex-col">
        {/* Image */}
        <div className="image-frame mb-6 flex-1 min-h-0">
          <img
            src={spread.imageUrl}
            alt={spread.imageAlt}
            className="w-full h-full object-cover"
            style={{ maxHeight: spread.question ? "220px" : "100%" }}
          />
        </div>

        {/* Caption */}
        {spread.imageCaption && (
          <p
            className="text-center mb-4 italic"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 14,
              color: "var(--ink-light)",
              opacity: 0.7,
            }}
          >
            {spread.imageCaption}
          </p>
        )}

        {/* Question Gate */}
        {spread.question && (
          <div className="mt-auto">
            <Divider symbol="🔒" />

            <div className="mt-4">
              <p
                className="mb-1 tracking-wider uppercase"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: 11,
                  color: "var(--blood-red)",
                  letterSpacing: 3,
                }}
              >
                You must answer to proceed
              </p>
              <p
                className="mb-4"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(16px, 1.8vw, 20px)",
                  color: "var(--ink)",
                  fontWeight: 600,
                  fontStyle: "italic",
                }}
              >
                {spread.question.prompt}
              </p>

              <div className={`flex gap-3 ${shaking ? "shake" : ""}`}>
                <input
                  type="text"
                  className="question-input flex-1"
                  placeholder="Speak your answer..."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  disabled={answered}
                />
                <button
                  className="submit-btn flex-shrink-0"
                  onClick={handleSubmit}
                  disabled={answered}
                >
                  Speak
                </button>
              </div>

              {/* Hint */}
              {spread.question.hint && !answered && feedback !== "correct" && (
                <p
                  className="mt-2 italic"
                  style={{
                    fontSize: 13,
                    color: "var(--gold-dim)",
                    opacity: 0.7,
                  }}
                >
                  Hint: {spread.question.hint}
                </p>
              )}

              {/* Feedback */}
              {feedback === "correct" && (
                <motion.div
                  className="mt-4 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <p
                    className="tracking-[6px] uppercase mb-3"
                    style={{
                      fontFamily: "'Cinzel Decorative', serif",
                      fontSize: "clamp(24px, 4vw, 32px)",
                      color: "var(--gold)",
                      fontWeight: 700,
                      textShadow: "0 0 20px rgba(212, 175, 55, 0.5)",
                    }}
                  >
                    Victory
                  </p>
                  <p
                    className="text-sm mb-3"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "var(--gold-dim)",
                      fontStyle: "italic",
                    }}
                  >
                    The knight has fallen. Continue your journey.
                  </p>
                </motion.div>
              )}
              {feedback === "wrong" && (
                <motion.p
                  className="feedback-error mt-3"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  ✦ Incorrect. The gates remain sealed. ✦
                </motion.p>
              )}
            </div>
          </div>
        )}

        {/* Page number area */}
        {!spread.question && (
          <div className="mt-auto">
            <Divider symbol="✦" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Navigation Arrow SVG ─── */
function ArrowLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

/* ─── Main FlipBook Component ─── */
export default function FlipBook() {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0); // -1 = prev, 1 = next
  const [questionUnlocked, setQuestionUnlocked] = useState<Set<number>>(
    new Set()
  );
  const [isMobile, setIsMobile] = useState(false);
  const bookRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const spread = pages[currentPage];
  const hasQuestion = !!spread.question;
  const isLocked = hasQuestion && !questionUnlocked.has(spread.id);

  const canGoNext = currentPage < pages.length - 1 && !isLocked;
  const canGoPrev = currentPage > 0;

  const goNext = useCallback(() => {
    if (!canGoNext) return;
    setDirection(1);
    setCurrentPage((p) => p + 1);
  }, [canGoNext]);

  const goPrev = useCallback(() => {
    if (!canGoPrev) return;
    setDirection(-1);
    setCurrentPage((p) => p - 1);
  }, [canGoPrev]);

  const handleQuestionAnswered = useCallback(() => {
    setQuestionUnlocked((prev) => new Set(prev).add(spread.id));
  }, [spread.id]);

  // Keyboard nav
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrev]);

  const pageVariants = {
    enter: (dir: number) => ({
      rotateY: dir > 0 ? 4 : -4,
      opacity: 0,
      scale: 0.97,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      rotateY: dir > 0 ? -4 : 4,
      opacity: 0,
      scale: 0.97,
    }),
  };

  return (
    <div className="h-dvh w-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Atmospheric background */}
      <div className="atmosphere" />
      <Embers />
      <div className="vignette" />

      {/* Title / Header */}
      <motion.div
        className="relative z-10 text-center mb-4 md:mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <h1
          className="title-glow tracking-[6px] md:tracking-[10px]"
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: "clamp(14px, 2.5vw, 22px)",
            color: "var(--gold)",
            fontWeight: 400,
            textTransform: "uppercase",
          }}
        >
          The Chronicles of Puenteros
        </h1>
        <p
          className="mt-1 tracking-[3px]"
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(9px, 1.2vw, 11px)",
            color: "var(--gold-dim)",
            opacity: 0.6,
            textTransform: "uppercase",
          }}
        >

        </p>
      </motion.div>

      {/* Book Container */}
      <div className="relative z-10 flex items-center gap-4 md:gap-8 px-4 w-full max-w-7xl justify-center">
        {/* Prev Arrow */}
        <button
          className="nav-arrow flex-shrink-0"
          onClick={goPrev}
          disabled={!canGoPrev}
          aria-label="Previous page"
        >
          <ArrowLeft />
        </button>

        {/* The Book */}
        <div
          ref={bookRef}
          className="relative flex-1"
          style={{
            maxWidth: isMobile ? "500px" : "1200px",
            aspectRatio: isMobile ? "3/4" : "16/9",
            perspective: "1500px",
          }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentPage}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: 0.5,
                ease: [0.22, 0.68, 0.36, 1],
              }}
              className="absolute inset-0"
              style={{ transformStyle: "preserve-3d" }}
            >
              {spread.isCover ? (
                /* Cover page - full width */
                <CoverPage spread={spread} />
              ) : spread.isQuestionGate ? (
                /* Question gate page - full width */
                <QuestionGatePage
                  spread={spread}
                  onAnswerCorrect={handleQuestionAnswered}
                />
              ) : isMobile ? (
                /* Mobile: stacked pages */
                <div className="h-full flex flex-col gap-[2px]">
                  <div className="flex-1 min-h-0">
                    <TextPage spread={spread} />
                  </div>
                  <div className="flex-1 min-h-0">
                    <ImagePage
                      spread={spread}
                      onAnswerCorrect={handleQuestionAnswered}
                    />
                  </div>
                </div>
              ) : (
                /* Desktop: side-by-side book spread */
                <div className="h-full flex">
                  {/* Spine */}
                  <div className="flex-1 min-w-0">
                    <TextPage spread={spread} />
                  </div>
                  <div
                    className="w-[3px] flex-shrink-0"
                    style={{
                      background:
                        "linear-gradient(180deg, var(--parchment-edge), var(--gold-dim), var(--parchment-edge))",
                      boxShadow:
                        "0 0 10px rgba(0,0,0,0.3), inset 0 0 3px rgba(0,0,0,0.2)",
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <ImagePage
                      spread={spread}
                      onAnswerCorrect={handleQuestionAnswered}
                    />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Next Arrow */}
        <button
          className="nav-arrow flex-shrink-0"
          onClick={goNext}
          disabled={!canGoNext}
          aria-label="Next page"
          title={isLocked ? "Answer the question to proceed" : "Next page"}
        >
          <ArrowRight />
          {isLocked && (
            <span
              className="absolute -top-1 -right-1 text-xs"
              style={{ color: "var(--blood-red)" }}
            >
              🔒
            </span>
          )}
        </button>
      </div>

      {/* Page indicator */}
      <motion.div
        className="relative z-10 mt-4 md:mt-6 flex items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {pages.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              // Can only jump to pages if all prior questions are answered
              const canJump = pages.slice(0, i).every(
                (p) => !p.question || questionUnlocked.has(p.id)
              );
              if (canJump) {
                setDirection(i > currentPage ? 1 : -1);
                setCurrentPage(i);
              }
            }}
            className="transition-all duration-300"
            style={{
              width: i === currentPage ? 24 : 8,
              height: 8,
              borderRadius: 4,
              background:
                i === currentPage
                  ? "var(--gold)"
                  : "var(--gold-dim)",
              opacity: i === currentPage ? 1 : 0.4,
              cursor: "pointer",
              border: "none",
            }}
            aria-label={`Go to page ${i + 1}`}
          />
        ))}
      </motion.div>

      {/* Page counter */}
      <p
        className="relative z-10 mt-2"
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: 11,
          color: "var(--gold-dim)",
          opacity: 0.5,
          letterSpacing: 2,
        }}
      >
        {currentPage + 1} / {pages.length}
      </p>
    </div>
  );
}

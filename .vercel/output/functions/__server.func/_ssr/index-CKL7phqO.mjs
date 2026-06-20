import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { a as createServerFn, T as TSS_SERVER_FUNCTION, d as getServerFnById } from "./server-CGFlvB7H.mjs";
import { L as Lenis } from "../_libs/lenis.mjs";
import "../_libs/seroval.mjs";
import { A as AnimatePresence, m as motion, u as useMotionValue, a as useSpring, b as useScroll, c as useTransform } from "../_libs/framer-motion.mjs";
import { M as Menu, A as ArrowUpRight, a as Mail, G as Github, X, L as LoaderCircle } from "../_libs/lucide-react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/isbot.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const ContactInput = objectType({
  name: stringType().trim().min(1, "Name is required").max(100, "Name is too long"),
  email: stringType().trim().min(1, "Email is required").email("Enter a valid email").max(200),
  message: stringType().trim().min(1, "Message is required").max(2e3, "Message is too long (2000 chars max)")
});
const submitContact = createServerFn({
  method: "POST"
}).inputValidator(ContactInput).handler(createSsrRpc("f89a2e5e681e9af767c0434e24c12a718b0b01fca0227036608f98c4b9390f88"));
function Preloader() {
  const [show, setShow] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setShow(false), 1600);
    return () => clearTimeout(t);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: show && /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 1 },
      exit: { opacity: 0, transition: { duration: 0.7, ease: [0.7, 0, 0.2, 1] } },
      className: "fixed inset-0 z-[999999] flex items-center justify-center bg-gradient-brand",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "preloader-spin" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0, transition: { delay: 0.2 } },
            className: "font-display text-sm uppercase tracking-[0.4em] text-black/80",
            children: "thebuilddistrict"
          }
        )
      ] })
    },
    "preloader"
  ) });
}
function SmoothScroll() {
  reactExports.useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf = 0;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
  return null;
}
function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 350, damping: 30, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 350, damping: 30, mass: 0.4 });
  reactExports.useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      style: { translateX: sx, translateY: sy },
      className: "pointer-events-none fixed left-0 top-0 z-[9999] hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-difference md:block",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full rounded-full bg-white" })
    }
  );
}
function WordRotator({ words, interval = 1900 }) {
  const [i, setI] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);
  const longest = words.reduce((a, b) => a.length > b.length ? a : b);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative inline-block overflow-hidden align-baseline leading-[0.95]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "invisible whitespace-nowrap", "aria-hidden": true, children: longest }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.span,
      {
        initial: { y: "100%", opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: "-100%", opacity: 0 },
        transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
        className: "absolute inset-0 whitespace-nowrap",
        style: { background: "var(--gradient-brand)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" },
        children: words[i]
      },
      words[i]
    ) })
  ] });
}
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } }
};
const word = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};
function RevealWords({ text, className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.span,
    {
      variants: container,
      initial: "hidden",
      whileInView: "show",
      viewport: { once: true, margin: "-15%" },
      className: `inline-flex flex-wrap ${className}`,
      children: text.split(" ").map((w, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-[0.25em] inline-block overflow-hidden pb-[0.1em]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { variants: word, className: "inline-block", children: w }) }, idx))
    }
  );
}
function FadeIn({ children, delay = 0, y = 24 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-10%" },
      transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
      children
    }
  );
}
function MagneticButton({
  children,
  href,
  onClick,
  variant = "filled",
  className = "",
  type = "button",
  disabled = false
}) {
  const ref = reactExports.useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  const styles = {
    filled: "bg-[#0a0a0a] text-white btn-fill",
    outline: "border border-[#0a0a0a]/80 text-[#0a0a0a] btn-fill",
    ghost: "text-[#0a0a0a] hover:text-[color:var(--green-dark)]"
  };
  const inner = /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.span,
    {
      style: { x: sx, y: sy },
      className: `relative inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs uppercase tracking-[0.22em] font-medium ${styles[variant]} ${className}`,
      children
    }
  );
  if (href) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        ref,
        href,
        onMouseMove: onMove,
        onMouseLeave: reset,
        className: "inline-block",
        children: inner
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      ref,
      onMouseMove: onMove,
      onMouseLeave: reset,
      onClick,
      disabled,
      className: "inline-block disabled:cursor-not-allowed disabled:opacity-60",
      type,
      children: inner
    }
  );
}
const NAV = [{
  label: "About",
  href: "#about"
}, {
  label: "Skills",
  href: "#skills"
}, {
  label: "Projects",
  href: "#projects"
}, {
  label: "Experience",
  href: "#experience"
}, {
  label: "Contact",
  href: "#contact"
}];
const CONTACT = {
  email: "rammodhvadiya210@gmail.com",
  github: "https://github.com/rengoku210",
  githubHandle: "@rengoku210"
};
function Index() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen overflow-x-clip bg-background text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Preloader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SmoothScroll, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Cursor, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Marquee, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(About, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skills, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Projects, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Experience, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Contact, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
function Header() {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-6 py-5 md:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#top", className: "font-display text-lg font-bold tracking-tight", children: [
        "thebuilddistrict",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[color:var(--green-dark)]", children: "." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden items-center gap-10 md:flex", children: NAV.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: n.href, className: "group relative text-xs uppercase tracking-[0.22em] text-foreground/70 transition-colors hover:text-foreground", children: [
        n.label,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -bottom-1 left-0 h-px w-0 bg-[color:var(--green-dark)] transition-all duration-300 group-hover:w-full" })
      ] }, n.href)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(true), className: "flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-background/60 backdrop-blur md:hidden", "aria-label": "Open menu", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-5 w-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#contact", className: "hidden rounded-full bg-foreground px-5 py-2.5 text-xs uppercase tracking-[0.22em] text-background btn-fill md:inline-flex", children: "Let's talk" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(NavOverlay, { open, onClose: () => setOpen(false) })
  ] });
}
function NavOverlay({
  open,
  onClose
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: false, animate: {
    x: open ? 0 : "100%"
  }, transition: {
    duration: 0.9,
    ease: [0.16, 1, 0.3, 1]
  }, className: "fixed inset-0 z-[1001] flex flex-col bg-foreground p-8 text-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg", children: "thebuilddistrict." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex h-11 w-11 items-center justify-center rounded-full border border-background/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-auto flex flex-col gap-4", children: NAV.map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.a, { href: n.href, onClick: onClose, initial: {
      y: "110%"
    }, animate: {
      y: open ? 0 : "110%"
    }, transition: {
      duration: 0.6,
      delay: open ? 0.2 + i * 0.07 : 0,
      ease: [0.16, 1, 0.3, 1]
    }, className: "block font-display text-5xl uppercase tracking-tight hover:text-[color:var(--green)]", children: n.label }) }, n.href)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 flex gap-6 text-xs uppercase tracking-[0.3em] text-background/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `mailto:${CONTACT.email}`, children: "Email" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: CONTACT.github, target: "_blank", rel: "noreferrer", children: "GitHub" })
    ] })
  ] });
}
function Hero() {
  const ref = reactExports.useRef(null);
  const {
    scrollYProgress
  } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "top", ref, className: "relative flex min-h-screen items-end overflow-hidden px-6 pb-16 pt-40 md:px-12 md:pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { style: {
      y: useTransform(scrollYProgress, [0, 1], [0, -200])
    }, className: "pointer-events-none absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full opacity-40 blur-3xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full rounded-full bg-gradient-brand" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { style: {
      y: useTransform(scrollYProgress, [0, 1], [0, 120])
    }, className: "pointer-events-none absolute -left-40 bottom-0 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full rounded-full bg-gradient-brand" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { style: {
      y,
      opacity
    }, className: "relative z-10 w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 14
      }, animate: {
        opacity: 1,
        y: 0
      }, transition: {
        delay: 1.6,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }, className: "mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-foreground/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-2 w-2 rounded-full bg-[color:var(--green-dark)] shadow-[0_0_20px_var(--green)]" }),
        "Available for select projects · 2026"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { style: {
        fontSize: "clamp(2.75rem, 10vw, 10rem)",
        maxWidth: "100%",
        wordBreak: "normal",
        textWrap: "balance"
      }, className: "max-w-full overflow-x-hidden font-display font-bold uppercase leading-[0.9] tracking-[-0.04em]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { initial: {
          opacity: 0,
          x: -60
        }, animate: {
          opacity: 1,
          x: 0
        }, transition: {
          delay: 1.7,
          duration: 1,
          ease: [0.16, 1, 0.3, 1]
        }, className: "block", children: "The Build District" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { initial: {
          opacity: 0,
          y: 30
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 1.95,
          duration: 1,
          ease: [0.16, 1, 0.3, 1]
        }, className: "mt-2 block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(WordRotator, { words: ["Full Stack", "Developer", "Creative", "Engineer", "Problem Solver"] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 grid items-end gap-10 md:grid-cols-[1.2fr_1fr]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.p, { initial: {
          opacity: 0,
          y: 24
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 2.2,
          duration: 0.9,
          ease: [0.16, 1, 0.3, 1]
        }, className: "max-w-xl text-lg leading-relaxed text-foreground/70 md:text-xl", children: [
          "I build modern web experiences with",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "performance, design, and interaction" }),
          " at the core."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 24
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 2.35,
          duration: 0.9,
          ease: [0.16, 1, 0.3, 1]
        }, className: "flex flex-wrap items-center gap-4 md:justify-end", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(MagneticButton, { href: "#projects", variant: "filled", children: [
            "View projects ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-4 w-4" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(MagneticButton, { href: "#contact", variant: "outline", children: "Contact me" })
        ] })
      ] })
    ] })
  ] });
}
function Marquee() {
  const items = ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Design Systems", "Motion", "Tailwind", "Three.js", "Performance"];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-y border-foreground/10 bg-foreground py-6 text-background overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: {
    x: ["0%", "-50%"]
  }, transition: {
    duration: 30,
    ease: "linear",
    repeat: Infinity
  }, className: "flex w-max gap-12 whitespace-nowrap font-display text-2xl uppercase tracking-tight md:text-3xl", children: [...items, ...items, ...items].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-12", children: [
    s,
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[color:var(--green)]", children: "●" })
  ] }, i)) }) });
}
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "about", className: "relative px-6 py-32 md:px-12 md:py-48", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-16 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-foreground/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-12 bg-foreground/30" }),
      " 01 · About"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RevealWords, { text: "A developer obsessed with the seams between" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-brand", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealWords, { text: "engineering and craft." }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-20 grid gap-12 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 text-lg leading-relaxed text-foreground/70", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "I'm thebuilddistrict — a full stack developer who treats every product surface as a conversation with the user. Code is the medium; motion, hierarchy and feedback are the language." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "I ship interfaces that are fast under load, accessible by default, and quietly delightful — the kind of details people don't notice, but always remember." })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/10", children: [{
        k: "5+",
        v: "Years building"
      }, {
        k: "40+",
        v: "Shipped projects"
      }, {
        k: "12",
        v: "Open source repos"
      }, {
        k: "∞",
        v: "Cups of coffee"
      }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl font-bold text-[color:var(--green-dark)]", children: s.k }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-xs uppercase tracking-[0.2em] text-foreground/50", children: s.v })
      ] }, s.v)) }) })
    ] })
  ] }) });
}
const SKILLS = [{
  group: "Frontend",
  items: ["React", "Next.js", "TypeScript", "Tailwind CSS"]
}, {
  group: "Backend",
  items: ["Node.js", "Express", "MongoDB", "PostgreSQL"]
}, {
  group: "Tools",
  items: ["Git", "GitHub", "Cursor", "Figma", "Docker"]
}];
function Skills() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "skills", className: "relative px-6 py-32 md:px-12 md:py-48", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-16 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-foreground/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-12 bg-foreground/30" }),
      " 02 · Stack"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-20 font-display text-5xl font-bold tracking-tight md:text-7xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealWords, { text: "The toolkit." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-3", children: SKILLS.map((s, gi) => /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: gi * 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { whileHover: {
      y: -6
    }, transition: {
      type: "spring",
      stiffness: 220,
      damping: 20
    }, className: "group relative h-full overflow-hidden rounded-3xl border border-foreground/10 bg-card p-8 shadow-[var(--shadow-card)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-brand transition-transform duration-500 group-hover:scale-x-100" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-xs uppercase tracking-[0.3em] text-[color:var(--green-dark)]", children: [
        "/",
        s.group
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex flex-wrap gap-2", children: s.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full border border-foreground/15 bg-background px-4 py-2 text-sm transition-colors group-hover:border-[color:var(--green-dark)]/40", children: item }, item)) })
    ] }) }, s.group)) })
  ] }) });
}
const PROJECTS = [{
  name: "Vault Skins 2.0",
  tag: "Gaming Marketplace",
  url: "https://vault-skins-2-0.vercel.app/",
  desc: "A modern gaming skin marketplace focused on premium UI, smooth browsing, responsive layouts, and a polished user experience. Designed to provide a fast and engaging platform for discovering and showcasing virtual gaming assets.",
  stack: ["React", "TypeScript", "Tailwind CSS", "Vercel"]
}, {
  name: "Mystery Island",
  tag: "Discord Community Landing Page",
  url: "https://mysteryisland.fun/",
  desc: "A custom Discord server landing page built to attract new members, showcase community features, and create a strong first impression through modern visuals, animations, and conversion-focused design.",
  stack: ["React", "Tailwind CSS", "Framer Motion", "Vercel"]
}, {
  name: "OWO Paradise",
  tag: "Discord Server Website",
  url: "https://owo-paradise.vercel.app/",
  desc: "A dedicated community website designed for a Discord server. Features engaging visuals, community-focused sections, server information, and a responsive experience optimized for desktop and mobile users.",
  stack: ["React", "Tailwind CSS", "Animations", "Vercel"]
}, {
  name: "RPA Comunicacion",
  tag: "Business Website",
  url: "https://rpacomunicacion.com/",
  desc: "A professional business website focused on branding, communication, and digital presence. Built with modern web technologies and optimized for performance, responsiveness, and user engagement.",
  stack: ["React", "Tailwind CSS", "Modern UI", "Performance Optimization"]
}];
function Projects() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "projects", className: "relative bg-foreground px-6 py-32 text-background md:px-12 md:py-48", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-16 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-background/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-12 bg-background/30" }),
      " 03 · Selected work"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-20 font-display text-5xl font-bold tracking-tight md:text-7xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealWords, { text: "Things I've built recently." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-2", children: PROJECTS.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectCard, { p, i }, p.name)) })
  ] }) });
}
function ProjectCard({
  p,
  i
}) {
  const ref = reactExports.useRef(null);
  const {
    scrollYProgress
  } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const rotateX = useTransform(scrollYProgress, [0, 0.4], [25, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0.4, 1]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ref, style: {
    rotateX,
    opacity,
    transformPerspective: 1200
  }, className: "group relative overflow-hidden rounded-3xl border border-background/10 bg-background/[0.04] p-8 backdrop-blur-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-3xl bg-gradient-brand opacity-20 blur-2xl" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs uppercase tracking-[0.3em] text-background/40", children: [
            "/",
            String(i + 1).padStart(2, "0"),
            " · ",
            p.tag
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display text-3xl font-bold md:text-4xl", children: p.name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.a, { href: p.url, target: "_blank", rel: "noreferrer", "aria-label": `Open ${p.name}`, whileHover: {
          rotate: 45,
          scale: 1.05
        }, transition: {
          type: "spring",
          stiffness: 200,
          damping: 15
        }, className: "flex h-12 w-12 items-center justify-center rounded-full border border-background/20 group-hover:border-[color:var(--green)] group-hover:text-[color:var(--green)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-5 w-5" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-md text-background/70", children: p.desc }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 flex flex-wrap gap-2", children: p.stack.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full border border-background/15 px-3 py-1 text-xs text-background/70", children: s }, s)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 flex gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: p.url, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-2 rounded-full bg-[color:var(--green)] px-5 py-2.5 text-xs uppercase tracking-[0.22em] font-medium text-foreground", children: [
        "Visit site ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-4 w-4" })
      ] }) })
    ] })
  ] });
}
const TIMELINE = [{
  year: "2024 — Present",
  role: "Freelance Full Stack Developer",
  desc: "Partnering with founders and small product teams to ship realtime dashboards, storefronts, and design systems."
}, {
  year: "2022 — 2024",
  role: "Personal Projects",
  desc: "Built and launched four side products exploring motion-first interfaces, edge runtimes, and AI tooling."
}, {
  year: "2021 — Now",
  role: "Open Source Contributor",
  desc: "Maintainer of a Radix-based component library; regular contributor to React, Tailwind and animation ecosystems."
}];
function Experience() {
  const ref = reactExports.useRef(null);
  const {
    scrollYProgress
  } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"]
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "experience", className: "relative px-6 py-32 md:px-12 md:py-48", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-16 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-foreground/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-12 bg-foreground/30" }),
      " 04 · Experience"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-20 font-display text-5xl font-bold tracking-tight md:text-7xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealWords, { text: "A short timeline." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "relative pl-10 md:pl-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { style: {
        scaleY: lineScale
      }, className: "absolute left-2 top-0 h-full w-px origin-top bg-gradient-brand md:left-6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-16", children: TIMELINE.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: i * 0.05, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -left-[2.4rem] top-2 h-3 w-3 rounded-full bg-[color:var(--green-dark)] shadow-[0_0_0_6px_rgba(0,205,35,0.15)] md:-left-[3.6rem]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-foreground/50", children: t.year }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-2xl font-bold md:text-3xl", children: t.role }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-xl text-foreground/70", children: t.desc })
      ] }) }, i)) })
    ] })
  ] }) });
}
function Contact() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "contact", className: "relative px-6 py-32 md:px-12 md:py-48", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 -z-10 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-brand opacity-30 blur-[160px]" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-foreground/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-12 bg-foreground/30" }),
        " 05 · Contact"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(RevealWords, { text: "Have an idea?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-brand", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealWords, { text: "Let's build it." }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16 grid gap-10 md:grid-cols-[1fr_1.2fr]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ContactRow, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-5 w-5" }), label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ContactRow, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Github, { className: "h-5 w-5" }), label: "GitHub", value: CONTACT.githubHandle, href: CONTACT.github })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ContactForm, {}) })
      ] })
    ] })
  ] });
}
function ContactRow({
  icon,
  label,
  value,
  href
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href, target: href.startsWith("http") ? "_blank" : void 0, rel: href.startsWith("http") ? "noreferrer" : void 0, className: "group flex items-center justify-between rounded-2xl border border-foreground/10 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-[color:var(--green-dark)]/40 hover:shadow-[var(--shadow-glow)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background transition-colors group-hover:bg-[color:var(--green)] group-hover:text-foreground", children: icon }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-foreground/50", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg", children: value })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-5 w-5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" })
  ] });
}
function ContactForm() {
  const [values, setValues] = reactExports.useState({
    name: "",
    email: "",
    message: ""
  });
  const [submitting, setSubmitting] = reactExports.useState(false);
  const set = (key) => (v) => setValues((prev) => ({
    ...prev,
    [key]: v
  }));
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());
  async function onSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();
    if (!name || !email || !message) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    if (!emailValid) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    try {
      await submitContact({
        data: {
          name,
          email,
          message
        }
      });
      toast.success("Message sent successfully. I'll get back to you soon.");
      setValues({
        name: "",
        email: "",
        message: ""
      });
    } catch (err) {
      const msg = err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "relative space-y-5 rounded-3xl border border-foreground/15 bg-background/40 p-8 backdrop-blur-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Your name", value: values.name, onChange: set("name"), disabled: submitting }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Email", type: "email", value: values.email, onChange: set("email"), disabled: submitting }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Tell me about your project", textarea: true, value: values.message, onChange: set("message"), disabled: submitting }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(MagneticButton, { variant: "filled", type: "submit", disabled: submitting, children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Sending ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Send message ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-4 w-4" })
    ] }) })
  ] });
}
function Field({
  label,
  type = "text",
  textarea,
  value,
  onChange,
  disabled
}) {
  const [focus, setFocus] = reactExports.useState(false);
  const active = focus || value.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `pointer-events-none absolute left-4 text-sm uppercase tracking-[0.18em] transition-all duration-300 ${active ? "top-1 text-[10px] text-[color:var(--green-dark)]" : "top-4 text-foreground/50"}`, children: label }),
    textarea ? /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value, onChange: (e) => onChange(e.target.value), onFocus: () => setFocus(true), onBlur: () => setFocus(false), disabled, rows: 4, className: "w-full resize-none rounded-xl border border-foreground/15 bg-background/60 px-4 pb-3 pt-6 outline-none transition-colors focus:border-[color:var(--green-dark)] disabled:opacity-60" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, value, onChange: (e) => onChange(e.target.value), onFocus: () => setFocus(true), onBlur: () => setFocus(false), disabled, className: "w-full rounded-xl border border-foreground/15 bg-background/60 px-4 pb-3 pt-6 outline-none transition-colors focus:border-[color:var(--green-dark)] disabled:opacity-60" })
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "border-t border-foreground/10 bg-background px-6 py-10 md:px-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-xs uppercase tracking-[0.25em] text-foreground/50 md:flex-row", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "© 2026 The Build District · Crafted with care." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: CONTACT.github, target: "_blank", rel: "noreferrer", className: "hover:text-foreground", children: "GitHub" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `mailto:${CONTACT.email}`, className: "hover:text-foreground", children: "Email" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#top", className: "rounded-full border border-foreground/15 px-4 py-2 transition-colors hover:border-foreground/40", children: "↑ Back to top" })
  ] }) });
}
export {
  Index as component
};

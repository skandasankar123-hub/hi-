const accent = "#C9873A";

const posts = [
  {
    slug: "velvet-lag",
    title: "The Velvet Lag of Late-Night Interfaces",
    date: "April 24, 2026",
    isoDate: "2026-04-24",
    category: "Essay",
    excerpt: "On digital luxury, slowness, and the peculiar glamour of refusing to arrive too quickly.",
    readTime: "6 min read",
    subtitle: "Some interfaces seduce by moving faster. The memorable ones know when to delay the hand.",
    layout: "wide",
    author: {
      name: "Mara Bell",
      bio: "Mara writes about interface culture, aesthetics, and the choreography of online attention."
    },
    pullQuote: "Luxury on the web is often just time, redistributed with intention.",
    body: [
      { type: "p", className: "lede", text: "There is a specific kind of interface that feels dressed for evening. Not flashy, not maximal, not trying too hard to prove that it is contemporary. It simply understands timing. A hover that waits half a breath. A panel that arrives after the eye asks for it. A page that lets the darkness sit long enough to feel chosen." },
      { type: "p", text: "We spend so much time treating speed as proof of sophistication that we forget delay can also read as confidence. The best editorial sites know this instinctively. They pace the reader. They allow the typography to land. They give a sentence enough atmosphere that it can be encountered rather than merely processed." },
      { type: "quote", text: "A good reading experience doesn't beg for attention. It arranges the room so attention volunteers." },
      { type: "h2", text: "Pacing as a design material" },
      { type: "p", text: "In luxury fashion, the garment is never the whole story. There is also the lighting, the soundtrack, the half-second before the curtain lifts. Digital design deserves the same dramaturgy. Motion should not exist as proof that we know how to animate; it should operate like a pause in conversation, changing the temperature around a line of text." },
      { type: "p", text: "That is why the most cinematic interfaces are often the least noisy ones. They are composed around contrast, restraint, and a serious belief in typography. They understand that a serif heading can carry more drama than any exploding gradient, especially if the body copy is given enough room to breathe below it." }
    ]
  },
  {
    slug: "room-tone",
    title: "A Room Tone for the Endless Feed",
    date: "April 17, 2026",
    isoDate: "2026-04-17",
    category: "Criticism",
    excerpt: "How designers compose silence inside systems engineered for interruption.",
    readTime: "5 min read",
    subtitle: "The feed keeps talking. Good editorial design learns how to lower the volume without losing the pulse.",
    layout: "tall",
    author: {
      name: "Julian Cross",
      bio: "Julian writes on media ecosystems, digital criticism, and the politics of visual quiet."
    },
    pullQuote: "Silence online is rarely empty. Usually it has been art-directed.",
    body: [
      { type: "p", className: "lede", text: "The feed has a room tone now: a constant hum of urgency, novelty, and synthetic intimacy. To build against it is not to reject the internet. It is to practice acoustics. To make a place where the sentences can be heard without the architecture constantly clearing its throat." },
      { type: "p", text: "Editorial design has always understood framing. Margins are not leftover space; they are emotional equipment. Negative space gives thought somewhere to resonate. In a well-made blog, the blank field around a paragraph is doing the same work as the paragraph itself. It is saying: stay here a moment longer." },
      { type: "quote", text: "The margin is where a page proves it trusts the reader." },
      { type: "h2", text: "Quiet that still feels alive" },
      { type: "p", text: "Stillness should never be mistaken for lifelessness. A drifting grain texture, a progress bar that quietly marks time, a quote leaning into the margin like a confidante: these are forms of movement that deepen concentration instead of shattering it. They let the site feel awake without becoming restless." },
      { type: "p", text: "This is what makes a reading experience feel authored. Every interaction carries a point of view. Every transition implies a theory of attention. The best ones do not simply deliver content; they stage an encounter with it." }
    ]
  },
  {
    slug: "styling-a-thought",
    title: "Notes on Styling a Thought Until It Starts to Glow",
    date: "April 10, 2026",
    isoDate: "2026-04-10",
    category: "Notebook",
    excerpt: "An essay on ornament, precision, and the ethics of leaving some things untouched.",
    readTime: "7 min read",
    subtitle: "Beauty on the web is often less about adding and more about deciding what deserves the light.",
    layout: "standard",
    author: {
      name: "Elise Moreno",
      bio: "Elise is interested in ornament, essays, and the small formal decisions that make ideas memorable."
    },
    pullQuote: "Restraint is not the absence of style. It is style with standards.",
    body: [
      { type: "p", className: "lede", text: "There is a temptation in digital design to confuse expressiveness with volume. More layers, more movement, more declarations. But the interfaces that stay with me behave differently. They edit. They shape a mood with almost embarrassing confidence, then stop exactly one gesture before excess." },
      { type: "p", text: "That is what typography can do when it is treated as structure rather than decoration. A heading in a high-contrast serif is already making an argument about seriousness, desire, history, and tactility. The body face answers in another register: intimate, readable, steady enough to carry a long thought without showing strain." },
      { type: "quote", text: "Typography is where a website admits what kind of mind it thinks reading requires." },
      { type: "h2", text: "Elegance is editorial" },
      { type: "p", text: "Luxury on the web is less about polish than about editing. It comes from the refusal to flood the page with color, the decision to let one accent do all the speaking, the willingness to trust a slow underline and a well-shaped line break. These choices are not decorative. They are ethical. They shape how much friction a reader must cross to feel invited." },
      { type: "p", text: "A site becomes memorable when its formal discipline and its emotional atmosphere start to agree. At that point, even the smallest hover state feels like part of the essay." }
    ]
  }
];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function splitTitle() {
  document.querySelectorAll(".split-title").forEach((title) => {
    const text = title.dataset.title || title.textContent.trim();
    title.textContent = "";
    [...text].forEach((char, index) => {
      const span = document.createElement("span");
      span.className = char === " " ? "split-char split-space" : "split-char";
      span.style.animationDelay = `${index * 55}ms`;
      span.textContent = char === " " ? "\u00A0" : char;
      title.appendChild(span);
    });
  });
}

function initTypewriter() {
  const node = document.querySelector(".typewriter");
  if (!node) return;

  const phrases = JSON.parse(node.dataset.phrases || "[]");
  if (!phrases.length) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const current = phrases[phraseIndex];
    node.textContent = current.slice(0, charIndex);

    if (!deleting && charIndex < current.length) {
      charIndex += 1;
      setTimeout(tick, 70);
      return;
    }

    if (!deleting && charIndex === current.length) {
      deleting = true;
      setTimeout(tick, 1600);
      return;
    }

    if (deleting && charIndex > 0) {
      charIndex -= 1;
      setTimeout(tick, 35);
      return;
    }

    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(tick, 240);
  };

  tick();
}

function renderPostGrid() {
  const grid = document.getElementById("post-grid");
  if (!grid) return;

  grid.innerHTML = posts.map((post) => `
    <article class="post-card ${post.layout}" data-cursor="lg" tabindex="0">
      <div class="post-card-inner">
        <div>
          <div class="card-topline">
            <span class="post-tag">${post.category}</span>
            <time datetime="${post.isoDate}">${post.date}</time>
          </div>
          <h3>${post.title}</h3>
        </div>
        <div>
          <p>${post.excerpt}</p>
          <a class="post-card-link" href="post-template.html?post=${post.slug}" data-transition="sweep">Enter essay</a>
        </div>
      </div>
    </article>
  `).join("");
}

function renderPostPage() {
  const body = document.getElementById("post-body");
  if (!body) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("post") || posts[0].slug;
  const post = posts.find((entry) => entry.slug === slug) || posts[0];

  document.title = `${post.title} | Nocturne Review`;
  document.getElementById("post-title").textContent = post.title;
  document.getElementById("post-subtitle").textContent = post.subtitle;
  document.getElementById("post-category").textContent = post.category;
  document.getElementById("post-date").textContent = post.date;
  document.getElementById("post-date").setAttribute("datetime", post.isoDate);
  document.getElementById("post-reading-time").textContent = post.readTime;
  document.getElementById("author-name").textContent = post.author.name;
  document.getElementById("author-bio").textContent = post.author.bio;

  const sidebar = document.getElementById("post-sidebar");
  sidebar.innerHTML = `<blockquote class="pull-quote">${post.pullQuote}</blockquote>`;

  body.innerHTML = post.body.map((block) => {
    if (block.type === "h2") {
      return `<h2>${block.text}</h2>`;
    }
    if (block.type === "quote") {
      return `<blockquote>${block.text}</blockquote>`;
    }
    const className = block.className ? ` class="${block.className}"` : "";
    return `<p${className}>${block.text}</p>`;
  }).join("");
}

function initCursor() {
  const cursor = document.querySelector(".cursor");
  if (!cursor || window.innerWidth <= 720) return;

  window.addEventListener("mousemove", (event) => {
    cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
  });

  const hoverTargets = document.querySelectorAll("a, button, .post-card, [data-cursor='lg']");
  hoverTargets.forEach((item) => {
    item.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
    item.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
  });
}

function initPageTransitions() {
  if (prefersReducedMotion) return;

  document.querySelectorAll("a[data-transition='sweep']").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || link.target === "_blank") return;

      event.preventDefault();
      document.body.classList.add("is-transitioning");
      setTimeout(() => {
        window.location.href = href;
      }, 520);
    });
  });
}

function initReveal() {
  const revealTargets = [...document.querySelectorAll("[data-reveal]")];
  const bodyTargets = [...document.querySelectorAll(".post-body > *")];
  if (!revealTargets.length && !bodyTargets.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    [...revealTargets, ...bodyTargets].forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16, rootMargin: "0px 0px -10% 0px" });

  revealTargets.forEach((node) => observer.observe(node));
  bodyTargets.forEach((node, index) => {
    node.style.transitionDelay = `${index * 60}ms`;
    observer.observe(node);
  });
}

function initReadingProgress() {
  const progress = document.getElementById("reading-progress-bar");
  const article = document.getElementById("post-article");
  if (!progress || !article) return;

  const update = () => {
    const rect = article.getBoundingClientRect();
    const total = article.offsetHeight - window.innerHeight;
    const scrolled = Math.min(Math.max(-rect.top, 0), total);
    const value = total > 0 ? (scrolled / total) * 100 : 0;
    progress.style.width = `${value}%`;
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

function initParallax() {
  const heroTitle = document.querySelector(".hero-title");
  const backdrop = document.querySelector(".hero-backdrop");
  if (!heroTitle || !backdrop || prefersReducedMotion) return;

  const onScroll = () => {
    const offset = window.scrollY;
    heroTitle.style.transform = `translate3d(0, ${offset * 0.4}px, 0)`;
    backdrop.style.transform = `translate3d(0, ${offset * 0.18}px, 0)`;
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initAccentSelection() {
  document.documentElement.style.setProperty("--accent", accent);
}

document.addEventListener("DOMContentLoaded", () => {
  initAccentSelection();
  splitTitle();
  renderPostGrid();
  renderPostPage();
  initTypewriter();
  initCursor();
  initPageTransitions();
  initReveal();
  initReadingProgress();
  initParallax();
});

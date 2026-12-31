(() => {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* Theme and language preferences */
  const translations = {
    en: {
      welcome: "WELCOME TO MY PORTFOLIO",
      hello: "Hello, I'm",
      heroRole: "Full Stack Developer",
      heroAccent: "& Creative Problem Solver",
      heroDescription:
        "I enjoy building modern and responsive web applications that solve real-world problems.",
      downloadCv: "Download CV",
      exploreWork: "Explore my work",
      navHome: "HOME",
      navAbout: "ABOUT",
      navSkills: "MY SKILLS",
      navProjects: "PROJECTS",
      navGame: "MINI GAME",
      navContact: "CONTACT",
      aboutKicker: "A LITTLE INTRODUCTION",
      aboutTitle: "ABOUT",
      me: "ME",
      aboutRole: "Full Stack Developer",
      aboutText1:
        "My name is Ziad Eldeep. I am a Programmer, and I graduated from Banha University in 2024. I am proud to share that I successfully graduated from the Faculty.",
      aboutText2:
        "During the years of faculty, I gained extensive knowledge and practical experience in both front-end and back-end development. On the front end, I mastered HTML, CSS, JavaScript, and React. On the back end, I specialized in NextJs, NodeJs & PHP. Additionally, I developed strong skills in working with MySQL databases & MongoDB.",
      aboutText3:
        "Throughout the course, I applied my skills by building numerous projects, which helped solidify my learning and enhance my practical experience. I am excited to advance my career as a proficient full stack developer, capable of delivering innovative and complete solutions.",
      skillsKicker: "WHAT I WORK WITH",
      my: "MY",
      skills: "SKILLS",
      projectsKicker: "SELECTED WORK",
      latest: "LATEST",
      projects: "PROJECTS",
      projectText1:
        "A dynamic quiz platform for creating and taking quizzes. Built with modern web technologies to provide an interactive learning experience.",
      projectText2: "Like LinkedIn, but created specifically for athletes.",
      projectText3:
        "A platform promoting sustainability through urban farming and sustainable building materials, improving quality of life and built environments.",
      projectText4:
        "A hair transplant website that helps people learn about hair restoration procedures and services.",
      projectText5:
        "A chatbot project for brainstorming team-bonding activities for work retreats.",
      arcadeKicker: "TAKE A QUICK BREAK",
      arcadeIntro:
        "A tiny JavaScript arcade game. Collect energy orbs, avoid the glitch blocks, and beat your best score.",
      contactKicker: "LET’S BUILD SOMETHING",
      contact: "CONTACT",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      locationValue: "Cairo, Egypt",
      yourName: "Your Name",
      yourEmail: "Your Email",
      subject: "Subject",
      yourMessage: "Your Message",
      sendMessage: "Send Message",
      footerRole: "Full Stack Developer",
      rights: "All rights reserved.",
      gameReady: "Ready to play?",
      gameDescription:
        "Move your ship, collect the glowing orbs, and dodge the glitch blocks.",
      startGame: "START GAME",
      playAgain: "PLAY AGAIN",
      gameOver: "Game over!",
      scoreMessage: "You scored {score} points. Ready for another run?",
    },
    ar: {
      welcome: "مرحباً بك في معرض أعمالي",
      hello: "مرحباً، أنا",
      heroRole: "مطور Full Stack",
      heroAccent: "ومبدع في حل المشكلات",
      heroDescription:
        "أستمتع ببناء تطبيقات ويب حديثة ومتجاوبة تساعد في حل مشكلات واقعية.",
      downloadCv: "تحميل السيرة الذاتية",
      exploreWork: "استكشف أعمالي",
      navHome: "الرئيسية",
      navAbout: "من أنا",
      navSkills: "مهاراتي",
      navProjects: "المشاريع",
      navGame: "لعبة صغيرة",
      navContact: "تواصل معي",
      aboutKicker: "نبذة تعريفية",
      aboutTitle: "من",
      me: "أنا",
      aboutRole: "مطور Full Stack",
      aboutText1:
        "اسمي زياد الديب. أنا مبرمج وتخرجت من جامعة بنها عام 2024، وأعتز بإتمام دراستي الجامعية بكلية الحاسبات والذكاء الاصطناعي.",
      aboutText2:
        "خلال سنوات الدراسة اكتسبت معرفة وخبرة عملية في تطوير الواجهات الأمامية والخلفية. عملت على HTML وCSS وJavaScript وReact، وتخصصت في Next.js وNode.js وPHP، كما اكتسبت خبرة في قواعد بيانات MySQL وMongoDB.",
      aboutText3:
        "طبقت مهاراتي من خلال بناء العديد من المشاريع، مما ساعدني على ترسيخ تعلمي وتطوير خبرتي العملية. أتطلع إلى تطوير مسيرتي كمطور Full Stack قادر على تقديم حلول متكاملة ومبتكرة.",
      skillsKicker: "التقنيات التي أعمل بها",
      my: "أهم",
      skills: "المهارات",
      projectsKicker: "نماذج من أعمالي",
      latest: "أحدث",
      projects: "المشاريع",
      projectText1:
        "منصة اختبارات تفاعلية لإنشاء الاختبارات وحلها، تم بناؤها باستخدام تقنيات ويب حديثة لتقديم تجربة تعليمية تفاعلية.",
      projectText2: "منصة شبيهة بـ LinkedIn، لكنها مخصصة للرياضيين.",
      projectText3:
        "منصة تهدف إلى تعزيز الاستدامة من خلال الزراعة الحضرية ومواد البناء المستدامة وتحسين جودة الحياة والبيئة العمرانية.",
      projectText4:
        "موقع متخصص في زراعة الشعر يساعد الأشخاص على التعرف على عمليات وخدمات استعادة الشعر.",
      projectText5:
        "مشروع chatbot لاقتراح أفكار وأنشطة لتعزيز التعاون والترابط بين أعضاء فرق العمل.",
      arcadeKicker: "خذ استراحة قصيرة",
      arcadeIntro:
        "لعبة JavaScript صغيرة: اجمع كرات الطاقة وتجنب الكتل المتساقطة وحاول تحطيم أفضل نتيجة لك.",
      contactKicker: "لننجز شيئاً مميزاً معاً",
      contact: "تواصل",
      emailLabel: "البريد الإلكتروني",
      phoneLabel: "الهاتف",
      locationLabel: "الموقع",
      locationValue: "القاهرة، مصر",
      yourName: "اسمك",
      yourEmail: "بريدك الإلكتروني",
      subject: "الموضوع",
      yourMessage: "رسالتك",
      sendMessage: "إرسال الرسالة",
      footerRole: "مطور Full Stack",
      rights: "جميع الحقوق محفوظة.",
      gameReady: "هل أنت مستعد للعب؟",
      gameDescription:
        "حرّك مركبتك واجمع كرات الطاقة المضيئة وتجنب الكتل المتساقطة.",
      startGame: "ابدأ اللعب",
      playAgain: "العب مرة أخرى",
      gameOver: "انتهت اللعبة!",
      scoreMessage: "حققت {score} نقطة. هل أنت مستعد لمحاولة جديدة؟",
    },
  };

  let language = "en";
  let theme = "dark";
  try {
    language = localStorage.getItem("ziadPortfolioLanguage") || "en";
    theme = localStorage.getItem("ziadPortfolioTheme") || "dark";
  } catch (error) {}

  function applyLanguage(nextLanguage) {
    language = nextLanguage === "ar" ? "ar" : "en";
    const isArabic = language === "ar";
    root.lang = language;
    root.dir = isArabic ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = translations[language][element.dataset.i18n];
      if (value) element.textContent = value;
    });
    const languageButton = document.getElementById("language-toggle");
    if (languageButton) {
      languageButton.textContent = isArabic ? "EN" : "عربي";
      languageButton.setAttribute(
        "aria-label",
        isArabic ? "Switch to English" : "التبديل إلى العربية",
      );
    }
    document.querySelectorAll(".hamburger").forEach((button) => {
      button.setAttribute(
        "aria-label",
        isArabic ? "فتح قائمة التنقل" : "Open navigation menu",
      );
    });
    try {
      localStorage.setItem("ziadPortfolioLanguage", language);
    } catch (error) {}
  }

  function applyTheme(nextTheme) {
    theme = nextTheme === "light" ? "light" : "dark";
    root.dataset.theme = theme;
    const button = document.getElementById("theme-toggle");
    if (button) {
      button.innerHTML =
        theme === "dark"
          ? '<i class="fas fa-sun" aria-hidden="true"></i>'
          : '<i class="fas fa-moon" aria-hidden="true"></i>';
      const label =
        language === "ar"
          ? theme === "dark"
            ? "التبديل إلى الوضع الفاتح"
            : "التبديل إلى الوضع الداكن"
          : theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode";
      button.setAttribute("aria-label", label);
      button.title = label;
    }
    try {
      localStorage.setItem("ziadPortfolioTheme", theme);
    } catch (error) {}
  }

  document.getElementById("language-toggle")?.addEventListener("click", () => {
    applyLanguage(language === "en" ? "ar" : "en");
    applyTheme(theme);
  });
  document
    .getElementById("theme-toggle")
    ?.addEventListener("click", () =>
      applyTheme(theme === "dark" ? "light" : "dark"),
    );
  applyLanguage(language);
  applyTheme(theme);

  /* Star field */
  const starCanvas = document.getElementById("stars");
  const starContext = starCanvas?.getContext("2d");
  if (starCanvas && starContext && !reduceMotion) {
    let width = 0,
      height = 0,
      animationFrame = 0;
    const stars = [];
    const colors = ["#ffffff", "#cceeff", "#d9d4ff"];
    const count = Math.min(150, Math.floor((innerWidth * innerHeight) / 8500));
    function resizeStars() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      width = innerWidth;
      height = innerHeight;
      starCanvas.width = Math.floor(width * dpr);
      starCanvas.height = Math.floor(height * dpr);
      starCanvas.style.width = `${width}px`;
      starCanvas.style.height = `${height}px`;
      starContext.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars.length = 0;
      for (let i = 0; i < count; i++)
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.35 + 0.2,
          speed: Math.random() * 0.22 + 0.04,
          alpha: Math.random() * 0.65 + 0.2,
          phase: Math.random() * Math.PI * 2,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
    }
    function drawStars(time = 0) {
      starContext.clearRect(0, 0, width, height);
      stars.forEach((star) => {
        star.y -= star.speed;
        if (star.y < -2) {
          star.y = height + 2;
          star.x = Math.random() * width;
        }
        starContext.globalAlpha =
          star.alpha * (0.65 + Math.sin(time * 0.001 + star.phase) * 0.35);
        starContext.fillStyle = star.color;
        starContext.beginPath();
        starContext.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        starContext.fill();
      });
      starContext.globalAlpha = 1;
      if (!document.hidden) animationFrame = requestAnimationFrame(drawStars);
    }
    resizeStars();
    addEventListener("resize", resizeStars, { passive: true });
    document.addEventListener("visibilitychange", () => {
      cancelAnimationFrame(animationFrame);
      if (!document.hidden) animationFrame = requestAnimationFrame(drawStars);
    });
    animationFrame = requestAnimationFrame(drawStars);
  }

  /* Mobile navigation */
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const links = document.querySelectorAll(".nav-links a");
  function closeMenu() {
    hamburger?.classList.remove("active");
    navLinks?.classList.remove("active");
    hamburger?.setAttribute("aria-expanded", "false");
  }
  hamburger?.addEventListener("click", () => {
    const open = !navLinks?.classList.contains("active");
    hamburger.classList.toggle("active", open);
    navLinks?.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", String(open));
  });
  links.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (
      navLinks?.classList.contains("active") &&
      !navLinks.contains(event.target) &&
      !hamburger?.contains(event.target)
    )
      closeMenu();
  });

  /* Reveal-on-scroll */
  const revealTargets = document.querySelectorAll(
    ".about-grid, .skill-card, .project-card, .contact-container, .info-item",
  );
  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.transitionDelay = `${Math.min(index % 6, 5) * 55}ms`;
  });
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealTargets.forEach((element) => revealObserver.observe(element));
  } else
    revealTargets.forEach((element) => element.classList.add("is-visible"));

  /* Active navigation link */
  const sections = document.querySelectorAll("section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((link) =>
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`,
              ),
            );
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* Scroll progress and pointer glow */
  const progress = document.createElement("div");
  progress.id = "motion-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);
  let scrollTicking = false;
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    const percent = scrollable > 0 ? (scrollY / scrollable) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
    scrollTicking = false;
  }
  addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateProgress);
      }
    },
    { passive: true },
  );
  updateProgress();

  if (!reduceMotion && matchMedia("(pointer: fine)").matches) {
    let pointerFrame = 0;
    addEventListener(
      "pointermove",
      (event) => {
        if (pointerFrame) return;
        pointerFrame = requestAnimationFrame(() => {
          root.style.setProperty("--pointer-x", `${event.clientX}px`);
          root.style.setProperty("--pointer-y", `${event.clientY}px`);
          pointerFrame = 0;
        });
      },
      { passive: true },
    );

    document.querySelectorAll(".project-card, .skill-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const strength = card.classList.contains("project-card") ? 5 : 7;
        card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * strength}deg) rotateY(${(x - 0.5) * (strength + 2)}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* Neon Arcade */
  const gameCanvas = document.getElementById("neon-game");
  if (gameCanvas) {
    const gameContext = gameCanvas.getContext("2d");
    const stage = document.getElementById("game-stage");
    const overlay = document.getElementById("game-overlay");
    const startButton = document.getElementById("game-start");
    const scoreOut = document.getElementById("game-score");
    const bestOut = document.getElementById("game-best");
    const message = document.getElementById("game-message");
    const submessage = document.getElementById("game-submessage");
    let width = 0,
      height = 350,
      running = false,
      raf = 0,
      score = 0,
      best = 0,
      frame = 0,
      spawn = 0,
      last = 0;
    const player = { x: 0, y: 0, w: 27, h: 27, speed: 6 };
    let objects = [],
      particles = [],
      keys = { left: false, right: false };
    try {
      best = Number(localStorage.getItem("ziadNeonBest")) || 0;
    } catch (error) {}
    bestOut.textContent = String(best).padStart(4, "0");

    function resizeGame() {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      width = Math.max(280, rect.width);
      height = innerWidth <= 600 ? 300 : 350;
      gameCanvas.width = width * dpr;
      gameCanvas.height = height * dpr;
      gameCanvas.style.height = `${height}px`;
      gameContext.setTransform(dpr, 0, 0, dpr, 0, 0);
      player.y = height - 52;
      player.x = Math.min(Math.max(player.x, 0), width - player.w);
      if (!player.x) player.x = width / 2 - player.w / 2;
      drawGame();
    }
    function burst(x, y, color) {
      for (let i = 0; i < 12; i++)
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          life: 1,
          color,
        });
    }
    function drawGame() {
      gameContext.clearRect(0, 0, width, height);
      const background = gameContext.createLinearGradient(0, 0, width, height);
      background.addColorStop(0, "#09142b");
      background.addColorStop(1, "#080b1b");
      gameContext.fillStyle = background;
      gameContext.fillRect(0, 0, width, height);
      gameContext.strokeStyle = "rgba(82,197,255,.09)";
      for (let x = 0; x < width; x += 34) {
        gameContext.beginPath();
        gameContext.moveTo(x, 0);
        gameContext.lineTo(x, height);
        gameContext.stroke();
      }
      for (let y = frame % 34; y < height; y += 34) {
        gameContext.beginPath();
        gameContext.moveTo(0, y);
        gameContext.lineTo(width, y);
        gameContext.stroke();
      }
      for (let i = 0; i < 28; i++) {
        const x = (i * 97) % width,
          y = (i * 53 + frame * 0.22) % height;
        gameContext.fillStyle = `rgba(160,220,255,${0.18 + (i % 4) * 0.12})`;
        gameContext.fillRect(x, y, 2, 2);
      }
      objects.forEach((object) => {
        if (object.type === "orb") {
          gameContext.save();
          gameContext.shadowBlur = 18;
          gameContext.shadowColor = "#39f4e5";
          const gradient = gameContext.createRadialGradient(
            object.x,
            object.y,
            1,
            object.x,
            object.y,
            13,
          );
          gradient.addColorStop(0, "#e8fffd");
          gradient.addColorStop(0.35, "#45f5e5");
          gradient.addColorStop(1, "rgba(42,230,255,0)");
          gameContext.fillStyle = gradient;
          gameContext.beginPath();
          gameContext.arc(object.x, object.y, 13, 0, Math.PI * 2);
          gameContext.fill();
          gameContext.restore();
        } else {
          gameContext.save();
          gameContext.shadowBlur = 13;
          gameContext.shadowColor = "#ff4c9a";
          gameContext.fillStyle = "#ff4f91";
          gameContext.beginPath();
          gameContext.roundRect(
            object.x - object.size / 2,
            object.y - object.size / 2,
            object.size,
            object.size,
            5,
          );
          gameContext.fill();
          gameContext.restore();
        }
      });
      particles.forEach((particle) => {
        gameContext.globalAlpha = Math.max(0, particle.life);
        gameContext.fillStyle = particle.color;
        gameContext.fillRect(particle.x, particle.y, 3, 3);
      });
      gameContext.globalAlpha = 1;
      gameContext.save();
      gameContext.translate(player.x + player.w / 2, player.y + player.h / 2);
      gameContext.shadowBlur = 22;
      gameContext.shadowColor = "#52dfff";
      gameContext.fillStyle = "#62eaff";
      gameContext.beginPath();
      gameContext.moveTo(0, -18);
      gameContext.lineTo(14, 12);
      gameContext.lineTo(0, 7);
      gameContext.lineTo(-14, 12);
      gameContext.closePath();
      gameContext.fill();
      gameContext.fillStyle = "#fff";
      gameContext.beginPath();
      gameContext.arc(0, 0, 4, 0, Math.PI * 2);
      gameContext.fill();
      gameContext.restore();
    }
    function finishGame() {
      running = false;
      cancelAnimationFrame(raf);
      if (score > best) {
        best = score;
        bestOut.textContent = String(best).padStart(4, "0");
        try {
          localStorage.setItem("ziadNeonBest", best);
        } catch (error) {}
      }
      message.textContent = translations[language].gameOver;
      submessage.textContent = translations[language].scoreMessage.replace(
        "{score}",
        score,
      );
      startButton.innerHTML = `${translations[language].playAgain} <i class="fas fa-redo"></i>`;
      overlay.classList.remove("is-hidden");
    }
    function gameTick(time) {
      if (!running) return;
      const delta = Math.min((time - (last || time)) / 16.67, 2);
      last = time;
      frame += delta;
      spawn += delta;
      if (keys.left) player.x -= player.speed * delta;
      if (keys.right) player.x += player.speed * delta;
      player.x = Math.max(0, Math.min(width - player.w, player.x));
      if (spawn > Math.max(24, 55 - score / 9)) {
        const isOrb = Math.random() > 0.36;
        objects.push({
          type: isOrb ? "orb" : "block",
          x: 18 + Math.random() * (width - 36),
          y: -18,
          size: isOrb ? 13 : 23,
          speed: (2.3 + Math.min(score / 140, 3)) * (isOrb ? 1 : 1.12),
        });
        spawn = 0;
      }
      objects.forEach((object) => (object.y += object.speed * delta));
      for (let i = objects.length - 1; i >= 0; i--) {
        const object = objects[i];
        const hit =
          object.type === "orb"
            ? Math.hypot(
                player.x + player.w / 2 - object.x,
                player.y + player.h / 2 - object.y,
              ) < 22
            : Math.abs(player.x + player.w / 2 - object.x) <
                player.w / 2 + object.size / 2 - 3 &&
              Math.abs(player.y + player.h / 2 - object.y) <
                player.h / 2 + object.size / 2 - 3;
        if (hit) {
          if (object.type === "block") {
            burst(object.x, object.y, "#ff579b");
            drawGame();
            finishGame();
            return;
          }
          score += 10;
          scoreOut.textContent = String(score).padStart(4, "0");
          burst(object.x, object.y, "#4df5e4");
          objects.splice(i, 1);
          continue;
        }
        if (object.y > height + 30) objects.splice(i, 1);
      }
      particles = particles.filter((particle) => particle.life > 0);
      particles.forEach((particle) => {
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.life -= 0.035 * delta;
      });
      drawGame();
      raf = requestAnimationFrame(gameTick);
    }
    function startGame() {
      cancelAnimationFrame(raf);
      score = 0;
      frame = 0;
      spawn = 0;
      last = 0;
      objects = [];
      particles = [];
      player.x = width / 2 - player.w / 2;
      player.y = height - 52;
      scoreOut.textContent = "0000";
      keys.left = keys.right = false;
      message.textContent = translations[language].gameReady;
      submessage.textContent = translations[language].gameDescription;
      startButton.innerHTML = `${translations[language].startGame} <i class="fas fa-play"></i>`;
      running = true;
      overlay.classList.add("is-hidden");
      raf = requestAnimationFrame(gameTick);
    }
    startButton.addEventListener("click", startGame);
    addEventListener("keydown", (event) => {
      if (["ArrowLeft", "ArrowRight", "a", "A", "d", "D"].includes(event.key)) {
        if (event.key.startsWith("Arrow")) event.preventDefault();
        if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a")
          keys.left = true;
        if (event.key === "ArrowRight" || event.key.toLowerCase() === "d")
          keys.right = true;
      }
    });
    addEventListener("keyup", (event) => {
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a")
        keys.left = false;
      if (event.key === "ArrowRight" || event.key.toLowerCase() === "d")
        keys.right = false;
    });
    document.querySelectorAll(".touch-controls button").forEach((button) => {
      const direction = button.dataset.move;
      const stop = () => {
        keys[direction] = false;
      };
      button.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        keys[direction] = true;
      });
      ["pointerup", "pointercancel", "pointerleave"].forEach((type) =>
        button.addEventListener(type, stop),
      );
    });
    addEventListener("resize", resizeGame);
    resizeGame();
  }

  /* Footer year and contact mail */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  // Contact submit handled by backend API code below.
})();

// Contact form -> backend API (Node + Prisma + MongoDB Atlas + nodemailer)
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("contact-status");
  const API_URL = window.CONTACT_API_URL || "http://localhost:4000/api/contact";
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    if (status) status.textContent = "Sending...";
    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      const res = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to send");
      if (status) status.textContent = "Message sent successfully. Thank you!";
      form.reset();
    } catch (err) {
      if (status) status.textContent = "Could not send. Please try again or email ziaeldeep84@gmail.com";
      console.error(err);
    } finally { btn.disabled = false; }
  });
})();

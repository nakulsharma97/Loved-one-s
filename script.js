const typingText = document.getElementById("typing-text");
const message = `Sometimes I sit and think about you, and I honestly wonder how someone can be so effortlessly amazing without even trying. You have this calm, beautiful energy that makes everything around you feel lighter and happier. It's like wherever you go, you carry a little bit of warmth with you, and people can't help but feel comfortable around you.

Your smile... I don't think I'll ever get tired of it. It's not just a smile, it's the kind that can instantly make a bad day better. Even on days when nothing feels right, just talking to you or seeing you happy somehow fixes things. And your laugh? It's one of those rare things that stays in my mind long after the moment is gone. It's real, it's pure, and it's something I genuinely treasure.

But honestly, what makes you truly special isn't just how beautiful you look (which you obviously are), it's who you are as a person. You have such a kind heart. You care about people in a way that's so genuine and rare. You listen without judging, you understand without needing too many words, and you always somehow know exactly what to say when someone needs it the most. That's not something everyone has - that's something really special.

You've been there for me in ways I probably don't even say thank you for enough. In my good moments, you've celebrated with me, and in my bad ones, you've stood beside me without making me feel alone. You make things feel easier, lighter, and somehow more meaningful.

With you, everything feels natural. I don't have to pretend to be someone else or hide anything. I can just be myself, and that's something I truly value. You're not just someone I talk to... you're someone I trust, someone I feel comfortable with, someone who just gets me.

You're not just my best friend - you're my comfort place, my safe space, and honestly, one of the best parts of my life. Having you around makes everything better in ways I can't even fully explain.

And I really hope you know this... you matter a lot. More than you probably realize. You bring so much positivity, happiness, and meaning into my life just by being you.

I don't say this enough, but I'm really, really lucky to have you. ❤️`;
const music = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicStatus = document.getElementById("music-status");
const themeToggle = document.getElementById("theme-toggle");
const surpriseBtn = document.getElementById("surprise-btn");
const hiddenMessage = document.getElementById("hidden-message");
const heartsContainer = document.getElementById("hearts-container");

let typingIndex = 0;
let typingStarted = false;

function typeMessage() {
  if (typingIndex < message.length) {
    typingText.textContent += message.charAt(typingIndex);
    typingIndex += 1;
    setTimeout(typeMessage, 38);
  }
}

function startTypingOnce() {
  if (!typingStarted) {
    typingStarted = true;
    typeMessage();
  }
}

function toggleMusic() {
  if (!music) {
    return;
  }

  if (music.paused) {
    music
      .play()
      .then(() => {
        musicToggle.textContent = "❚❚";
        musicToggle.setAttribute("aria-label", "Pause music");
        if (musicStatus) {
          musicStatus.textContent = "Now playing your love song...";
        }
      })
      .catch(() => {
        musicToggle.textContent = "♪";
        if (musicStatus) {
          musicStatus.textContent =
            "Couldn't start audio. Tap anywhere once, then press ♪.";
        }
      });
  } else {
    music.pause();
    musicToggle.textContent = "♪";
    musicToggle.setAttribute("aria-label", "Play music");
    if (musicStatus) {
      musicStatus.textContent = "Music paused.";
    }
  }
}

function attemptAutoPlay() {
  if (!music) {
    return;
  }

  music
    .play()
    .then(() => {
      musicToggle.textContent = "❚❚";
      musicToggle.setAttribute("aria-label", "Pause music");
      if (musicStatus) {
        musicStatus.textContent = "Now playing your love song...";
      }
    })
    .catch(() => {
      if (musicStatus) {
        musicStatus.textContent = "Tap ♪ to play our song.";
      }
    });
}

function enableMusicAfterFirstInteraction() {
  const startOnFirstGesture = (event) => {
    // Ignore direct clicks on the music button to avoid play-then-pause conflict.
    if (event?.target?.closest && event.target.closest("#music-toggle")) {
      return;
    }

    attemptAutoPlay();
    window.removeEventListener("pointerdown", startOnFirstGesture);
    window.removeEventListener("keydown", startOnFirstGesture);
  };

  window.addEventListener("pointerdown", startOnFirstGesture);
  window.addEventListener("keydown", startOnFirstGesture);
}

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("romantic-theme", theme);
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
}

function revealOnScroll() {
  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          if (entry.target.closest("#message")) {
            startTypingOnce();
          }
        }
      });
    },
    { threshold: 0.2 },
  );

  revealElements.forEach((element) => observer.observe(element));
}

function createFloatingHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.2 ? "❤" : "❥";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.bottom = "-20px";
  heart.style.fontSize = `${12 + Math.random() * 20}px`;
  heart.style.animationDuration = `${5 + Math.random() * 5}s`;

  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 10000);
}

function startHearts() {
  setInterval(createFloatingHeart, 450);
}

function heartBurst(sourceElement) {
  const rect = sourceElement.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  for (let i = 0; i < 24; i += 1) {
    const burst = document.createElement("span");
    burst.className = "burst-heart";
    burst.textContent = i % 4 === 0 ? "✨" : "❤";
    const angle = (Math.PI * 2 * i) / 24;
    const radius = 70 + Math.random() * 80;
    burst.style.setProperty("--x", `${Math.cos(angle) * radius}px`);
    burst.style.setProperty("--y", `${Math.sin(angle) * radius}px`);
    burst.style.left = `${originX}px`;
    burst.style.top = `${originY}px`;

    document.body.appendChild(burst);
    setTimeout(() => burst.remove(), 900);
  }
}

function addTiltListeners(item) {
  if (item.dataset.tiltReady === "true") {
    return;
  }

  item.dataset.tiltReady = "true";

  item.addEventListener("mousemove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = (x / rect.width - 0.5) * 12;
    const rotateX = (0.5 - y / rect.height) * 12;
    item.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
}

function apply3DTilt() {
  const items = document.querySelectorAll(".tilt-3d, .gallery-item");
  items.forEach((item) => addTiltListeners(item));
}

function init() {
  const savedTheme = localStorage.getItem("romantic-theme") || "light";
  applyTheme(savedTheme);

  revealOnScroll();
  startHearts();

  musicToggle.addEventListener("click", toggleMusic);
  themeToggle.addEventListener("click", toggleTheme);

  attemptAutoPlay();
  enableMusicAfterFirstInteraction();

  music.addEventListener("error", () => {
    if (musicStatus) {
      musicStatus.textContent =
        "Song file not found. Check the audio filename/path in index.html.";
    }
  });

  surpriseBtn.addEventListener("click", () => {
    hiddenMessage.classList.add("show");
    heartBurst(surpriseBtn);
  });

  apply3DTilt();
}

init();

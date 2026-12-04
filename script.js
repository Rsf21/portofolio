(function () {
  var DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";
  var SI = "https://cdn.simpleicons.org/";

  var stack = [
    ["Node.js", "images/nodejs.webp"],
    ["Express.js", DEV + "express/express-original.svg", 1],
    ["NestJS", DEV + "nestjs/nestjs-original.svg"],
    ["EJS", "images/Ejs.svg"],
    ["TypeScript", DEV + "typescript/typescript-original.svg"],
    ["JavaScript", DEV + "javascript/javascript-original.svg"],
    ["HTML", DEV + "html5/html5-original.svg"],
    ["Bootstrap", DEV + "bootstrap/bootstrap-original.svg"],
    ["MySQL", DEV + "mysql/mysql-original.svg"],
    ["Prisma", DEV + "prisma/prisma-original.svg", 1],
    ["REST API", "images/rest-api-icon.webp"],
  ];
  var tools = [
    ["Docker", DEV + "docker/docker-original.svg"],
    ["Git", DEV + "git/git-original.svg"],
    ["GitHub Actions", SI + "githubactions/2088FF"],
    ["Postman", DEV + "postman/postman-original.svg"],
    ["Swagger", DEV + "swagger/swagger-original.svg"],
    ["Claude", SI + "claude/D97757"],
    ["Canva", "images/canva.webp"],
  ];
  var contacts = [
    [
      "GitHub",
      "",
      "https://github.com/Rsf21",
      DEV + "github/github-original.svg",
      1,
    ],
    [
      "Email",
      "rezasepta210@gmail.com",
      "mailto:rezasepta210@gmail.com",
      SI + "gmail/EA4335",
    ],
    ["WhatsApp", "", "https://wa.me/6287775658059", SI + "whatsapp/25D366"],
    ["TikTok", "", "https://www.tiktok.com/@hi-story", SI + "tiktok/000000", 1],
    [
      "Instagram",
      "",
      "https://www.instagram.com/jason_ibraahim",
      SI + "instagram/E4405F",
    ],
  ];

  var info = {
    "Node.js":
      "JavaScript runtime that runs outside the browser. The base of my backend projects.",
    "Express.js":
      "Minimal web framework for Node.js, used to build servers and REST APIs.",
    NestJS:
      "Structured Node.js framework written in TypeScript, organized into modules with dependency injection.",
    EJS: "Templating language that renders HTML pages from JavaScript data on the server.",
    TypeScript:
      "JavaScript with static types, which catches many bugs before the code even runs.",
    JavaScript:
      "The language of the web, used for interactive pages and for server-side logic.",
    HTML: "The markup language that gives every web page its structure.",
    Bootstrap:
      "CSS framework with ready-made components for building responsive layouts quickly.",
    MySQL:
      "Open-source relational database that stores data in tables and is queried with SQL.",
    Prisma:
      "ORM for Node.js and TypeScript that makes working with databases type-safe.",
    "REST API":
      "A style of web API where clients use HTTP methods like GET and POST to work with resources.",
    Docker:
      "Packages an app and its dependencies into containers so it runs the same everywhere.",
    Git: "Version control system that tracks every change made to the code.",
    "GitHub Actions":
      "Automation built into GitHub, for running tests and deployments on every push.",
    Postman:
      "Tool for sending requests to an API and inspecting the responses while testing.",
    Swagger:
      "Tooling for designing and documenting REST APIs with the OpenAPI specification.",
    Claude:
      "AI assistant from Anthropic that helps me with coding, debugging, and learning new things.",
    Canva:
      "Online design tool for making graphics, posters, and presentations.",
  };

  function tiles(id, infoId, list) {
    var wrap = document.getElementById(id),
      panel = document.getElementById(infoId),
      cur = null;
    wrap.innerHTML = list
      .map(function (t) {
        var inner = t[1]
          ? '<img class="lg ' +
            (t[2] ? "inv" : "") +
            '" src="' +
            t[1] +
            '" alt="' +
            t[0] +
            '" loading="lazy" onerror="this.style.visibility=\'hidden\'">'
          : '<span class="txt">' + t[0] + "</span>";
        return (
          '<button type="button" class="lgb" data-n="' +
          t[0] +
          '" title="' +
          t[0] +
          '" aria-label="' +
          t[0] +
          '">' +
          inner +
          "</button>"
        );
      })
      .join("");
    function close() {
      cur = null;
      wrap.classList.remove("has-sel");
      panel.classList.remove("open");
      wrap.querySelectorAll(".lgb").forEach(function (x) {
        x.classList.remove("on");
      });
    }
    wrap.addEventListener("click", function (e) {
      var b = e.target.closest(".lgb");
      if (!b) return;
      var n = b.dataset.n;
      if (cur === n) {
        close();
        return;
      }
      cur = n;
      wrap.classList.add("has-sel");
      wrap.querySelectorAll(".lgb").forEach(function (x) {
        x.classList.toggle("on", x === b);
      });
      panel.innerHTML =
        '<div class="box"><b>' + n + "</b><p>" + (info[n] || "") + "</p></div>";
      panel.classList.add("open");
    });
    document.addEventListener("click", function (e) {
      if (cur && !wrap.contains(e.target) && !panel.contains(e.target)) close();
    });
  }
  tiles("stackTiles", "stackInfo", stack);
  tiles("toolTiles", "toolInfo", tools);

  var tech = {
    node: ["images/nodejs.webp"],
    express: [DEV + "express/express-original.svg", 1],
    nest: [DEV + "nestjs/nestjs-original.svg"],
    ejs: ["images/Ejs.svg"],
    ts: [DEV + "typescript/typescript-original.svg"],
    js: [DEV + "javascript/javascript-original.svg"],
    html: [DEV + "html5/html5-original.svg"],
    bootstrap: [DEV + "bootstrap/bootstrap-original.svg"],
    mysql: [DEV + "mysql/mysql-original.svg"],
    prisma: [DEV + "prisma/prisma-original.svg", 1],
    rest: ["images/rest-api-icon.webp"],
    supabase: [SI + "supabase/3FCF8E"],
    docker: [DEV + "docker/docker-original.svg"],
    git: [DEV + "git/git-original.svg"],
    actions: [SI + "githubactions/2088FF"],
    postman: [DEV + "postman/postman-original.svg"],
    swagger: [DEV + "swagger/swagger-original.svg"],
    claude: [SI + "claude/D97757"],
    canva: ["images/canva.webp"],
  };
  document.querySelectorAll(".marquee").forEach(function (m) {
    var keys = m.dataset.tech.split(","),
      set = "";
    keys.forEach(function (k) {
      var t = tech[k];
      if (!t) return;
      set +=
        '<img class="' +
        (t[1] ? "inv" : "") +
        '" src="' +
        t[0] +
        '" alt="' +
        k +
        '" onerror="this.style.visibility=\'hidden\'">';
    });
    m.innerHTML = '<div class="track">' + set + "</div>";
  });

  document.getElementById("links").innerHTML = contacts
    .map(function (c) {
      var ext =
        c[2].indexOf("mailto") === 0 ? "" : ' target="_blank" rel="noopener"';
      return (
        '<a class="ico" href="' +
        c[2] +
        '"' +
        ext +
        ' aria-label="' +
        c[0] +
        '" title="' +
        c[0] +
        '"><img class="' +
        (c[4] ? "inv" : "") +
        '" src="' +
        c[3] +
        '" alt="' +
        c[0] +
        '" onerror="this.style.visibility=\'hidden\'"></a>'
      );
    })
    .join("");

  var box = document.getElementById("photos"),
    order = [].slice.call(box.children),
    busy = false,
    sx = null,
    dx = 0;
  var pos = [
    "translate(0,0) rotate(0deg) scale(1)",
    "translate(16px,14px) rotate(5deg) scale(.96)",
    "translate(-14px,22px) rotate(-5deg) scale(.92)",
  ];
  function layout() {
    order.forEach(function (c, i) {
      c.style.zIndex = order.length - i;
      c.style.transition = "none";
      c.style.transform = pos[Math.min(i, 2)];
      c.style.opacity = "1";
    });
  }
  function next(dir) {
    if (busy) return;
    busy = true;
    var top = order[0],
      n = order.length;
    top.style.transition = "transform .38s ease,opacity .3s";
    top.style.transform =
      "translate(" + dir * 115 + "%,0) rotate(" + dir * 16 + "deg)";
    top.style.opacity = "0";
    order.slice(1).forEach(function (c, i) {
      c.style.transition = "transform .5s cubic-bezier(.2,.8,.2,1)";
      c.style.transform = pos[Math.min(i, 2)];
      c.style.zIndex = n - 1 - i;
    });
    setTimeout(function () {
      order.push(order.shift());
      top.style.transition = "none";
      order.forEach(function (c, i) {
        c.style.zIndex = n - i;
      });
      top.style.transform = pos[Math.min(n - 1, 2)];
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          top.style.transition = "opacity .3s";
          top.style.opacity = "1";
          busy = false;
        });
      });
    }, 390);
  }
  layout();
  box.addEventListener("pointerdown", function (e) {
    if (busy) return;
    sx = e.clientX;
    dx = 0;
    box.setPointerCapture(e.pointerId);
    order[0].style.transition = "none";
  });
  box.addEventListener("pointermove", function (e) {
    if (sx === null) return;
    dx = e.clientX - sx;
    order[0].style.transform =
      "translate(" + dx + "px,0) rotate(" + dx / 18 + "deg)";
  });
  function end() {
    if (sx === null) return;
    var d = dx;
    sx = null;
    if (Math.abs(d) > 60) next(d > 0 ? 1 : -1);
    else if (Math.abs(d) < 6) next(1);
    else {
      order[0].style.transition = "transform .3s ease";
      order[0].style.transform = pos[0];
    }
  }
  box.addEventListener("pointerup", end);
  box.addEventListener("pointercancel", end);
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") next(1);
    if (e.key === "ArrowLeft") next(-1);
  });

  var bot = document.getElementById("bot"),
    bt = document.getElementById("botToggle");
  function isMobile() {
    return window.innerWidth <= 860;
  }
  function setNav(o) {
    bot.classList.toggle("open", o);
    document.body.classList.toggle("nav-open", o);
    bt.setAttribute("aria-expanded", o ? "true" : "false");
  }
  setNav(!isMobile());
  bt.addEventListener("click", function () {
    setNav(!bot.classList.contains("open"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && bot.classList.contains("open")) setNav(false);
  });
  document.addEventListener("click", function (e) {
    if (isMobile() && bot.classList.contains("open") && !bot.contains(e.target))
      setNav(false);
  });

  var links = [].slice.call(document.querySelectorAll("#menu a")),
    targets = links
      .map(function (a) {
        return document.querySelector(a.getAttribute("href"));
      })
      .filter(Boolean);
  links.forEach(function (a) {
    a.addEventListener("click", function () {
      if (isMobile()) setNav(false);
    });
  });
  function spy() {
    var y = window.innerHeight * 0.3,
      active = targets.length ? targets[0].id : null;
    targets.forEach(function (s) {
      if (s.getBoundingClientRect().top <= y) active = s.id;
    });
    links.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + active;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", spy, { passive: true });
  window.addEventListener("resize", spy);
  spy();

  var root = document.documentElement,
    tb = document.getElementById("theme"),
    tl = document.getElementById("themeLab");
  function dark() {
    return (
      root.dataset.theme === "dark" ||
      (!root.dataset.theme &&
        matchMedia("(prefers-color-scheme: dark)").matches)
    );
  }
  function lab() {
    var d = dark();
    tb.classList.toggle("is-dark", d);
    tl.textContent = d ? "DARK" : "LIGHT";
  }
  tb.onclick = function () {
    root.dataset.theme = dark() ? "light" : "dark";
    lab();
  };
  lab();
})();

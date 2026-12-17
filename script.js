// Мобильное меню
const burger = document.getElementById("burger");
const topNav = document.getElementById("topNav");

if (burger && topNav) {
  burger.addEventListener("click", function () {
    topNav.classList.toggle("open");
  });
}

// Просмотр фото крупно по клику (лайтбокс)
function initLightbox() {
  let modal = document.getElementById("photoModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "photoModal";
    modal.style.cssText =
      "display:none;position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:999;align-items:center;justify-content:center;padding:20px;cursor:zoom-out;";
    modal.innerHTML =
      '<img id="photoModalImg" src="" alt="" style="max-width:95%;max-height:90vh;border-radius:12px;object-fit:contain;">';
    document.body.appendChild(modal);

    modal.addEventListener("click", function () {
      modal.style.display = "none";
    });
  }

  const modalImg = document.getElementById("photoModalImg");
  document.addEventListener("click", function (e) {
    const img = e.target.closest(".js-zoom, .slider-photo, .studio-slide-photo");
    if (img && img.src) {
      modalImg.src = img.src;
      modalImg.alt = img.alt || "";
      modal.style.display = "flex";
    }
  });
}

initLightbox();

// Листалка с горизонтальной прокруткой (не трогает готовые фото в HTML)
function initScrollSlider(config) {
  const trackEl = document.getElementById(config.trackId);
  const prevBtn = document.getElementById(config.prevId);
  const nextBtn = document.getElementById(config.nextId);
  const dotsWrap = document.getElementById(config.dotsId);
  const capEl = config.captionId ? document.getElementById(config.captionId) : null;

  if (!trackEl) return;

  // Если переданы слайды (для студий) — рисуем их
  if (config.slides && config.slides.length > 0) {
    trackEl.innerHTML = "";
    config.slides.forEach(function (slide) {
      const item = document.createElement("div");
      item.className = "slide-item";

      const img = document.createElement("img");
      img.src = slide.src;
      img.alt = slide.caption || "";
      img.className = (config.photoClass || "studio-slide-photo") + " js-zoom";

      item.appendChild(img);
      trackEl.appendChild(item);
    });
  }

  const items = trackEl.querySelectorAll(".slide-item");
  if (items.length === 0) return;

  let index = 0;

  function updateDots() {
    if (!dotsWrap) return;
    const dots = dotsWrap.querySelectorAll(".dot");
    dots.forEach(function (dot, i) {
      dot.classList.toggle("active", i === index);
    });
  }

  function updateCaption() {
    if (capEl && config.slides && config.slides[index]) {
      capEl.textContent = config.slides[index].caption || "";
    }
  }

  function goTo(newIndex, smooth) {
    index = (newIndex + items.length) % items.length;
    trackEl.scrollTo({
      left: items[index].offsetLeft - trackEl.offsetLeft,
      behavior: smooth === false ? "auto" : "smooth"
    });
    updateCaption();
    updateDots();
  }

  if (dotsWrap) {
    dotsWrap.innerHTML = "";
    items.forEach(function (_, i) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Фото " + (i + 1));
      dot.addEventListener("click", function () {
        goTo(i, true);
      });
      dotsWrap.appendChild(dot);
    });
  }

  if (prevBtn) {
    prevBtn.onclick = function () {
      goTo(index - 1, true);
    };
  }

  if (nextBtn) {
    nextBtn.onclick = function () {
      goTo(index + 1, true);
    };
  }

  let timer;
  trackEl.onscroll = function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      const w = trackEl.clientWidth || 1;
      const cur = Math.round(trackEl.scrollLeft / w);
      const bounded = Math.max(0, Math.min(items.length - 1, cur));
      if (bounded !== index) {
        index = bounded;
        updateCaption();
        updateDots();
      }

}, 60);
  };

  goTo(0, false);
}

// Прогулки на главной (берёт фото прямо из HTML)
initScrollSlider({
  trackId: "walkTrack",
  prevId: "walkPrev",
  nextId: "walkNext",
  dotsId: "walkDots"
});

// Подробное описание каждого занятия и листалка фото
const studiosInfo = {
  clay: {
    title: "Глиняная сказка",
    schedule: "ПН 17:00-18:30 • 4-10 лет",
    description:
      "Знакомство с глиной, фактурами, объёмом и свободное творчество. На занятии дети учатся чувствовать материал, лепить фигурки и целые композиции, развивать мелкую моторику, пространственное мышление и фантазию в спокойной творческой атмосфере.",
    slides: [
      { src: "img/clay.jpg", caption: "Глиняная сказка — лепка и работа с глиной" },
      { src: "img/clay-table.jpg", caption: "Глиняная сказка — работа с глиной за столом" },
      { src: "img/clay-florr.jpg", caption: "Глиняная сказка — лепка и творчество из глины" }
    ]
  },
  rhythm: {
    title: "Школа ритма",
    schedule: "ЧТ 17:00-17:45 • 4-10 лет",
    description:
      "Ритм, слух, координация и живое музицирование в группе. Ребята осваивают ритмические рисунки, учатся слышать друг друга, развивают чувство ритма, внимание и координацию движений на занятиях с барабанами и ритмическими инструментами.",
    slides: [
      { src: "img/music.png", caption: "Школа ритма — музыка и ритмика" },
      { src: "img/rhythm-drums.jpg", caption: "Школа ритма — занятие с барабанами" },
      { src: "img/drums-outdoor.jpg", caption: "Школа ритма — игра на барабанной установке" }
    ]
  },
  reggio: {
    title: "Reggiotoddler",
    schedule: "СБ 10:00-11:30 • 1-3 года",
    description:
      "Исследовательские и сенсорные занятия для самых маленьких. Малыши знакомятся с цветом, фактурами, кисточками и красками в бережном темпе, исследуют окружающий мир через игру и тактильный опыт.",
    slides: [
      { src: "img/paint.png", caption: "Reggiotoddler — рисование и сенсорное творчество" },
      { src: "img/wall-art.jpg", caption: "Reggiotoddler — творчество красками" },
      { src: "img/easel-yard.jpg", caption: "Reggiotoddler — рисование на мольбертах" }
    ]
  }
};

const detailBox = document.getElementById("studioDetail");
const detailTitle = document.getElementById("detailTitle");
const detailSchedule = document.getElementById("detailSchedule");
const detailDesc = document.getElementById("detailDesc");
const openButtons = document.querySelectorAll(".js-open-studio");

function openStudioDetail(key) {
  const info = studiosInfo[key];
  if (!info || !detailBox) return;

  detailTitle.textContent = info.title;
  detailSchedule.textContent = info.schedule;
  detailDesc.textContent = info.description;
  detailBox.hidden = false;

  initScrollSlider({
    trackId: "studioTrack",
    captionId: "studioSlideCaption",
    prevId: "studioPrev",
    nextId: "studioNext",
    dotsId: "studioDots",
    photoClass: "studio-slide-photo",
    slides: info.slides
  });

  detailBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

if (openButtons.length > 0) {
  openButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      openStudioDetail(btn.getAttribute("data-studio"));
    });
  });

  const hashKey = window.location.hash.replace("#", "");
  if (studiosInfo[hashKey]) {
    openStudioDetail(hashKey);
  }
}
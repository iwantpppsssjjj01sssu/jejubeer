/* ===================================================
   common.js - Clean Reveal Version (Updated Mega)
=================================================== */


/* ===============================
   Mega Header
=============================== */
(() => {

    const header = document.querySelector("[data-header]");
    const gnb = document.querySelector("[data-gnb]");
    const panel = document.querySelector("[data-panel]");
    const hero = document.querySelector(".hero");

    if (!header || !gnb || !panel) return;

    const items = [...gnb.querySelectorAll(".gnbItem")];
    const cols = [...panel.querySelectorAll(".jejuCol")];
    const HEADER_H = 92;

    const inHeroZone = () => {
        if (!hero) return true;
        return hero.getBoundingClientRect().bottom > HEADER_H;
    };

    const setActive = (key) => {
        items.forEach(li =>
            li.classList.toggle("isActive", li.dataset.menu === key)
        );
    };

    const open = (key) => {
        header.classList.add("isOpen");
        header.setAttribute("data-active", key);
        panel.setAttribute("aria-hidden", "false");
        setActive(key);
    };

    const close = () => {
        header.classList.remove("isOpen");
        header.removeAttribute("data-active");
        panel.setAttribute("aria-hidden", "true");
        items.forEach(li => li.classList.remove("isActive"));
    };

    /* ===============================
       상위 메뉴 hover
    =============================== */
    items.forEach(li => {
        li.addEventListener("mouseenter", () => {
            if (!inHeroZone()) return;
            open(li.dataset.menu);
        });

        li.addEventListener("focusin", () => {
            if (!inHeroZone()) return;
            open(li.dataset.menu);
        });
    });

    /* ===============================
       하위 컬럼 hover (🔥 핵심 추가)
    =============================== */
    cols.forEach(col => {
        col.addEventListener("mouseenter", () => {
            if (!inHeroZone()) return;
            open(col.dataset.col); // 해당 컬럼 기준으로 다시 활성화
        });
    });

    /* ===============================
       헤더 벗어나면 닫기
    =============================== */
    header.addEventListener("mouseleave", close);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") close();
    });

    window.addEventListener("scroll", () => {
        if (!inHeroZone()) close();
    }, { passive: true });

    close();

})();


/* ===============================
   제주맥주 Hover Fill
=============================== */
(() => {

    const el = document.querySelector(".section1__miniName");
    if (!el) return;

    const clamp = v => Math.min(1, Math.max(0, v));

    const setFill = (clientX) => {
        const r = el.getBoundingClientRect();
        const x = clamp((clientX - r.left) / r.width);
        el.style.setProperty("--fill", `${x * 100}%`);
    };

    el.addEventListener("pointerenter", e => setFill(e.clientX));
    el.addEventListener("pointermove", e => setFill(e.clientX));
    el.addEventListener("pointerleave", () => {
        el.style.setProperty("--fill", "0%");
    });

})();


/* ===============================
   Section2 Tabs (Item Toggle)
=============================== */
(() => {

  const tabs = document.querySelectorAll(".section2__tab");
  const items = document.querySelectorAll(".section2__item");

  if (!tabs.length || !items.length) return;

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {

      // 버튼 active 처리
      tabs.forEach(t => t.classList.remove("is-active"));
      tab.classList.add("is-active");

      const type = tab.textContent.trim();

      // 콘텐츠 전환
      items.forEach(item => {
        item.classList.remove("is-active");

        if (item.dataset.type === type) {
          item.classList.add("is-active");
        }
      });

    });
  });

})();


/* ===============================
   Section3 Filters
=============================== */
(() => {

    const filtersWrap = document.querySelector(".section3__filters");
    if (!filtersWrap) return;

    const btns = [...filtersWrap.querySelectorAll(".section3__filter")];

    btns.forEach(btn => {
        btn.addEventListener("click", () => {
            btns.forEach(b => b.classList.remove("is-active"));
            btn.classList.add("is-active");
        });
    });

})();


/* ===============================
   Wishlist Toggle (완전 안정 버전)
=============================== */
document.addEventListener("click", function(e){

  const btn = e.target.closest(".section3__wish");
  if(!btn) return;

  const liked = btn.classList.toggle("is-liked");

  btn.innerHTML = liked ? "♥" : "♡";
  btn.setAttribute("aria-pressed", liked ? "true" : "false");

});


/* ===============================
   Scroll Reveal (완전 안정 버전)
=============================== */
(() => {

  const reveals = document.querySelectorAll('.reveal');

  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, {
    threshold: 0.25,
    rootMargin: "0px 0px -10% 0px"
  });

  reveals.forEach(el => observer.observe(el));

})();

/* ===============================
   Section4 Drag Scroll
=============================== */

(() => {
  const marquee = document.querySelector(".section4__marquee");
  if (!marquee) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  marquee.addEventListener("mousedown", (e) => {
    isDown = true;
    marquee.classList.add("dragging");
    startX = e.pageX - marquee.offsetLeft;
    scrollLeft = marquee.scrollLeft;
  });

  marquee.addEventListener("mouseleave", () => {
    isDown = false;
  });

  marquee.addEventListener("mouseup", () => {
    isDown = false;
  });

  marquee.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - marquee.offsetLeft;
    const walk = (x - startX) * 1.5; // 스크롤 민감도
    marquee.scrollLeft = scrollLeft - walk;
  });
})();
/* ===============================
   Section4 Infinite Loop Fix
=============================== */
(() => {
  const track = document.querySelector(".section4__track");
  if (!track) return;

  // 카드 한 세트 복제
  const cards = [...track.children];

  cards.forEach(card => {
    const clone = card.cloneNode(true);
    track.appendChild(clone);
  });
})();


/* ===============================
   Full Menu Toggle
=============================== */

(() => {

  const menu = document.getElementById("fullMenu");
  const openBtn = document.querySelector(".headerMenu");
  const closeBtn = document.getElementById("menuClose");

  if(!menu || !openBtn || !closeBtn) return;

  openBtn.addEventListener("click", () => {
    menu.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  closeBtn.addEventListener("click", () => {
    menu.classList.remove("active");
    document.body.style.overflow = "";
  });

})();

/* ===============================
   Section1 Scroll Reveal
=============================== */
(() => {

  const items = document.querySelectorAll('.section1 .reveal-item');
  if(!items.length) return;

  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
      }
    });
  },{
    threshold:.2
  });

  items.forEach(el=>observer.observe(el));

})();

const langBox = document.getElementById("langBox");
const langBtn = langBox.querySelector(".langToggle");

langBtn.addEventListener("click", () => {
  langBox.classList.toggle("active");
});

/* ===============================
   Login Dropdown
=============================== */
(() => {

  const loginBox = document.getElementById("loginBox");
  if (!loginBox) return;

  const loginBtn = loginBox.querySelector(".loginToggle");

  loginBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    loginBox.classList.toggle("active");
  });

  // 바깥 클릭하면 닫힘
  document.addEventListener("click", () => {
    loginBox.classList.remove("active");
  });

})();

/* ===============================
   Hero Button Toggle
=============================== */
(() => {

  const btns = document.querySelectorAll(".hero__btn");
  if(!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      btns.forEach(b => {
        b.classList.remove("is-active");
        b.classList.remove("is-outline");
      });

      // 클릭한 버튼 활성화
      btn.classList.add("is-active");

      // 나머지 버튼 outline 상태
      btns.forEach(b => {
        if(b !== btn){
          b.classList.add("is-outline");
        }
      });

    });
  });

})();
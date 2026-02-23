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
   Section2 Tabs
=============================== */
(() => {

    const tabsWrap = document.querySelector(".section2__tabs");
    if (!tabsWrap) return;

    const tabs = [...tabsWrap.querySelectorAll(".section2__tab")];

    tabs.forEach(btn => {
        btn.addEventListener("click", () => {
            tabs.forEach(b => {
                b.classList.remove("is-active");
                b.setAttribute("aria-selected", "false");
            });
            btn.classList.add("is-active");
            btn.setAttribute("aria-selected", "true");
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
   Wishlist Toggle
=============================== */
(() => {

    const wishBtns = document.querySelectorAll(".sannection3__wish");
    if (!wishBtns.length) return;

    wishBtns.forEach(btn => {

        btn.textContent = "♡";
        btn.setAttribute("aria-pressed", "false");

        btn.addEventListener("click", () => {
            const liked = btn.classList.toggle("is-liked");
            btn.textContent = liked ? "♥" : "♡";
            btn.setAttribute("aria-pressed", liked ? "true" : "false");
        });

    });

})();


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
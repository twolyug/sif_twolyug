const NAVER_BOOKING_URL = "https://booking.naver.com/booking/5/bizes/16695";

const dom = {
  tabBtns: document.querySelectorAll(".tab-btn"),
  tabPanels: document.querySelectorAll(".tab-panel"),
  posterFrame: document.getElementById("poster-frame"),

  btnBook: document.getElementById("btn-book"),
  btnBooth: document.getElementById("btn-booth"),
  btnInvite: document.getElementById("btn-invite"),

  slidePanel: document.getElementById("slide-panel"),
  slideTitle: document.getElementById("slide-title"),
  slideClose: document.getElementById("slide-close"),
  naverLink: document.getElementById("naver-link"),
};

/* 탭 전환 */
dom.tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetTab = btn.dataset.tab;

    dom.tabBtns.forEach((b) => {
      const isSelected = b === btn;
      b.classList.toggle("is-active", isSelected);
      b.setAttribute("aria-pressed", String(isSelected));
    });

    dom.tabPanels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.panel === targetTab);
    });
  });
});

/* 포스터 입체감 */
if (dom.posterFrame) {
  dom.posterFrame.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const rect = dom.posterFrame.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    dom.posterFrame.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });

  dom.posterFrame.addEventListener("pointerleave", () => {
    dom.posterFrame.style.transform =
      "perspective(900px) rotateY(0deg) rotateX(0deg)";
  });
}

/* 슬라이드 패널 (예매 / 부스 배치도 / 초대권) */
dom.naverLink.href = NAVER_BOOKING_URL;

let currentSlide = null;

function openSlide(name, title, wide) {
  // 같은 버튼을 다시 누르면 닫기
  if (currentSlide === name) return closeSlide();

  currentSlide = name;
  dom.slideTitle.textContent = title;
  dom.slidePanel.classList.toggle("is-wide", wide);
  dom.slidePanel.querySelectorAll(".slide-panel__body").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.slide === name);
  });
  dom.slidePanel.classList.add("is-open");
  dom.slidePanel.setAttribute("aria-hidden", "false");
}

function closeSlide() {
  currentSlide = null;
  dom.slidePanel.classList.remove("is-open");
  dom.slidePanel.setAttribute("aria-hidden", "true");
}

dom.btnBook.addEventListener("click", () =>
  openSlide("book", "예매 안내", false),
);
dom.btnBooth.addEventListener("click", () =>
  openSlide("booth", "부스 배치도", true),
);
dom.btnInvite.addEventListener("click", () =>
  openSlide("invite", "초대권", false),
);
dom.slideClose.addEventListener("click", closeSlide);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && currentSlide) closeSlide();
});

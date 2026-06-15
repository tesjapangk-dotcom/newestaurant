/* =====================================================
   汎用サイトテンプレート - script.js
===================================================== */

// ===========================
// NAV — スクロール時に影追加
// ===========================
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
}

// ===========================
// NAV — スマホハンバーガーメニュー
// ===========================
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ===========================
// スクロールアニメーション（fade-in）
// ===========================
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
fadeEls.forEach(el => observer.observe(el));

// ===========================
// スムーススクロール（#アンカー）
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===========================
// ヒーロー背景のパララックス
// ===========================
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const s = window.scrollY;
    heroBg.style.transform = `scale(1.06) translateY(${s * 0.12}px)`;
  }, { passive: true });
}

// ===========================
// 予約フォーム — 送信処理（デモ用）
// ===========================
const rsvForms = document.querySelectorAll('.rsv-form');
rsvForms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    btn.textContent = '送信しました！';
    btn.style.background = '#5a8c5a';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '送信する';
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
});

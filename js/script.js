/* ====================================
  header 　ドロワーメニュー
   ==================================== */

const menuBtn = document.getElementById("header-menu-btn");
const drawerNav = document.getElementById("drawer-nav");

menuBtn.addEventListener("click", () => {
  // メニュー本体とボタンにクラスを付け外しする
  menuBtn.classList.toggle("is-open");
  drawerNav.classList.toggle("is-open");
});

/* ====================================
  fqa よくある質問　アコーディオン
   ==================================== */

// 全てのquestion要素を取得
const faqQuestions = document.querySelectorAll(".faq__question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    // クリックされたquestionの親要素（faq__item）にクラスを付与
    const item = question.parentElement;
    item.classList.toggle("is-active");

    // 他を閉じたい場合はここに追加処理を書けます
  });
});

/* ====================================
スクロールアニメーションライブラリ「AOS.js」   
==================================== */

AOS.init({
  duration: 1000,
  offset: 100,
  once: true,
});




/* ====================================
   スムーススクロール (jQuery版)
   ==================================== */
jQuery(function ($) { // $を引数に入れることで安全に使えるようになります
  $('a[href^="#"]').click(function () {
    const speed = 500;
    const href = $(this).attr("href");
    const target = $(href == "#" || href == "" ? 'html' : href);

    // 要素が存在しない場合のガード（エラー防止）
    if (!target.length) return;

    const headerHeight = $(".header").innerHeight(); 
    const position = target.offset().top - headerHeight;

    $("html, body").animate({ scrollTop: position }, speed, "swing");

    // ドロワーを閉じる（Vanilla JSの変数menuBtnなどと混ぜずjQueryで完結させる）
    $("#header-menu-btn").removeClass("is-open");
    $("#drawer-nav").removeClass("is-open");

    return false;
  });
});
  /* ====================================
   works swiper ループスライダー
   ==================================== */


const swiper = new Swiper(".works__logo-swiper", {
  loop: true, // ループ有効
  slidesPerView: 2, // 一度に表示する枚数
  speed: 6000, // ループの時間
  allowTouchMove: false, // スワイプ無効
  autoplay: {
    delay: 0, // 途切れなくループ
    disableOnInteraction: false, // 触っても止まらないようにする
  },


    // PCやタブレットでの見え方を調整
    // 768px（タブレット〜）
  breakpoints: {
    768: {
      slidesPerView: 3,     // 3枚並べる
      spaceBetween: 40,
    },
    // 1024px（パソコンサイズ〜）
    1024: {
      slidesPerView: 5, // 5枚並べる
      centeredSlides: false,
      spaceBetween: 40,
    }
  },

});

  /* ====================================
   case 導入事例 swiper スライダー
   ==================================== */
const caseSwiper = new Swiper(".case__swiper", {
  loop: true,               // 最後まで行ったら最初に戻る
  slidesPerView: "auto", 
  centeredSlides: true,      
  spaceBetween: 32,         // カード同士の隙間
  
  // PCやタブレットでの見え方を調整
  breakpoints: {
    1024: {
      slidesPerView: 2,     // 2枚並べる
       centeredSlides: false, // ← ここ重要
      spaceBetween: 40,
    }
  },

  // ナビゲーションボタン（矢印）を付ける場合
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  
});   



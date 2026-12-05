// ローディング演出(幕が開く窓)と、背景の星。
//
// JS が動かないときの保険:
// - このファイルが読み込まれたときだけ <html> に "js" クラスを付ける。
//   CSS は "js" クラスがあるときだけローディング画面を出すので、JS が無効なときや、
//   このファイルを読み込めなかったときは、最初からリンクが表示される。
// - 画像の読み込みを待つのは最大 LOAD_WAIT_MAX ミリ秒。過ぎたら演出を始める。
// - JS が途中で止まっても、CSS のタイマー(css/style.css の「保険」)で 15 秒後にローディング画面が消える。
//
// OS で「動きを減らす」設定にしている人には、ローディングの演出を出さない("js" クラスを付けない)。
const reduceMotion = !!(window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches);
if (!reduceMotion) {
    document.documentElement.classList.add('js');
}

(function () {
    'use strict';

    const LOAD_WAIT_MAX = 4000;  // 画像の読み込みを待つ最大の時間
    const WAIT_BEFORE_OPEN = 3000; // 幕を開け始めるまでの時間
    const PRE_OPEN = 1200;  // 幕を少し開ける時間
    const OPEN = 1500;      // 幕を全部開ける時間
    const FADE_OUT = 1000;  // ローディング画面が消える時間

    // 星を count 個作って container に入れる
    function createStars(container, count) {
        if (!container) {
            return;
        }
        for (let i = 0; i < count; i++) {
            const star = document.createElement('div');
            star.className = 'static-star';

            const size = Math.random() * 2 + 1;                // 1-3px
            const brightness = Math.random() * 0.6 + 0.4;      // 0.4-1.0
            const minBrightness = brightness * 0.3;            // 明るさの 30% まで暗くなる
            const glow = size * (0.5 + Math.random() * 1.5);   // 大きさに合わせた光
            const twinkleDuration = Math.random() * 4 + 2;     // 2-6s
            const twinkleDelay = Math.random() * 5;            // 0-5s

            // element.style への代入は CSP に引っかからない
            star.style.width = size + 'px';
            star.style.height = size + 'px';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.setProperty('--brightness', brightness);
            star.style.setProperty('--min-brightness', minBrightness);
            star.style.setProperty('--glow', glow + 'px');
            star.style.setProperty('--twinkle-duration', twinkleDuration + 's');
            star.style.setProperty('--twinkle-delay', twinkleDelay + 's');

            container.appendChild(star);
        }
    }

    // 幕を開けて、ローディング画面を消す
    function playOpening() {
        const root = document.documentElement;
        const curtains = document.querySelector('.curtains');
        const loader = document.getElementById('loader');

        setTimeout(function () {
            if (curtains) {
                curtains.classList.add('is-pre-open');
            }
            setTimeout(function () {
                if (curtains) {
                    curtains.classList.add('is-open');
                }
                setTimeout(function () {
                    if (loader) {
                        loader.classList.add('fade-out');
                    }
                    setTimeout(function () {
                        root.classList.add('is-loaded');
                    }, FADE_OUT);
                }, OPEN);
            }, PRE_OPEN);
        }, WAIT_BEFORE_OPEN);
    }

    document.addEventListener('DOMContentLoaded', function () {
        createStars(document.getElementById('starsContainer'), 200);

        if (reduceMotion) {
            return;
        }

        createStars(document.getElementById('loaderBackground'), 100);
        createStars(document.getElementById('windowStars'), 20);

        // 画像の読み込みが終わるか、LOAD_WAIT_MAX が過ぎたら、演出を始める(1回だけ)
        let started = false;
        function start() {
            if (started) {
                return;
            }
            started = true;
            playOpening();
        }
        if (document.readyState === 'complete') {
            start();
        } else {
            window.addEventListener('load', start);
            setTimeout(start, LOAD_WAIT_MAX);
        }
    });
})();

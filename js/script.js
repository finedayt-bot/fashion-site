// ローディングから画面遷移
// ===================================================
const loadingAreaGrey = document.querySelector('#loading');
const loadingAreaGreen = document.querySelector('#loading-screen');
const loadingText = document.querySelector('#loading p');

window.addEventListener('load', () => {
    //ローディング中(グレースクリーン)
    loadingAreaGrey.animate(
        {
            opacity: [1, 0],
            visibility: 'hidden'
        },
        {
            duration: 200,
            delay: 1200,
            easing: 'ease',
            fill: 'forwards'
        }
    );
    //ローディング中（薄緑スクリーン）
    loadingAreaGreen.animate(
        {
            translate: ['0 100vh', '0 0', '0 -100vh']
        },
        {
            duration: 2000,
            delay: 800,
            easing: 'ease',
            fill: 'forwards',
        }
    );
    //ローディング中テキスト
    loadingText.animate(
        [
            {
                opacity: 1,
                offset: .8
            },
            {
                opacity: 0,
                offset: 1
            },
        ],
        {
            duration: 1200,
            easing: 'ease',
            fill: 'forwards'
        }
    );
});

//画像ギャラリー
// ===========================================
const mainImage = document.querySelector('.gallery-image img');
const thumbImages = document.querySelectorAll('.gallery-thumbnails img');

// thumbImages.forEach(element => {

// });
// for (let i = 0; i < thumbImages.length; i++) {
//     thumbImages[i].addEventListener('mouseover', (event) => {
//         // console.log(event.target.src);
//         mainImage.src = event.target.src;
//         mainImage.animate({ opacity: [0, 1] }, 500);
//     });
// }

// const animals = ['猫', '牛', 'トラ', 'うさぎ'];

// animals.forEach((animal) => {
//     console.log(animal);
// });
// //　↑も↓も同じ意味
// for (let i = 0; i < animals.length; i++) {
//     console.log(animals[i]);
// };


//配列名.forEach((各配列の要素) => {実行する内容});

// thumbImages.forEach((thumbImage) => {
//     console.log(thumbImage);
// });

thumbImages.forEach((thumbImage) => {
    thumbImage.addEventListener('mouseover', (event) => {
        mainImage.src = event.target.src;
        mainImage.animate({ opacity: [0, 1] }, 500);
    });
});



// スライドメニュー
// ==========================================
const menuOpen = document.querySelector('#menu-open');
const menuClose = document.querySelector('#menu-close');
const menuPanel = document.querySelector('#menu-panel');
const menuItems = document.querySelectorAll('#menu-panel li')
const menuOptions = {
    duration: 1400,
    easing: 'ease',
    fill: 'forwards'
};

//メニューを開く
menuOpen.addEventListener('click', () => {
    menuPanel.animate({ translate: ['100vw', 0] }, menuOptions);
    //リンクをひとつずつ順に表示
    menuItems.forEach((menuItem, index) => {
        console.log(`${index}番目のリスト`);
        menuItem.animate(
            {
                opacity: [0, 1], translate: ['2rem', 0],
            },
            {
                duration: 2400,
                delay: 300 * index,
                easing: 'ease',
                fill: 'forwards'
            }
        );
    });
});

//メニューを閉じる
menuClose.addEventListener('click', () => {
    menuPanel.animate({ translate: [0, '100vw'] }, menuOptions);
    menuItems.forEach((menuItem) => {
        menuItem.animate({ opacity: [1, 0] }, menuOptions);
    });
});

// 監視対象が範囲内に現れたら実行する動作
const animateFade = (entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // console.log(entry.target);
            entry.target.animate(
                {
                    opacity: [0, 1],
                    filter: ['blur(.4rem)', 'blur(0)'],
                    translate: ['0 4rem', 0],
                },
                {
                    duration: 2000,
                    easing: 'ease',
                    fill: 'forwards'
                }
            );
            obs.unobserve(entry.target);
        }
    });
};

//監視設定
const fadeObserver = new IntersectionObserver(animateFade);

//.fadeinを監視するよう指示
const fadeElements = document.querySelectorAll('.fadein');
fadeElements.forEach((fadeElement) => {
    fadeObserver.observe(fadeElement);
});

// // 　　★★　練習　　★★
// const animateFade = (entries) => {
//     entries.forEach((entry) => {
//         //交差したときの情報を
//         if (entry.isIntersecting) {
//             console.log(entry.target);
//         }
//     });
//     // console.log('ふわっ');
// };
// // 監視設定
// const fadeObserver = new IntersectionObserver(animateFade);

// //監視対象
// const fadeElements = document.querySelectorAll('.fadein');

// //実行
// // fadeObserver.observe(fadeElements);
// //fadeElementsは配列のため、対象が複数。それぞれの対象に監視という動作を実行したい
// //↓
// //配列名.forEach((各配列の要素) => { 実行する内容 });
// fadeElements.forEach((fadeElement) => {
//     fadeObserver.observe(fadeElement)
// });


// class IntersectionObserver {
//     constructor(parameters) {

//     }
// }

// class Car {
//     constructor(name, color) {
//         this.name = name;
//         this.color = color;
//     };
//     forward = (meter) => {
//         console.log(`${this.color}の${this.name}が${meter}m前進します`);
//     }
// }

// const carA = new Car('Toyota', 'panda');
// const carB = new Car('Ferrari', 'red');


// console.log(`${carA.name}の${carA.color}`);
// carA.forward(100)
// console.log(`${carB.name}の${carB.color}`);
// carB.forward(100);

// const animateFade = (entries) => {
//     entries.forEach((entry) => {
//         console.log(entry)
//     });
// };


// class IntersectionObserverTest {
//     entries = [1, 2, 3, 4, 5, 6, 7];
//     constructor(aniFade) {
//         this.func = aniFade;
//     };
//     observe = () => {
//         this.func(this.entries);
//     };
// }

// const fadeObserTest = new IntersectionObserverTest(animateFade);

// fadeObserTest.observe();

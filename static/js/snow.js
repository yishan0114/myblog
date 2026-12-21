/* 飄雪效果：只在 12 月出現，系統開啟「減少動態效果」時不會下雪 */
(function () {
    if (new Date().getMonth() !== 11) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // 12 月限定的藍色背景和底部積雪（樣式在 custom.scss 的 .snow-season）
    document.documentElement.classList.add('snow-season');
    var pile = document.createElement('div');
    pile.className = 'snow-pile';
    pile.setAttribute('aria-hidden', 'true');
    pile.innerHTML = '<svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0,70 C120,40 220,85 360,62 C500,38 600,80 760,58 C900,40 1010,78 1150,55 C1270,36 1360,66 1440,50 L1440,120 L0,120 Z"/></svg>';
    document.body.appendChild(pile);

    // 頭像戴上聖誕帽
    var avatar = document.querySelector('.site-avatar');
    if (avatar) {
        var hat = document.createElement('span');
        hat.className = 'santa-hat';
        hat.setAttribute('aria-hidden', 'true');
        hat.innerHTML = '<svg viewBox="0 0 120 100">' +
            '<path d="M14,78 C22,40 50,10 86,14 C98,16 106,30 104,46 C100,40 92,36 86,40 C80,52 84,66 96,76 Z" fill="#d6404a"/>' +
            '<rect x="4" y="70" width="100" height="20" rx="10" fill="#fff" stroke="#e6e1ef" stroke-width="2"/>' +
            '<circle cx="104" cy="50" r="10" fill="#fff" stroke="#e6e1ef" stroke-width="2"/>' +
            '</svg>';
        avatar.appendChild(hat);
    }

    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w, h, flakes = [];

    function isDark() {
        return document.documentElement.dataset.scheme === 'dark';
    }

    function makeFlake(randomY) {
        return {
            x: Math.random() * w,
            y: randomY ? Math.random() * h : -10,
            r: 1.8 + Math.random() * 2.7,          // 雪花大小
            speed: 0.3 + Math.random() * 0.6,    // 落下速度
            sway: Math.random() * Math.PI * 2,   // 左右飄的起點
            swaySpeed: 0.005 + Math.random() * 0.01,
            alpha: 0.4 + Math.random() * 0.5
        };
    }

    function resize() {
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var count = w < 768 ? 40 : 80;           // 手機上少一點
        while (flakes.length < count) flakes.push(makeFlake(true));
        flakes.length = count;
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        var dark = isDark();
        // 白色雪花；淺色模式加一點淡紫色陰影，才不會在淺底色上看不見
        ctx.shadowColor = dark ? 'transparent' : 'rgba(90, 130, 180, 0.35)';
        ctx.shadowBlur = dark ? 0 : 3;
        for (var i = 0; i < flakes.length; i++) {
            var f = flakes[i];
            f.y += f.speed;
            f.sway += f.swaySpeed;
            f.x += Math.sin(f.sway) * 0.4;
            if (f.y > h + 10) flakes[i] = makeFlake(false);
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255,' + Math.min(1, f.alpha + 0.3) + ')';
            ctx.fill();
        }
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(draw);
})();

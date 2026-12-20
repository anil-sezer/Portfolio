(function () {
    const PARALLAX_SPEED = 0.5;
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let rafId = null;
    let heroHeight = 0;
    let lastTransform = null;

    function getElements() {
        const hero = document.getElementById('hero');
        return {
            hero,
            bg: hero ? hero.querySelector('.hero-bg') : null
        };
    }

    function measure() {
        const { hero } = getElements();
        heroHeight = hero ? hero.offsetHeight : 0;
    }

    function setTransform(bg, value) {
        if (value === lastTransform) {
            return;
        }
        lastTransform = value;
        bg.style.transform = value;
    }

    function update() {
        rafId = null;
        const { bg } = getElements();
        if (!bg) {
            return;
        }

        if (reducedMotionQuery.matches || heroHeight <= 0) {
            setTransform(bg, '');
            return;
        }

        const scrollY = Math.max(0, Math.min(window.scrollY, heroHeight));
        const offset = scrollY * PARALLAX_SPEED;
        setTransform(bg, `translate3d(0, ${offset.toFixed(2)}px, 0)`);
    }

    function scheduleUpdate() {
        if (rafId === null) {
            rafId = window.requestAnimationFrame(update);
        }
    }

    function handleResize() {
        measure();
        scheduleUpdate();
    }

    function init() {
        const { hero, bg } = getElements();
        if (!hero || !bg) {
            return;
        }

        measure();
        update();

        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', handleResize, { passive: true });
        window.addEventListener('load', handleResize);
        reducedMotionQuery.addEventListener('change', scheduleUpdate);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

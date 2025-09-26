(() => {
    'use strict';

    const $ = (sel, el = document) => el.querySelector(sel);
    const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

    const mainSwiperEl = $('.mainSwiper');
    if (mainSwiperEl) {
        window.mainSwiper = new Swiper(mainSwiperEl, {
            effect: 'fade',
            fadeEffect: { crossFade: true },
            autoplay: { delay: 2500, disableOnInteraction: false },
            pagination: { el: '.mainSwiper .swiper-pagination', clickable: true },
            navigation: {
                nextEl: '.mainSwiper .swiper-button-next',
                prevEl: '.mainSwiper .swiper-button-prev',
            },
        });
    }

    const header = $('header');
    const subBg = $('.subBg');
    if (header && subBg) {
        const updateState = (t) => {
            const inside = header.contains(t) || subBg.contains(t);
            document.body.classList.toggle('menu-open', !!inside);
        };
        document.addEventListener('mousemove', (e) => updateState(e.target), { passive: true });
        document.addEventListener('mouseleave', () => document.body.classList.remove('menu-open'));
    }

    const depthLinks = $$('.webNav .depth2 a');
    if (depthLinks.length) {
        const resetAll = () => depthLinks.forEach(a => (a.style.color = ''));
        const activate = (el) => { resetAll(); el.style.color = '#ff8800'; };
        depthLinks.forEach(a => {
            a.addEventListener('mouseenter', () => activate(a));
            a.addEventListener('mouseleave', () => (a.style.color = ''));
            a.addEventListener('focus', () => activate(a));
            a.addEventListener('blur', () => (a.style.color = ''));
        });
    }

    const headerBtn = $('.headerBtn');
    const mobileNav = $('.mobileNav');
    const mobileDim = $('.mobileDim');
    const webNav = $('.webNav');

    if (headerBtn && mobileNav && mobileDim && webNav) {
        if (!mobileNav.children.length) {
            const ul = webNav.cloneNode(true);
            const top = document.createElement('div');
            top.className = 'mobileTop';
            top.innerHTML = '<span class="mLogo" aria-label="Logo"></span><span class="mClose" role="button" aria-label="Close"></span>';
            mobileNav.append(top, ul);

            const listItems = $$(':scope > ul > li', mobileNav);
            const closeOthers = (exceptLi) => listItems.forEach(li => { if (li !== exceptLi) li.classList.remove('is-open'); });
            listItems.forEach(li => {
                const a = $(':scope > a', li);
                const sub = $(':scope > .depth2', li);
                if (!a) return;
                a.addEventListener('click', (e) => {
                    if (sub) {
                        e.preventDefault();
                        const willOpen = !li.classList.contains('is-open');
                        closeOthers(li);
                        li.classList.toggle('is-open', willOpen);
                    }
                });
            });
        }

        const closeMobile = () => document.body.classList.remove('mobile-open');

        headerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.body.classList.toggle('mobile-open');
        });
        mobileDim.addEventListener('click', closeMobile);
        mobileNav.addEventListener('click', (e) => { if (e.target.closest('.mClose')) closeMobile(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMobile(); });
    }

    const gapVar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gap')) || 60;
    const space = Math.round(gapVar);
    const assetContainer = $('.sec3 .asset-swiper');
    if (assetContainer) {
        const assetSwiper = new Swiper(assetContainer, {
            slidesPerView: 3,
            slidesPerGroup: 1,
            spaceBetween: space,
            loop: true,
            speed: 300,
            autoplay: { delay: 3500, disableOnInteraction: false },
            navigation: {
                nextEl: '.sec3 .asset-button-next',
                prevEl: '.sec3 .asset-button-prev',
            },
        });
        assetContainer.addEventListener('mouseenter', () => assetSwiper.autoplay.stop());
        assetContainer.addEventListener('mouseleave', () => assetSwiper.autoplay.start());
        window.assetSwiper = assetSwiper;
    }

    const arrowImgs = Array.from(document.querySelectorAll('img[src*="arrow1"]'));
    arrowImgs.forEach(img => {
        if (img.dataset.swapBound === '1') return;

        const baseSrc = img.getAttribute('src') || '';
        const hoverSrc = baseSrc.replace('arrow1', 'arrow2');
        const isSec3 = /sec3_arrow1/i.test(baseSrc);

        img.dataset.baseSrc = baseSrc;
        img.dataset.hoverSrc = hoverSrc;
        new Image().src = hoverSrc;

        if (isSec3) {
            img.classList.add('arrow-soft');
        } else {
            img.classList.add('arrow-swap');
        }

        const trigger = img.closest('a, .img, .card') || img;

        const crossSwap = (nextSrc) => {
            const onEnd = (e) => {
                if (e.propertyName !== 'opacity') return;
                img.removeEventListener('transitionend', onEnd);
                img.src = nextSrc;
                requestAnimationFrame(() => img.classList.remove('fade-out'));
            };
            img.addEventListener('transitionend', onEnd);
            img.classList.add('fade-out');
        };

        const onEnter = () => {
            if (!isSec3) img.classList.add('slide-hover');
            crossSwap(hoverSrc);
        };
        const onLeave = () => {
            if (!isSec3) img.classList.remove('slide-hover');
            crossSwap(baseSrc);
        };

        trigger.addEventListener('mouseenter', onEnter);
        trigger.addEventListener('mouseleave', onLeave);
        trigger.addEventListener('focusin', onEnter);
        trigger.addEventListener('focusout', onLeave);

        img.dataset.swapBound = '1';
    });

})();

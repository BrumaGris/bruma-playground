(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`<!doctype html>\r
<html lang="en">\r
  <head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1">\r
    <title>Bruma Gallery — How Machines Learned to Make Art</title>\r
    <meta name="description" content="An interactive digital exhibition exploring the evolution of AI-generated images from 2014 to 2026.">\r
    <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-light.png">\r
    <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-light.png" media="(prefers-color-scheme: light)">\r
    <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-dark.png" media="(prefers-color-scheme: dark)">\r
    <link rel="apple-touch-icon" sizes="256x256" href="/images/webclip.png">\r
    <meta property="og:type" content="website">\r
    <meta property="og:site_name" content="Bruma Gallery">\r
    <meta property="og:title" content="How Machines Learned to Make Art">\r
    <meta property="og:description" content="An interactive digital exhibition exploring the evolution of AI-generated images from 2014 to 2026.">\r
    <meta property="og:url" content="https://brumagris.github.io/bruma-gallery/">\r
    <meta property="og:image" content="https://brumagris.github.io/bruma-gallery/images/open-graph.png">\r
    <meta property="og:image:width" content="1200">\r
    <meta property="og:image:height" content="630">\r
    <meta name="twitter:card" content="summary_large_image">\r
    <meta name="twitter:title" content="How Machines Learned to Make Art">\r
    <meta name="twitter:description" content="An interactive digital exhibition exploring the evolution of AI-generated images from 2014 to 2026.">\r
    <meta name="twitter:image" content="https://brumagris.github.io/bruma-gallery/images/open-graph.png">\r
    <script>\r
      (() => {\r
        const root = document.documentElement;\r
        const previousRestoration = history.scrollRestoration;\r
        root.dataset.openingScrollLock = 'pending';\r
        root.dataset.openingScrollRestoration = previousRestoration;\r
        history.scrollRestoration = 'manual';\r
\r
        const keepOpeningAtTop = () => {\r
          if (root.dataset.openingScrollLock === 'pending' && (window.scrollX || window.scrollY)) {\r
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });\r
          }\r
        };\r
        keepOpeningAtTop();\r
        window.addEventListener('scroll', keepOpeningAtTop, { passive: true });\r
        window.addEventListener('load', () => {\r
          window.removeEventListener('scroll', keepOpeningAtTop);\r
          if (root.dataset.openingScrollLock === 'pending') {\r
            delete root.dataset.openingScrollLock;\r
            delete root.dataset.openingScrollRestoration;\r
            history.scrollRestoration = previousRestoration;\r
          }\r
        }, { once: true });\r
      })();\r
    <\/script>\r
    <link rel="stylesheet" href="/src/styles/base.css">\r
    <link rel="stylesheet" href="/src/styles/hero.css">\r
    <link rel="stylesheet" href="/src/styles/exhibition-title.css">\r
    <link rel="stylesheet" href="/src/styles/era-slide.css">\r
    <noscript>\r
      <style>\r
        .hero[data-hero-intro="loading"] :is(.hero__logo, .hero__menu) { opacity: 1; }\r
        .hero:not([data-scroll-visible]) .hero__scroll { visibility: visible; }\r
        .hero__progress { opacity: 0; }\r
      </style>\r
    </noscript>\r
  </head>\r
  <body>\r
    <main>\r
      <section class="hero" id="top" aria-labelledby="exhibition-title" data-hero-intro="loading">\r
        <h1 class="visually-hidden" id="exhibition-title">How Machines Learned to Make Art</h1>\r
        <div class="hero__media">\r
          <video class="hero__eye" src="/videos/Eye_big.mp4" preload="auto" autoplay muted loop playsinline aria-hidden="true"></video>\r
          <img class="hero__eye-poster" src="/images/eye-poster.png" width="1080" height="1080" alt="">\r
        </div>\r
\r
        <div class="hero__content">\r
          <header class="hero__header">\r
            <a class="hero__home" href="#top" aria-label="Bruma — back to top">\r
              <picture>\r
                <source media="(max-width: 599px)" srcset="/images/logo-mobile.svg" width="79" height="30">\r
                <source media="(max-width: 1023px)" srcset="/images/logo-tablet.svg" width="105" height="40">\r
                <img class="hero__logo" src="/images/logo-desktop.svg" width="132" height="50" alt="Bruma">\r
              </picture>\r
            </a>\r
            <button class="hero__menu type-link" type="button" aria-label="MENU" aria-haspopup="dialog" aria-controls="menu-popup" aria-expanded="false" disabled><span class="hero__menu-measure" aria-hidden="true">close</span><span class="scramble" data-scramble="menu" aria-hidden="true"><span>menu</span><span class="scramble__overlay"></span></span></button>\r
          </header>\r
\r
          <div class="hero__progress type-text-2" aria-hidden="true">\r
            <span>0%</span>\r
            <span>0%</span>\r
          </div>\r
\r
          <p class="hero__scroll type-text-2" aria-hidden="true"><span class="scramble" data-scramble="scroll"><span>Scroll</span><span class="scramble__overlay"></span></span> ↴</p>\r
        </div>\r
      </section>\r
\r
      <section class="exhibition-title" aria-labelledby="scene-02-title">\r
        <h2 class="exhibition-title__heading type-h1" id="scene-02-title">\r
          <span class="exhibition-title__line">How</span>\r
          <span class="exhibition-title__line">Machines</span>\r
          <span class="exhibition-title__line">Learned</span>\r
          <span class="exhibition-title__ending">\r
            <span class="exhibition-title__line">To<span class="exhibition-title__space" aria-hidden="true"> </span> make<span class="exhibition-title__space" aria-hidden="true">  </span></span>\r
            <span class="exhibition-title__line">Art</span>\r
          </span>\r
        </h2>\r
\r
        <video class="exhibition-title__cube" preload="none" autoplay muted loop playsinline aria-hidden="true">\r
          <template>\r
            <source src="/videos/cube-webm.webm" type='video/webm; codecs="vp9"'>\r
            <source src="/videos/cube-hevc.mp4" type='video/mp4; codecs="hvc1"'>\r
          </template>\r
        </video>\r
      </section>\r
      <section class="era-slide" id="era-01" aria-labelledby="era-01-title">\r
        <div class="era-slide__information">\r
          <header class="era-slide__era">\r
            <p class="type-text-1">Era 01</p>\r
            <h2 class="era-slide__title type-h2" id="era-01-title">Dream</h2>\r
            <p class="type-text-1">Images emerge without an artist.</p>\r
            <p class="type-text-1">2014 — 2019</p>\r
          </header>\r
\r
          <div class="era-slide__exhibit">\r
            <div class="era-slide__exhibit-copy" data-exhibit-visible>\r
              <h3 class="type-h3">GAN on MNIST</h3>\r
              <p class="type-text-1">From noise to digits. A generator turns random noise into handwritten digits. The results are rough and tiny, but already recognizable.</p>\r
            </div>\r
            <div class="era-slide__exhibit-copy">\r
              <h3 class="type-h3">DeepDream</h3>\r
              <p class="type-text-1">From image to hallucination. A neural network amplifies patterns it detects in a picture, filling it with endless eyes, animals, and strange shapes.</p>\r
            </div>\r
            <div class="era-slide__exhibit-copy">\r
              <h3 class="type-h3">pix2pix</h3>\r
              <p class="type-text-1">From sketch to image. Give it a sketch, outline, or map, and you get a corresponding image. The results can look surprisingly real, though often imperfect.</p>\r
            </div>\r
          </div>\r
\r
          <p class="era-slide__counter type-text-1">\r
            <span class="visually-hidden" data-exhibit-announcement>Slide 1 of 3</span>\r
            <span aria-hidden="true"><span data-exhibit-number>1</span><span class="era-slide__total"> — 3</span></span>\r
          </p>\r
        </div>\r
\r
        <div class="era-slide__media">\r
          <video width="1000" height="1000" preload="none" autoplay muted loop playsinline aria-label="GAN on MNIST">\r
            <template><source src="/videos/Era_01_Slide_01.mp4" type="video/mp4"></template>\r
          </video>\r
          <video width="1000" height="1000" preload="none" muted loop playsinline aria-label="DeepDream" hidden>\r
            <template><source src="/videos/Era_01_Slide_02.mp4" type="video/mp4"></template>\r
          </video>\r
          <video width="1000" height="1000" preload="none" muted loop playsinline aria-label="pix2pix" hidden>\r
            <template><source src="/videos/Era_01_Slide_03.mp4" type="video/mp4"></template>\r
          </video>\r
        </div>\r
      </section>\r
      <section class="era-slide era-slide--media-first" id="era-02" aria-labelledby="era-02-title">\r
        <div class="era-slide__information">\r
          <header class="era-slide__era">\r
            <p class="type-text-1">Era 02</p>\r
            <h2 class="era-slide__title type-h2" id="era-02-title">Prompt</h2>\r
            <p class="type-text-1">People learn to create images with words</p>\r
            <p class="type-text-1">2020 — 2022</p>\r
          </header>\r
\r
          <div class="era-slide__exhibit">\r
            <div class="era-slide__exhibit-copy" data-exhibit-visible>\r
              <h3 class="type-h3">Clip</h3>\r
              <p class="type-text-1">From image to meaning. CLIP doesn’t create images. It learns to connect words with what it sees, linking a picture to its description.</p>\r
            </div>\r
            <div class="era-slide__exhibit-copy">\r
              <h3 class="type-h3">VQGAN + Clip</h3>\r
              <p class="type-text-1">From words to visual control. Change the prompt, generate again, and gradually guide the image towards your original idea.</p>\r
            </div>\r
            <div class="era-slide__exhibit-copy">\r
              <h3 class="type-h3">Text-to-Image</h3>\r
              <p class="type-text-1">From prompt to image. Describe a scene, an object, or an idea, and the model turns your words into a visual composition.</p>\r
            </div>\r
          </div>\r
\r
          <p class="era-slide__counter type-text-1">\r
            <span class="visually-hidden" data-exhibit-announcement>Slide 1 of 3</span>\r
            <span aria-hidden="true"><span data-exhibit-number>1</span><span class="era-slide__total"> — 3</span></span>\r
          </p>\r
        </div>\r
\r
        <div class="era-slide__media">\r
          <video width="1000" height="1000" preload="none" autoplay muted loop playsinline aria-label="Clip">\r
            <template><source src="/videos/Era_02_Slide_01.mp4" type="video/mp4"></template>\r
          </video>\r
          <video width="1000" height="1000" preload="none" muted loop playsinline aria-label="VQGAN + Clip" hidden>\r
            <template><source src="/videos/Era_02_Slide_02.mp4" type="video/mp4"></template>\r
          </video>\r
          <video width="1000" height="1000" preload="none" muted loop playsinline aria-label="Text-to-Image" hidden>\r
            <template><source src="/videos/Era_02_Slide_03.mp4" type="video/mp4"></template>\r
          </video>\r
        </div>\r
      </section>\r
      <div id="gallery-extension" hidden></div>
      <div id="gallery-rift" aria-hidden="true" hidden>
        <video muted loop playsinline preload="none"></video>
        <canvas hidden></canvas>
      </div>
    </main>\r
    <dialog class="menu-popup" id="menu-popup" aria-label="Exhibition menu">
      <div class="menu-popup__overlay" aria-hidden="true"></div>\r
      <div class="menu-popup__identity"></div>\r
      <div class="menu-popup__panel">\r
        <div class="menu-popup__layout">
          <div class="menu-popup__content">
            <nav class="menu-popup__navigation" aria-label="Exhibition eras">
              <ul class="menu-popup__eras">
                <li class="menu-popup__era">
                  <button class="menu-popup__era-button" type="button" aria-disabled="true">
                    <span class="type-text-2"><span class="scramble"><span>Era 01</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                    <span class="type-h4"><span class="scramble"><span>Dream</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                    <span class="type-text-2"><span class="scramble"><span>2014 — 2019</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                  </button>
                </li>
                <li class="menu-popup__era">
                  <button class="menu-popup__era-button" type="button" aria-disabled="true">
                    <span class="type-text-2"><span class="scramble"><span>Era 02</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                    <span class="type-h4"><span class="scramble"><span>Prompt</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                    <span class="type-text-2"><span class="scramble"><span>2020 — 2022</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                  </button>
                </li>
                <li class="menu-popup__era">
                  <button class="menu-popup__era-button" type="button" data-extension-position="1">
                    <span class="type-text-2"><span class="scramble"><span>Era 03</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                    <span class="type-h4"><span class="scramble"><span>Control</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                    <span class="type-text-2"><span class="scramble"><span>2022 — 2023</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                  </button>
                </li>
                <li class="menu-popup__era">
                  <button class="menu-popup__era-button" type="button" data-extension-position="6">
                    <span class="type-text-2"><span class="scramble"><span>Era 04</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                    <span class="type-h4"><span class="scramble"><span>Precision</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                    <span class="type-text-2"><span class="scramble"><span>2024 — 2025</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                  </button>
                </li>
                <li class="menu-popup__era">\r
                  <button class="menu-popup__era-button" type="button" aria-disabled="true">
                    <span class="type-text-2"><span class="scramble"><span>Era 05</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                    <span class="type-h4"><span class="scramble"><span>Product</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                    <span class="type-text-2"><span class="scramble"><span>2026 — PRESENT</span><span class="scramble__overlay" aria-hidden="true"></span></span></span>
                  </button>
                </li>
              </ul>
            </nav>

            <video class="menu-popup__video" preload="none" autoplay muted loop playsinline aria-hidden="true">
              <template><source src="/videos/Cube_menu.mp4" type="video/mp4"></template>
            </video>

            <footer class="menu-popup__about">
              <p class="menu-popup__description type-text-1">Bruma’s Digital Art Gallery presents a digital exhibition exploring the development of AI-generated images from 2014 to 2026.</p>\r
              <h2 class="menu-popup__title type-title"><span>About    the    Exhibition</span></h2>\r
              <ul class="menu-popup__social">
                <li><a class="type-link" href="https://www.instagram.com/brumagris.exe/" target="_blank" rel="noopener noreferrer"><span class="scramble"><span>Instagram</span><span class="scramble__overlay" aria-hidden="true"></span></span></a></li>
                <li><a class="type-link" href="https://t.me/bruma_gris" target="_blank" rel="noopener noreferrer"><span class="scramble"><span>Telegram</span><span class="scramble__overlay" aria-hidden="true"></span></span></a></li>
                <li><a class="type-link" href="https://www.behance.net/brumaastronaut" target="_blank" rel="noopener noreferrer"><span class="scramble"><span>Behance</span><span class="scramble__overlay" aria-hidden="true"></span></span></a></li>
              </ul>
            </footer>
          </div>
        </div>
      </div>\r
    </dialog>
    <script type="module" src="/src/main.js"><\/script>\r
  </body>\r
</html>\r
`,t=155,n=30,r=24,i=.5,a=new Set([`ArrowDown`,`PageDown`,`End`]),o=new Set([`ArrowUp`,`PageUp`,`Home`]);function s(e,s){let c=-1/0,l=0,u=0,d=!1,f=0,p,m=()=>document.documentElement.hasAttribute(`data-menu-open`);window.addEventListener(`wheel`,r=>{if(m()){c=-1/0;return}if(r.defaultPrevented||r.ctrlKey||r.metaKey||Math.abs(r.deltaX)>=Math.abs(r.deltaY))return;let i=performance.now(),a=Math.sign(r.deltaY),o=i-c<t;o||(d=!1,f=0),o&&a===l||(u=0),c=i,l=a,(d||s(a))&&(r.preventDefault(),u+=Math.abs(r.deltaY)*(r.deltaMode===1?16:r.deltaMode===2?innerHeight:1),u>=n&&(u=0,a!==f&&e(a)&&(f=a,d=!0)))},{passive:!1}),window.addEventListener(`touchstart`,e=>{if(m()||e.touches.length!==1){p=void 0;return}let{identifier:t,clientX:n,clientY:r}=e.touches[0];p={identifier:t,x:n,y:r,handledDirection:0,reserved:!1}},{passive:!0}),window.addEventListener(`touchmove`,t=>{if(m()||!p||t.defaultPrevented||t.touches.length!==1)return;if(!t.cancelable){p=void 0;return}let{identifier:n,clientX:a,clientY:o}=t.touches[0];if(n!==p.identifier)return;let c=p.y-o,l=p.x-a,u=Math.sign(c),d=u!==0&&Math.abs(c)>=Math.abs(l)*i;if(!p.reserved){if(!(d?s(u):s(1)||s(-1))){p=void 0;return}p.reserved=!0}t.preventDefault(),p.handledDirection&&c*p.handledDirection>=0?(p.x=a,p.y=o):d&&Math.abs(c)>=r&&e(u)&&(p.handledDirection=u,p.x=a,p.y=o)},{passive:!1});function h(){p=void 0}window.addEventListener(`touchend`,h,{passive:!0}),window.addEventListener(`touchcancel`,h,{passive:!0}),window.addEventListener(`keydown`,t=>{if(m()||t.defaultPrevented||t.altKey||t.ctrlKey||t.metaKey||t.target.closest?.(`input, textarea, select, [contenteditable], [role="textbox"]`)||t.key===` `&&t.target.closest?.(`button, summary, [role="button"]`))return;let n=a.has(t.key)?1:o.has(t.key)?-1:t.key===` `?t.shiftKey?-1:1:0;n&&s(n)&&(t.preventDefault(),t.repeat||e(n))})}function c(e,t){return t===`sine`?(1-Math.cos(Math.PI*e))/2:t===`cubic`?e<.5?4*e**3:1-(-2*e+2)**3/2:e}function l(e){let{opening:t,closing:n,holdDuration:r}=e;return{opening:{duration:t.duration,easing:t.easing},closing:{duration:n.duration,easing:n.easing},hold:r,closeAt:t.duration+r,duration:t.duration+r+n.duration}}function u(e,t){return t<=e.opening.duration?{phase:`opening`,progress:t/e.opening.duration}:t<e.closeAt?{phase:`opening`,progress:1}:{phase:`closing`,progress:(t-e.closeAt)/e.closing.duration}}function d(e,t,n){if(e<=.5)return c(e,t);let r=t===`cubic`?3:t===`sine`?Math.PI/2:1,i=2*e-1,a=i*i,o=a*i;return .5+.5*(3*a-2*o+r*(o-2*a+i)+n*(o-a))}function f(e,t,n,r,i){let a=e===`opening`,o=n[e],s=a?r:i,c=.75*Math.min(r/n.opening.duration,i/n.closing.duration),l=s>0?c*o.duration/s:0;return a?d(t,o.easing,l):1-d(1-t,o.easing,l)}function p(e,t){let n=Math.imul(e+1,0x9e3779b1)^t;return n=Math.imul(n^n>>>16,0x7feb352d),n=Math.imul(n^n>>>15,0x846ca68b),((n^n>>>16)>>>0)/4294967296}var m=e=>Math.min(1,Math.max(0,e)),h=e=>e*e*(3-2*e),ee=(e,t,n)=>e+(t-e)*n;function te(e,t,n,r){let i=e/2.4,a=n*2,o=Math.floor(i),s=Math.floor(a),c=h(i-o),l=h(a-s),u=e=>{let n=r^Math.imul(e+1,0x85ebca6b)^Math.imul(t+1,0x6a09e667);return ee(p(o,n),p(o+1,n),c)};return 2*ee(u(s),u(s+1),l)-1}function ne(e){return 3.2*e.fragmentation/100}function re(e,{depth:t,randomness:n,seed:r}){return(p(e,r)-.5)*(n/100)*t}function ie(e,t,n,r,i){let a=r===`opening`,o=Math.ceil(t/n),s=ne(i),c=i.depth*i.randomness/200+s,l=a?-1/0:1/0;for(let t=0;t<Math.ceil(e/n);t+=1){let e=re(t,i);l=a?Math.max(l,e):Math.min(l,e)}return a?{from:(o+c)*n,to:(-i.depth-s-l)*n-.001}:{from:(o+i.depth+s-l)*n+.001,to:-c*n}}function ae(e,t){let n=e.getContext(`2d`),r=document.createElement(`canvas`),i=r.getContext(`2d`);function a(a,o,s,{linear:c=o,continuous:l}={}){let{pixelSize:u,depth:d,randomness:p,seed:ae,counterMotion:oe}=s,g=a===`opening`?o===1:o===0,se=a===`opening`?o===0:o===1;if(t.toggleAttribute(`data-fullscreen`,g&&!l),e.hidden=se||g&&!l,e.hidden||t.readyState<HTMLMediaElement.HAVE_CURRENT_DATA)return;let _=Math.min(devicePixelRatio,2),v=Math.round(e.clientWidth*_),y=Math.round(e.clientHeight*_);if(!v||!y)return;(e.width!==v||e.height!==y)&&(e.width=v,e.height=y);let b=Math.max(1,Math.round(u*_)),x=Math.ceil(v/b),S=Math.ceil(y/b);(r.width!==x||r.height!==S)&&(r.width=x,r.height=S);let C=Math.max(v/t.videoWidth,y/t.videoHeight),w=v/C,T=y/C,ce=(t.videoHeight-T)/2,E=a===`opening`,D=e=>Math.max(1,Math.round(e.pixelSize*_)),le=l?f(a,c,l.timing,l.opening.counterMotion,l.closing.counterMotion):o,ue=(E?le-1:le)*oe/100,O=(t.videoWidth-w)/2,k=ce*(1-ue);if(g){n.clearRect(0,0,v,y),n.imageSmoothingEnabled=!0,n.drawImage(t,O,k,w,T,0,0,v,y);return}let A=Math.floor(v/b),j=Math.floor(y/b),M=A*b/C,N=j*b/C;i.clearRect(0,0,x,S);function P(e,n,r,a,o,s,c,l){c&&l&&i.drawImage(t,e,n,r,a,o,s,c,l)}P(O,k,M,N,0,0,A,j),P(O+M,k,w-M,N,A,0,x-A,j),P(O,k+N,M,T-N,0,j,A,S-j),P(O+M,k+N,w-M,T-N,A,j,x-A,S-j),n.clearRect(0,0,v,y),n.beginPath();let F=p/100,I=ne(s),de=(d*(1+F/2)+2+I)*b,fe=y+de-(y+2*de)*o;if(l){let e=ie(v,y,D(l.opening),`opening`,l.opening),t=ie(v,y,D(l.closing),`closing`,l.closing),n=E?e:t;fe=ee(n.from,n.to,f(a,c,l.timing,e.from-e.to,t.from-t.to))}let L=E?1:-1,R=new Path2D,z=[];for(let e=0;e<x;e+=1){let t=e*b,r=fe+re(e,s)*b,i=(E?r:-r)/b,a=Math.floor(i-I),o=Math.floor(i+I),u=o+d+1,f=Math.min(y,Math.max(0,L*(u-+!!l)*b));n.rect(t,E?f:0,b,E?y-f:f);for(let n=a;n<u;n+=1){let r=E?n:-n-1;if(r<0||r>=S)continue;let a=n+.5-i,s;s=l&&n===u-1?i+I-o:I?a>=I+.225?1:h(m(.5+(a+I*te(e,r,c,ae))/.45)):m(n+1-i),s===1?R.rect(t,r*b,b,b):s>0&&z.push({column:e,row:r,alpha:s})}}n.save(),n.clip(),n.imageSmoothingEnabled=!0,n.drawImage(t,O,k,w,T,0,0,v,y),n.restore(),n.imageSmoothingEnabled=!1,n.save(),n.clip(R),n.drawImage(r,0,0,x*b,S*b),n.restore();for(let{column:e,row:t,alpha:i}of z){n.globalAlpha=i;let a=e*b,o=t*b;n.drawImage(r,e,t,1,1,a,o,Math.min(b,v-a),Math.min(b,y-o))}n.globalAlpha=1}return a}var oe={pixelSize:80,fragmentation:90,duration:1120,depth:3,randomness:75,easing:`sine`,counterMotion:50,playbackRate:1.25},g=[42,83].map((e,t)=>({file:`Interlude_0`+(t+1)+`.mp4`,opening:{...oe,seed:e},closing:{...oe,seed:e},pixelScale:1})),se=g[0].opening,_=1380,v=e=>document.getElementById(e),y=new DOMParser().parseFromString(e,`text/html`),b=y.querySelector(`#era-02`);b.lang=`en`,b.querySelector(`[data-exhibit-visible]`).removeAttribute(`data-exhibit-visible`),b.querySelector(`.era-slide__exhibit-copy:last-child`).setAttribute(`data-exhibit-visible`,``),b.querySelector(`[data-exhibit-number]`).textContent=`3`,b.querySelector(`[data-exhibit-announcement]`).textContent=`Slide 3 of 3`;var x=b.querySelector(`video:last-child`);x.hidden=!1,x.autoplay=!0,x.muted=!0,x.preload=`auto`,x.src=`/bruma-playground/videos/Era_02_Slide_03.mp4`,v(`gallery`).append(b);var S=y.querySelector(`.hero__header`);S.lang=`en`,v(`header-preview`).append(S);var C={pixelSize:{label:`Размер пикселей`,min:10,max:120,step:1,unit:` пкс`},fragmentation:{label:`Островки и просветы`,min:0,max:100,step:1,unit:`%`},duration:{label:`Длительность фазы`,min:500,max:4e3,step:10,unit:` мс`},depth:{label:`Глубина пиксельной зоны`,min:1,max:8,step:1,unit:`rows`},randomness:{label:`Неравномерность края`,min:0,max:100,step:1,unit:`%`},seed:{label:`Вариант рисунка`,min:0,max:0x7fffffff,step:1,seed:!0},easing:{label:`Кривая движения`,options:{linear:`Линейная`,sine:`Синусоидальная`,cubic:`Кубическая`}},counterMotion:{label:`Встречное движение видео`,min:0,max:100,step:1,unit:`%`},playbackRate:{label:`Скорость видео`,min:.25,max:2,step:.05,unit:`×`}},w=new Set([`pixelSize`,`fragmentation`,`duration`]),T=[`opening`,`closing`],ce=se,E=`bruma-spatial-rift-release-1`,D=(e,t,n)=>Math.min(n,Math.max(t,e)),le=new Intl.NumberFormat(`ru`,{useGrouping:!1,maximumFractionDigits:2}),ue=new Intl.PluralRules(`ru`),O={rows:{one:`ряд`,few:`ряда`,many:`рядов`,other:`ряда`}};function k(e,t){let n=O[t]?` ${O[t][ue.select(e)]}`:t;return`${le.format(e)}${n}`}function A(){let e;try{e=JSON.parse(localStorage.getItem(E))}catch{}let t={linked:e?.linked!==!1,showHeader:e?.showHeader===!0,flow:e?.flow===`automatic`?`automatic`:`manual`,holdDuration:Number.isFinite(e?.holdDuration)?D(e.holdDuration,0,8e3):_};for(let n of T){t[n]={...ce};for(let[r,i]of Object.entries(C)){let a=e?.[n]?.[r];(i.options?Object.hasOwn(i.options,a):Number.isFinite(a))&&(t[n][r]=i.options?a:D(a,i.min,i.max))}}return t.linked&&(t.closing={...t.opening}),t}var j=A(),M=v(`controls`),N=v(`progress`),P=v(`phase`),F=v(`edit-phase`),I=v(`interlude`),de=ae(v(`rift`),I),fe=matchMedia(`(prefers-reduced-motion: reduce)`),L=`opening`,R=0,z=null,B=!1,V=1,pe=j.opening.easing,H=!1,U=!1,me=0,W,G=l(j),K=0,q=()=>j.flow===`automatic`;function J(e){v(`feedback`).textContent=e}function he(){try{localStorage.setItem(E,JSON.stringify(j))}catch{}}function ge(){return R-T.indexOf(L)}function _e(){let e=u(G,K);L!==e.phase&&(L=e.phase,be()),R=T.indexOf(L)+e.progress}function ve(e){(K===0||K===G.duration)&&(G=l(j)),z=null,B=!1,W=void 0,K=G.duration*e,V=e===1?-1:1,_e(),Y(),X()}function Y(){let e=q()?K/G.duration:ge();N.value=100*e,v(`progress-value`).value=k(Math.round(1e3*e)/10,`%`),P.value=L;let t=q()&&G.hold>0&&R===1;v(`state`).value=t?`Остановка на видео`:[`Галерея`,`Перебивка`,`Возврат в галерею`][R]??(L===`opening`?`Раскрытие разрыва`:`Закрытие разрыва`);let n=M.querySelector(`[data-action="open"]`);n.textContent=q()?`Вперёд`:R>=1?`Закрыть разрыв`:`Раскрыть разрыв`,n.disabled=!xe(1)}function X(){me||=requestAnimationFrame(ye)}function ye(e){if(me=0,z!==null){let t=W===void 0?0:e-W;if(q()){let e=z===2?G.duration:0,n=e-K;K=Math.abs(n)<=t?e:K+t*Math.sign(n),K===e&&(z=null),_e()}else{let e=t/j[L].duration;R=Math.abs(z-R)<=e?z:R+e*Math.sign(z-R),R===z&&(z=null)}Y()}W=z===null?void 0:e;let t=q()&&G.hold===0?{timing:G,opening:j.opening,closing:j.closing}:void 0,n=q()?G[L].easing:pe,r=ge();U&&de(L,c(r,n),j[L],{linear:r,continuous:t}),(z!==null||(!Number.isInteger(R)||t&&R===1)&&!I.paused)&&X()}function be(){I.playbackRate=j[L].playbackRate}function Z(e,t){z=null,B=!1,W=void 0,(L!==e||Number.isInteger(R))&&(pe=j[e].easing),L=e,R=T.indexOf(L)+t,V=t===1?-1:1,be(),Y(),X()}function xe(e){return q()?U&&(e>0?K<G.duration:K>0):U&&(e>0?R<2:R>0)}function Q(e){if(!xe(e))return!1;if(q()){let t=e>0?2:0;return z!==t&&((K===0||K===G.duration)&&(G=l(j),K=e>0?0:G.duration),V=e,B=!1,fe.matches?ve(t/2):(z=t,X()),!0)}let t=e>0?Math.floor(R)+1:Math.ceil(R)-1;return z!==t&&(Number.isInteger(R)&&(L=T[Math.min(R,t)],pe=j[L].easing,be()),V=e,B=!1,z=t,fe.matches?Z(L,t-T.indexOf(L)):(Y(),X()),!0)}var Se=e=>e.code===`KeyH`||e.key.toLowerCase()===`h`;for(let e of[`wheel`,`touchstart`,`touchmove`,`touchend`,`touchcancel`,`keydown`])M.addEventListener(e,e=>{e.type===`keydown`&&Se(e)||e.stopPropagation()});s(Q,xe);function Ce(){N.disabled=P.disabled=!U;for(let e of[`reverse`,`pause`,`replay`,`freeze`])M.querySelector(`[data-action="${e}"]`).disabled=!U;Y()}function we(){U||I.readyState<HTMLMediaElement.HAVE_CURRENT_DATA||(U=!0,v(`media-status`).value=`Видео готово`,Ce(),X())}I.addEventListener(`loadeddata`,we),I.addEventListener(`playing`,()=>{we(),X()}),I.addEventListener(`seeked`,X),I.addEventListener(`error`,()=>{U=!1,Me(),de(`opening`,0,j.opening),v(`media-status`).value=`Видео недоступно`,J(`Проверьте, что исходный файл Interlude_01.mp4 находится в папке bruma-assets.`),Ce()}),I.src=`/bruma-playground/videos/`+g[0].file;var Te={};for(let[e,t]of Object.entries(C)){let n=document.createElement(`div`);n.className=`parameter`;let r=document.createElement(`label`),i=document.createElement(t.options?`select`:`input`),a=document.createElement(t.seed?`button`:`output`);if(i.id=`parameter-${e}`,r.htmlFor=i.id,r.textContent=t.label,t.options)for(let[e,n]of Object.entries(t.options))i.add(new Option(n,e));else i.type=t.seed?`number`:`range`,Object.assign(i,{min:t.min,max:t.max,step:t.step});t.seed?(a.type=`button`,a.textContent=`Новый`,a.setAttribute(`aria-label`,`Создать новый вариант рисунка`),a.addEventListener(`click`,()=>De(e,crypto.getRandomValues(new Uint32Array(1))[0]>>>1))):t.options||a.setAttribute(`for`,i.id),i.addEventListener(t.seed?`change`:`input`,()=>{let n=t.options?i.value:i.valueAsNumber;t.options||Number.isFinite(n)?De(e,n):Ee()}),n.append(r,i),t.options||n.append(a),v(w.has(e)?`parameters`:`advanced-parameters`).append(n),Te[e]={input:i,output:a}}function Ee(){for(let[e,t]of Object.entries(C)){let n=j[F.value][e],{input:r,output:i}=Te[e];r.value=n,!t.seed&&!t.options&&(i.value=k(n,t.unit))}v(`linked`).checked=j.linked,v(`header-visible`).checked=j.showHeader,v(`header-preview`).hidden=!j.showHeader,v(`hold-duration`).disabled=!q(),v(`hold-duration`).value=j.holdDuration,v(`hold-value`).value=k(j.holdDuration,` мс`),v(`flow`).value=j.flow,v(`phase-control`).hidden=q(),F.parentElement.hidden=j.linked}function De(e,t){let n=C[e],r=F.value;j[r][e]=n.options?t:D(t,n.min,n.max),j.linked&&(j[r===`opening`?`closing`:`opening`][e]=j[r][e]),q()&&(e===`easing`||e===`duration`)?Oe():e!==`easing`||z===null&&Number.isInteger(R)||J(`Новая кривая движения вступит в силу при следующем запуске перехода с границы фаз.`),$()}function $(){Ee(),be(),he(),X()}function Oe(){(z!==null||K>0&&K<G.duration)&&J(`Новые тайминги вступят в силу при следующем запуске автоматического прохода из галереи.`)}function ke(e){if(e===j.flow)return;let t=ge();if(j.flow=e,q()){G=l(j);let e=L===`opening`?t*G.opening.duration:G.closeAt+t*G.closing.duration;K=0,ve(e/G.duration)}else pe=j[L].easing,Z(L,t)}v(`linked`).addEventListener(`change`,e=>{if(j.linked=e.target.checked,j.linked){let e=F.value;j[e===`opening`?`closing`:`opening`]={...j[e]},q()&&Oe()}$()}),v(`header-visible`).addEventListener(`change`,e=>{j.showHeader=e.target.checked,$()}),F.addEventListener(`change`,Ee),v(`flow`).addEventListener(`change`,e=>{ke(e.target.value),$()}),v(`hold-duration`).addEventListener(`input`,e=>{j.holdDuration=e.target.valueAsNumber,Oe(),$()}),P.addEventListener(`change`,()=>{let e=T.indexOf(P.value);Z(P.value,+(R===e+1))}),N.addEventListener(`input`,()=>{let e=N.valueAsNumber/100;q()?ve(e):Z(L,e)}),window.addEventListener(`resize`,X);function Ae(){M.hidden=!M.hidden,v(`show-controls`).hidden=!M.hidden,M.hidden?document.activeElement?.blur():M.querySelector(`[data-action="hide"]`).focus()}v(`show-controls`).addEventListener(`click`,Ae),window.addEventListener(`keydown`,e=>{!Se(e)||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.closest(`input[type="number"], textarea`)||Ae()});async function je(){let e=JSON.stringify({effect:`Spatial Rift V2`,...j},null,2),t=v(`configuration`);try{await navigator.clipboard.writeText(e),t.hidden=!0,J(`Настройки скопированы.`)}catch{t.value=e,t.hidden=!1,t.select(),J(`Настройки выделены. Используйте команду копирования в браузере.`)}}function Me(){q()?(K=0,ve(0)):Z(`opening`,0)}var Ne={hide:Ae,open:()=>Q(1),reverse:()=>Q(-V),pause:()=>{B?(Q(V),J(`Движение продолжено.`)):z!==null&&(z=null,B=!0,W=void 0,J(`Движение приостановлено.`))},replay:()=>{q()?Me():Z(L,0),Q(1)},"reset-scene":Me,"reset-parameters":()=>{Object.assign(j,{linked:!0,showHeader:!1,holdDuration:_,opening:{...ce},closing:{...ce}}),ke(`manual`),$(),J(`Настройки сброшены. Новая кривая вступит в силу со следующего перехода.`)},freeze:async e=>{if(H)try{await I.play()}catch{J(`Браузер заблокировал воспроизведение видео.`);return}else I.pause();H=!H,e.textContent=H?`Продолжить видео`:`Остановить видео`,X()},copy:je};M.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`);t&&Ne[t.dataset.action](t)}),Ce(),Y(),$();
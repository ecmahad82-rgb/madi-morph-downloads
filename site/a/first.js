/* one address for everyone: the old and the www address lead to madimorph.com */
if(/^(madimorph\.pages\.dev|www\.madimorph\.com)$/.test(location.hostname))location.replace('https://madimorph.com'+location.pathname+location.search+location.hash);
/* runs before the page is drawn: remembers the sound choice, and plays the opening once per visit */
(function(h){try{if(localStorage.getItem('mm-mute')==='1')h.classList.add('mute');if(localStorage.getItem('mm-login'))h.classList.add('user');if(sessionStorage.getItem('mm-seen')||location.hash)h.classList.add('seen')}catch(e){}
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!/^\/([a-z]{2}(-latn)?\/)?$/.test(location.pathname))h.classList.add('seen')})(document.documentElement);

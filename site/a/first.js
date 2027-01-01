/* one address for everyone: the old and the www address lead to madimorph.com */
if(/^(madimorph\.pages\.dev|www\.madimorph\.com)$/.test(location.hostname))location.replace('https://madimorph.com'+location.pathname+location.search+location.hash);
/* runs before the page is drawn: remembers the sound choice and the sign-in */
(function(h){h.classList.add('seen');try{if(localStorage.getItem('mm-mute')==='1')h.classList.add('mute');if(localStorage.getItem('mm-login'))h.classList.add('user')}catch(e){}})(document.documentElement);

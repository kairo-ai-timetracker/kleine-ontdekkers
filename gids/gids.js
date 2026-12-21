// Meting van klikken naar Amazon (Google Ads). De Google-code laadt pas na toestemming.
(function(){const AW_ID="AW-18618940937",AW_KLIK="AW-18618940937/6XuwCKr8ydEdEIn8ma5F",S="ko_cookies";let aan=false;
function k(){try{return localStorage.getItem(S)}catch(e){return null}}function b(w){try{localStorage.setItem(S,w)}catch(e){}}
function start(){if(aan)return;aan=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
gtag("consent","default",{ad_storage:"granted",ad_user_data:"granted",ad_personalization:"denied",analytics_storage:"denied"});
gtag("js",new Date());gtag("config",AW_ID);const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+AW_ID;document.head.appendChild(s)}
const balk=document.getElementById("cookiebalk");if(k()==="ja")start();else if(k()!=="nee")balk.style.display="block";
document.getElementById("cookie-ja").onclick=()=>{b("ja");balk.style.display="none";start()};
document.getElementById("cookie-nee").onclick=()=>{b("nee");balk.style.display="none"};
document.getElementById("cookie-opnieuw").onclick=e=>{e.preventDefault();balk.style.display="block"};
document.querySelectorAll("a.amazon-link").forEach(a=>a.addEventListener("click",()=>{if(aan)gtag("event","conversion",{send_to:AW_KLIK,value:1.0,currency:"EUR",transport_type:"beacon"})}))})();
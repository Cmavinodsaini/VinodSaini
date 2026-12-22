/* V12: optional, public-page analytics only. No form or calculator values. */
(() => {
  const key = 'vs-analytics-choice';
  const id = 'G-YLPTJVN4L6';
  const path = location.pathname;
  if (!/^\/(?:index\.html|about(?:\.html)?|services(?:\.html)?|calculators(?:\.html)?|resources(?:\.html)?|privacy(?:\.html)?|disclaimer(?:\.html)?|(?:income-tax|gst|gst-interest|tds|emi)-calculator(?:\.html)?)?$/.test(path)) return;
  let choice = null; try { choice = localStorage.getItem(key); } catch (_) {}
  function start() {
    if (window.__vsAnalyticsLoaded) return;
    window.__vsAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){window.dataLayer.push(arguments);};
    gtag('js', new Date());
    gtag('config', id, {send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false, page_location:location.origin+location.pathname, page_referrer:''});
    gtag('event','page_view',{page_location:location.origin+location.pathname,page_referrer:'',page_title:document.title});
    const script=document.createElement('script'); script.async=true; script.src='https://www.googletagmanager.com/gtag/js?id='+id; document.head.appendChild(script);
  }
  const panel=document.createElement('div'); panel.setAttribute('role','region'); panel.setAttribute('aria-label','Analytics preferences');
  panel.style.cssText='position:fixed;bottom:12px;left:12px;z-index:9999;max-width:min(360px,calc(100vw - 24px));background:#fff;color:#18352f;border:1px solid #647b74;border-radius:8px;padding:10px;font:14px system-ui;box-shadow:0 2px 12px #0002';
  function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='margin:5px 5px 0 0;padding:6px 10px;cursor:pointer';b.onclick=fn;panel.appendChild(b);}
  function save(v){try{localStorage.setItem(key,v);}catch(_){} choice=v; if(v==='yes'){window['ga-disable-'+id]=false;start();}else{window['ga-disable-'+id]=true; for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(/^_ga(?:_|$)/.test(n)){for(const domain of ['', '; domain='+location.hostname,'; domain=.vinodsaini.com']) document.cookie=n+'=; Max-Age=0; path=/'+domain;}}} render(false);}
  function render(open){panel.replaceChildren();if(open||!choice){const t=document.createElement('div');t.textContent='Optional analytics helps measure website usage. No client documents or calculator inputs are intentionally collected.';panel.appendChild(t);button('Allow analytics',()=>save('yes'));button('Decline',()=>save('no'));const a=document.createElement('a');a.href='/privacy.html';a.textContent='Privacy policy';panel.appendChild(a);}else button('Analytics preferences',()=>render(true));}
  document.body.appendChild(panel);render(false);if(choice==='yes')start();
})();

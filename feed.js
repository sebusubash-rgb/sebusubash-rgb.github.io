// Subash's newest posts on the About page. TikTok and Instagram draw their own official profile boxes, so a new post shows up here by itself.
// Which boxes there are comes from LINKS in pages.js: a TikTok or Instagram profile address there switches its box on, taking it out switches it off.
// Nothing is asked from TikTok or Instagram before the visitor says yes once (they set cookies). If a box stays silent, a plain link takes its place.
const FEED=(box,links)=>{
  const KINDS=[
    {name:'TikTok',from:'https://www.tiktok.com',at:/^https:\/\/www\.tiktok\.com\/@([\w.]+)\/?$/,src:n=>`https://www.tiktok.com/embed/@${n}?lang=en-US`,shown:n=>'@'+n},
    {name:'Instagram',from:'https://www.instagram.com',at:/^https:\/\/www\.instagram\.com\/([\w.]+)\/?$/,src:n=>`https://www.instagram.com/${n}/embed/`,shown:n=>'@'+n}];
  // boxes that stay off although their link is on the page. TikTok: its newest post shows a face, off until Subash says yes. Empty the list to switch it on
  const OFF=['TikTok'];
  const list=KINDS.flatMap(k=>{const href=links.find(u=>k.at.test(u));return href&&!OFF.includes(k.name)?[{...k,href,id:href.match(k.at)[1]}]:[]});
  if(!list.length){box.hidden=true;return}
  const el=(tag,o={},...kids)=>{const e=Object.assign(document.createElement(tag),o);e.append(...kids);return e};
  const KEY='feed-ok',said=()=>{try{return localStorage.getItem(KEY)==='1'}catch{return false}},say=v=>{try{v?localStorage.setItem(KEY,'1'):localStorage.removeItem(KEY)}catch{}};
  const names=list.map(k=>k.name).join(' and '),hold=el('div',{className:'feedhold'});
  const frame=k=>{
    const f=el('iframe',{title:`Newest posts of ${k.shown(k.id)} on ${k.name}`,allow:'fullscreen; encrypted-media; picture-in-picture'}),none=el('p',{className:'feednone',hidden:true,textContent:`${k.name} did not load here. Your browser or network may block it. The link above still works.`});
    // these boxes may run their own code and open links in a new tab, but never move this page
    f.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation');
    // asked for when it is nearly in view. The first word from the box means it works; 15 seconds of silence means it does not
    const show=ok=>{f.hidden=!ok;none.hidden=ok};let t=0,works=false;
    const hear=e=>{if(works||!f.isConnected){removeEventListener('message',hear);return}if(e.source===f.contentWindow&&e.origin===k.from){works=true;clearTimeout(t);show(true)}};addEventListener('message',hear);
    const near=new IntersectionObserver(([v])=>{if(!v.isIntersecting)return;near.disconnect();f.src=k.src(k.id);t=setTimeout(()=>{if(!works)show(false)},15000)},{rootMargin:'400px'});near.observe(f);
    return el('section',{},el('p',{className:'feedhead'},el('b',{textContent:k.name}),el('a',{href:k.href,target:'_blank',rel:'me noopener',textContent:k.shown(k.id)})),f,none)};
  const open=()=>hold.replaceChildren(el('div',{className:'feeds'},...list.map(frame)),el('button',{type:'button',className:'feedoff',textContent:`Stop loading ${names}`,onclick(){say(false);ask();hold.querySelector('button').focus()}}));
  const ask=()=>hold.replaceChildren(el('div',{className:'feedask'},el('p',{textContent:`They come straight from ${names}, and that may set cookies. So they load only if you want them.`}),el('button',{type:'button',className:'go',textContent:'Show my posts',onclick(){say(true);open()}})));
  box.replaceChildren(el('h2',{className:'big',textContent:'My newest posts'}),hold);
  if(!said()){ask();return}
  // somebody who said yes before gets the posts without asking, once they scroll near
  const io=new IntersectionObserver(([v])=>{if(v.isIntersecting){io.disconnect();open()}},{rootMargin:'400px'});hold.style.minHeight='520px';io.observe(hold);
};
{const s=document.querySelector('[data-feed]');if(s){s.hidden=false;FEED(s,[...document.querySelectorAll('.social a')].map(a=>a.href))}}

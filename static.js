// made by build.mjs: short clips play while you can see them, and the share button
{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,io=new IntersectionObserver(l=>{for(const e of l)e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()},{threshold:.2});
for(const v of document.querySelectorAll('[data-play]'))calm?v.controls=true:io.observe(v);
for(const b of document.querySelectorAll('[data-share]')){const url=document.querySelector('link[rel=canonical]').href,title=document.querySelector('h1').textContent,say=b.textContent;b.hidden=false;
b.onclick=async()=>{try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({title,url});else{await navigator.clipboard.writeText(url);b.textContent='Link copied';setTimeout(()=>b.textContent=say,2000)}}catch(e){if(e.name!=='AbortError')prompt('Copy this link',url)}}}}

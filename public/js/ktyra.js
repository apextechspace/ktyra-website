const $ = selector => document.querySelector(selector);
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const toggle = $('.menuBtn');
const menu = $('#menu');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
toggle.addEventListener('click', () => {
  const open = !menu.classList.contains('open');
  setMenu(open);
  if (open) menu.querySelector('a').focus();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit'
});
function refreshTime() { $('#clock').textContent = clock.format(new Date()); }
refreshTime();
setInterval(refreshTime, 15000);

const object = $('.object');
if (object) {
  const stage = $('.stage');
  stage.addEventListener('pointermove', event => {
    if (stage.closest('.still') || !motion.matches || event.pointerType !== 'mouse') return;
    const box = stage.getBoundingClientRect();
    object.style.setProperty('--x', ((event.clientX - box.left) / box.width - .5) * 27 + 'px');
    object.style.setProperty('--y', ((event.clientY - box.top) / box.height - .5) * 26 + 'px');
  });
  stage.addEventListener('pointerleave', () => {
    object.style.removeProperty('--x');
    object.style.removeProperty('--y');
  });

  const finishes = document.querySelectorAll('.finishes button');
  document.querySelector('.finishes').dataset.material = 'Cobalt';
  let selection;
  for (const button of finishes) {
    button.addEventListener('click', async () => {
      selection = button;
      if (button.getAttribute('aria-pressed') === 'true') return;
      const next = new Image();
      next.src = button.dataset.src;
      next.alt = 'KTYRA’s geometric K in ' + button.getAttribute('aria-label');
      try { await next.decode(); } catch { return; }
      if (selection !== button) return;
      finishes.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      object.replaceChildren(next);
      document.querySelector('.finishes').dataset.material = button.title.replace(' blue', '');
      next.style.animation = 'none';
      if (motion.matches) object.animate([
        {transform: 'translateY(-12px) rotate(-5deg) scale(.94)', opacity: .45},
        {transform: 'none', opacity: 1}
      ], {duration: 560, easing: 'cubic-bezier(.22,.75,.2,1)'});
    });
  }
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (motion.matches && entry.boundingClientRect.top > 0) {
        entry.target.animate([{opacity:0,transform:'translateY(32px)'},{opacity:1,transform:'none'}],
          {duration:670, easing:'cubic-bezier(.2,.7,.25,1)'});
      }
    }
  }, {threshold:.06});
  document.querySelectorAll('.project,.row,.sculpture,.studies .split,.footgrid').forEach(item => observer.observe(item));
}

const form = $('#brief');
if (form) {
  const topic = $('#topic'), goal = $('#goal'), draft = $('#draft'), result = $('#result');
  const requested = new URLSearchParams(location.search).get('topic');
  if (Array.from(topic.options).some(option => option.value === requested)) topic.value = requested;
  const examples = {
    software: 'We need a booking site that accepts deposits and shows available rooms.',
    ai: 'We want to prepare draft replies for our team to review.',
    security: 'We need to review staff permissions and backup procedures.',
    training: 'Our team needs hands-on practice with Excel and reporting.',
    other: 'Tell us about your project or question.'
  };
  function example() { goal.placeholder = examples[topic.value]; }
  example();
  topic.addEventListener('change',example);
  form.addEventListener('input', () => {
    result.hidden = true;
    goal.setCustomValidity('');
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!goal.value.trim()) {
      goal.setCustomValidity('Describe the project in a few words.');
      goal.reportValidity();
      return;
    }
    draft.value = ['KTYRA project brief',topic.selectedOptions[0].textContent,'',goal.value.trim(),'',
      'Ideal timing: ' + ($('#date').value.trim() || 'Flexible')].join('\n');
    $('#emailBrief').href = 'mailto:hello@ktyra.com?subject=' + encodeURIComponent('Project brief — ' + topic.selectedOptions[0].textContent) + '&body=' + encodeURIComponent(draft.value);
    $('#save').href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(draft.value);
    $('#result p').textContent = 'Draft ready. Open your email app to review and send it.';
    result.hidden = false;
    draft.focus();
    draft.scrollTop = 0;
  });
  $('#copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      $('#result p').textContent = 'Brief copied.';
    } catch {
      draft.select();
      $('#result p').textContent = 'Select Copy on your device or download the brief.';
    }
  });
}

// Native scroll snapping keeps dragging and touch independent of JavaScript.
const reel = $('.reel');
if (reel) {
  const frames = [...reel.children];
  const controls = document.querySelectorAll('.steer button');
  let current = -1;
  function syncReel() {
    const stride = frames[1].offsetLeft - frames[0].offsetLeft;
    const next = Math.max(0, Math.min(frames.length - 1, Math.round(reel.scrollLeft / stride)));
    if (next === current) return;
    current = next;
    frames.forEach((frame, index) => frame.classList.toggle('active', index === current));
    $('.steer output').textContent = [current + 1, frames.length].map(n => String(n).padStart(2, '0')).join(' / ');
    $('.rail i').style.transform = 'translateX(' + current * 100 + '%)';
    if (motion.matches) {
      frames[current].querySelectorAll('.bars i').forEach((bar, i) =>
        bar.animate([{transform:'scaleY(.05)'},{transform:'none'}],
          {duration:600,delay:i*35,fill:'backwards',easing:'ease-out'}));
    }
  }
  function go(index) {
    const target = frames[(index + frames.length) % frames.length];
    reel.scrollTo({left:target.offsetLeft - frames[0].offsetLeft,behavior:motion.matches?'smooth':'instant'});
  }
  controls.forEach((button, i) => button.addEventListener('click', () => go(current + (i ? 1 : -1))));
  reel.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    go(current + (event.key === 'ArrowRight' ? 1 : -1));
    reel.focus({preventScroll:true});
  });
  reel.addEventListener('scroll', syncReel, {passive:true});
  window.addEventListener('resize',syncReel);
  syncReel();
}

// A continuous ribbon follows the K. Suspend it when the hero leaves view.
const field = $('#field');
if (field) {
  const ctx = field.getContext('2d');
  const hero = $('.hero'), pause = $('.pause');
  let width, height, last=0, phase=0, raf=0;
  let visible=true, paused=false, pointer=0, pull=0;
  function draw() {
    ctx.clearRect(0,0,width,height);
    const mobile = width <= 740;
    const base = height * (mobile ? .75 : .53);
    const amp = Math.min(height*.42,width*.24);
    const tone = ctx.createLinearGradient(0,0,width,0);
    tone.addColorStop(0, mobile?'#2a73ff':'#0c225d');
    tone.addColorStop(.34, mobile?'#7dccff':'#0f3290');
    tone.addColorStop(.59,'#2574ff');
    tone.addColorStop(.87,'#6db8ff');
    tone.addColorStop(1,'#215df8');
    ctx.strokeStyle=tone;
    ctx.globalCompositeOperation='lighter';
    for(let n=0;n<62;n++){
      const f=n/61;
      const y=base+(f-.5)*amp;
      const swell=Math.sin(phase+f*2.8)*amp*.19+pull*amp;
      ctx.beginPath();
      ctx.moveTo(-1,base+amp*(.63+.48*f));
      ctx.bezierCurveTo(width*.33,base+amp*(1.26-.66*f),width*.5,base-amp*(.15+f)+swell,width*.7,y+swell);
      ctx.bezierCurveTo(width*.81,y+amp*.36+swell,width*.91,base+amp*(.37-f*1.42),width+1,base-amp*(.94-f*1.52)+swell);
      ctx.lineWidth=n%15===0?1.3:.7;
      ctx.globalAlpha=(mobile ? .48 : .33)*(.78+.22*Math.sin(phase+f*15));
      ctx.stroke();
    }
    ctx.fillStyle='#85cfff';
    for(let n=1;n<104;n++){
      const x=((n*.618+phase*.005)%1)*width;
      ctx.globalAlpha=(.27+.24*Math.sin(n+phase*2))*(mobile?1:x/width);
      ctx.beginPath();
      ctx.arc(x,base+Math.cos(31*n+phase*.24)*amp*1.24,n%6===0?1.5:.8,0,2*Math.PI);
      ctx.fill();
    }
    ctx.globalCompositeOperation='source-over';
    ctx.globalAlpha=1;
  }
  function resizeField(){
    const dpr=Math.min(devicePixelRatio,1.6);
    width=field.clientWidth; height=field.clientHeight;
    field.width=width*dpr;field.height=height*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    draw();
  }
  function tick(now){
    if(now-last>=32){
      phase+=Math.min(65,now-last)*.00055;
      last=now;pull+=(pointer-pull)*.09;
      draw();
    }
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(raf);
    pause.hidden=!motion.matches;
    hero.classList.toggle('still',paused);
    if(visible && motion.matches && !paused && !document.hidden) raf=requestAnimationFrame(tick);
    else draw();
  }
  hero.addEventListener('pointermove', e=>{
    if(e.pointerType==='mouse') pointer=(e.clientY/innerHeight-.5)*.65;
  });
  hero.addEventListener('pointerleave',()=>pointer=0);
  pause.onclick=()=>{
    paused=!paused;
    pause.setAttribute('aria-label',paused?'Resume motion':'Pause motion');
    pause.firstElementChild.textContent=paused?'▷':'II';
    sync();
  };
  new ResizeObserver(resizeField).observe(field);
  new IntersectionObserver(([item])=>{visible=item.isIntersecting;sync()}).observe(hero);
  document.addEventListener('visibilitychange',sync);
  motion.addEventListener('change',sync);
  resizeField(); sync();
}

const film=$('dialog');
if(film){
  const video=film.querySelector('video');
  $('#play').onclick=()=>{film.showModal();video.play().catch(()=>{});};
  film.querySelector('button').onclick=()=>film.close();
  film.addEventListener('close',()=>video.pause());
}

// Keep ordinary fragment links and readable sections when JS is unavailable.
const picker = $('.choices');
if (picker) {
  const tabs = [...picker.querySelectorAll('a')];
  const panels = tabs.map(link => document.getElementById(link.hash.slice(1)));
  picker.setAttribute('role','tablist');
  function activateBrand(index, animate=true) {
    tabs.forEach((tab,i)=>{
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
    if(animate && motion.matches){
      const panel = panels[index];
      panel.querySelector('.story').animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
      panel.querySelector('.cover').animate([{clipPath:'inset(0 100% 0 0 round 20px)'},{clipPath:'inset(0 0 0 0 round 20px)'}],{duration:530,easing:'cubic-bezier(.22,1,.36,1)'});
    }
  }
  tabs.forEach((tab,i)=>{
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-controls',panels[i].id);
    panels[i].setAttribute('role','tabpanel');
    panels[i].setAttribute('aria-labelledby',tab.id);
    tab.addEventListener('click',e=>{e.preventDefault();activateBrand(i)});
    tab.addEventListener('keydown',e=>{
      const target = {ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1,' ':i}[e.key];
      if(!Number.isInteger(target))return;
      e.preventDefault();activateBrand(target);tabs[target].focus();
    });
  });
  activateBrand(Math.max(0,tabs.findIndex(t=>t.hash===location.hash)),false);
  window.addEventListener('hashchange',()=>{
    const index=tabs.findIndex(t=>t.hash===location.hash);
    if(index>=0){activateBrand(index);picker.scrollIntoView();}
  });
}

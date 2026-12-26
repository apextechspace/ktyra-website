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
    if (!motion.matches || event.pointerType !== 'mouse') return;
    const box = stage.getBoundingClientRect();
    object.style.setProperty('--x', ((event.clientX - box.left) / box.width - .5) * 27 + 'px');
    object.style.setProperty('--y', ((event.clientY - box.top) / box.height - .5) * 26 + 'px');
  });
  stage.addEventListener('pointerleave', () => {
    object.style.removeProperty('--x');
    object.style.removeProperty('--y');
  });

  const finishes = document.querySelectorAll('.finishes button');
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
    $('#emailBrief').href = 'mailto:hello@ktyra.com?subject=Project%20brief&body=' + encodeURIComponent(draft.value);
    $('#save').href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(draft.value);
    $('#result p').textContent = '';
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

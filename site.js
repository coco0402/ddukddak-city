// Tap the house and it is rebuilt into something bigger, like in the game
const $ = id => document.getElementById(id), imgs = $('b').querySelectorAll('img');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let step = 0, hits = 0, shown = STEPS[0][0], goal = shown;
function count() {
  shown += (goal - shown) * 0.16;
  if (calm || Math.abs(goal - shown) < 1) shown = goal;
  $('m').textContent = Math.round(shown).toLocaleString() + 'm';
  if (shown !== goal) requestAnimationFrame(count);
}
$('b').onclick = e => {
  hits++;
  $('t').style.opacity = 0;
  const grow = step < STEPS.length - 1 && hits >= 4;
  if (grow) {
    imgs[step].classList.remove('on');
    step++; hits = 0;
    imgs[step].classList.add('on');
    goal = STEPS[step][0];
    $('n').textContent = STEPS[step][1];
    requestAnimationFrame(count);
  } else if (step === STEPS.length - 1) { goal += 44; requestAnimationFrame(count); } // landmarks never stop growing
  if (calm) return;
  imgs[step].animate(grow ? [{ transform: 'scale(1.15,.2)' }, { transform: 'scale(.92,1.1)' }, { transform: 'none' }] : [{ transform: 'scale(1.06,.93)' }, { transform: 'none' }], { duration: grow ? 480 : 140, easing: 'ease-out' });
  const r = $('b').getBoundingClientRect(), s = document.createElement('i');
  s.textContent = HIT;
  s.style.left = (e.clientX ? e.clientX - r.left : r.width / 2) + (Math.random() - 0.5) * 50 + 'px';
  s.style.top = (e.clientY ? e.clientY - r.top : r.height * 0.8) - 20 + 'px';
  $('b').append(s);
  s.animate([{ opacity: 1, transform: 'translate(-50%,0)' }, { opacity: 0, transform: 'translate(-50%,-70px)' }], 650).onfinish = () => s.remove();
};

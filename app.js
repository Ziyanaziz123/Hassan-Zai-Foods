  // Popular-times bars, peaking 6pm-2am per the listing
  const hours = Array.from({length:24}, (_,i)=>i);
  const heights = hours.map(h=>{
    if(h>=15 && h<18) return 20 + (h-15)*15;
    if(h>=18 && h<24) return 55 + Math.sin((h-18)/6*Math.PI)*40;
    if(h>=0 && h<2) return 75 - h*10;
    return 8;
  });
  const nowHour = new Date().getHours();
  const container = document.getElementById('peakBars');
  hours.forEach(h=>{
    const bar = document.createElement('div');
    bar.className = 'bar' + (h===nowHour ? ' now' : '');
    bar.style.height = Math.max(6,heights[h]) + 'px';
    bar.title = h+':00';
    container.appendChild(bar);
  });

  // Mobile hamburger menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });
  mobileNav.querySelectorAll('a').forEach(link=>{
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded','false');
      menuToggle.textContent = '☰';
    });
  });
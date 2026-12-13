// ---------- Element references ----------
const items = document.querySelectorAll('.item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.getElementById('close');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentIndex = 0;
let visibleItems = [...items]; // images currently shown (changes with the filter)

// ---------- Show one image in the lightbox ----------
function showImage(index) {
  currentIndex = index;
  const img = visibleItems[currentIndex].querySelector('img');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.innerHTML =
    img.alt + '<span>' + (currentIndex + 1) + ' / ' + visibleItems.length + '</span>';
}

// ---------- 1. OPEN ----------
function openLightbox(index) {
  showImage(index);
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden'; // stop background scrolling
}

items.forEach(item => {
  item.addEventListener('click', () => {
    openLightbox(visibleItems.indexOf(item));
  });
});

// ---------- 2. CLOSE ----------
function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

closeBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox(); // click on dark background
});

// ---------- 3. NEXT / PREV (wrap around) ----------
function showNext() {
  showImage((currentIndex + 1) % visibleItems.length);
}

function showPrev() {
  showImage((currentIndex - 1 + visibleItems.length) % visibleItems.length);
}

nextBtn.addEventListener('click', showNext);
prevBtn.addEventListener('click', showPrev);

// Keyboard support
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'ArrowRight') showNext();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'Escape') closeLightbox();
});

// Touch swipe support (mobile)
let touchStartX = 0;
lightbox.addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].clientX;
});
lightbox.addEventListener('touchend', e => {
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 50) diff < 0 ? showNext() : showPrev();
});

// ---------- 4. FILTER (bonus) ----------
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    visibleItems = [];

    items.forEach(item => {
      const match = filter === 'all' || item.dataset.category === filter;

      if (match) {
        visibleItems.push(item);
        item.style.display = '';
        // small delay so the fade-in transition plays
        requestAnimationFrame(() => item.classList.remove('hide'));
      } else {
        item.classList.add('hide');
        setTimeout(() => {
          if (item.classList.contains('hide')) item.style.display = 'none';
        }, 400);
      }
    });
  });
});

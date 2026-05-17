const images = [
  "Images/458324138_122104565378503648_1400363112799589735_n.jpg",
  "Images/468989936_122128520312503648_1607458021745582661_n.jpg",
  "Images/469071226_122128520132503648_8484656912756586979_n.jpg",
  "Images/469100730_122128520036503648_1174087563453170600_n.jpg",
  "Images/469274023_122128519688503648_846158310062365237_n.jpg",
  "Images/469281843_122128520018503648_514428664709344748_n.jpg",
  "Images/469309378_122128519592503648_4652285815777992471_n.jpg",
  "Images/469331209_122128520336503648_5908179125319534029_n.jpg",
  "Images/470218247_122130822914503648_1137969142255964343_n.jpg",
  "Images/470234896_122130822746503648_1877976485576962920_n.jpg",
  "Images/484573654_122146475000503648_1515980689017712925_n.jpg",
  "Images/499417701_122159430488503648_2382920091540953713_n.jpg",
  "Images/499709994_122159430368503648_5130811596914836647_n.jpg",
  "Images/499756209_122159430398503648_11578316880399500_n.jpg",
  "Images/499760974_122159430452503648_5877153131710550288_n.jpg",
  "Images/500380983_122159430512503648_7218022707960618918_n.jpg",
  "Images/514692172_122165758412503648_6651485465165075624_n.jpg",
  "Images/514724487_122165758322503648_1240432498177622813_n.jpg",
  "Images/515765150_122166238946503648_2577517878336160628_n.jpg",
  "Images/516034883_122166238922503648_7061918966876692267_n.jpg",
  "Images/516449284_122166238874503648_2717892039542153784_n.jpg",
  "Images/520440623_122168403254503648_457058992209106959_n.jpg",
  "Images/522642070_122168478038503648_7949285250042600884_n.jpg",
  "Images/532278159_122172193868503648_1939929456508015514_n.jpg",
  "Images/532305327_122172193898503648_553990873358445362_n.jpg",
  "Images/532701364_122172192560503648_4778163684973399883_n.jpg",
  "Images/534527608_122172194618503648_977061926388854581_n.jpg",
  "Images/539390517_122174076254503648_3336306178534504467_n.jpg",
  "Images/540740448_122174070062503648_4952092977003091592_n.jpg",
  "Images/540844409_122175071726503648_7215908658248368189_n.jpg",
  "Images/541170803_122174076356503648_7168229679878544960_n.jpg",
  "Images/541794581_122175071744503648_8212128224059188077_n.jpg",
  "Images/542450245_122175071696503648_1467772509695319050_n.jpg",
  "Images/542761487_122175125528503648_6367492105958865599_n.jpg",
  "Images/542770958_122175099842503648_2709928921173349458_n.jpg",
  "Images/543446033_122175100046503648_2435514949411676653_n.jpg",
  "Images/544558556_122175071768503648_1736938208615929673_n.jpg",
  "Images/545006385_122175125492503648_8675376145732819889_n.jpg",
  "Images/545430733_122176088258503648_3361752765349632602_n.jpg",
  "Images/545670158_122176132706503648_1418492644613440038_n.jpg",
  "Images/545808334_122176088210503648_6046952579016666880_n.jpg",
  "Images/546329418_122176088174503648_5957577799038991759_n.jpg",
  "Images/546626902_122176031888503648_1670176359656066274_n.jpg",
  "Images/546928949_122176088306503648_7583418563712529193_n.jpg",
  "Images/547005060_122176132688503648_8763194205964791976_n.jpg",
  "Images/547223715_122176135580503648_2498875164188322929_n.jpg",
  "Images/547374427_122176031636503648_6497001986114306113_n.jpg",
  "Images/547391236_122176132592503648_8166683394707183628_n.jpg",
  "Images/548191346_122176132664503648_6929358187698185514_n.jpg",
  "Images/621655201_122191068020503648_9088940778974538129_n.jpg",
  "Images/622384969_122191068068503648_1064965520581212745_n.jpg",
  "Images/622451013_122191069922503648_2297415205915066384_n.jpg",
  "Images/622699911_122191069880503648_1379250099542643889_n.jpg",
  "Images/622704070_122191711040503648_2843744946475365437_n.jpg",
  "Images/622825476_122191710992503648_3758066240827398635_n.jpg",
  "Images/623235292_122191711172503648_7780728334135804190_n.jpg",
  "Images/625323400_122191711082503648_8538344860567943451_n.jpg",
  "Images/625893569_122191711130503648_2827823316475390411_n.jpg",
  "Images/660099376_122198192918503648_3077445553856630061_n.jpg",
  "Images/671674711_122199303968503648_6814946445401950332_n.jpg",
  "Images/671866757_122199485924503648_7433427871907841153_n.jpg",
  "Images/672107009_122199303920503648_853241465384674467_n.jpg",
  "Images/672179392_122199398912503648_6215388774305868151_n.jpg",
  "Images/700235847_122201771108503648_3637827923080574896_n.jpg"
];

/* ── Hero background (random image) ── */
const heroBg = document.getElementById('heroBg');
heroBg.style.backgroundImage = `url('${images[Math.floor(Math.random() * images.length)]}')`;
setTimeout(() => heroBg.classList.add('loaded'), 80);

/* ── Gallery with lazy load ── */
const BATCH = 24;
let shown = 0;
const grid = document.getElementById('galleryGrid');
const loadMoreWrap = document.getElementById('loadMoreWrap');

function loadMore() {
  const end = Math.min(shown + BATCH, images.length);
  for (let i = shown; i < end; i++) {
    const wrap = document.createElement('div');
    wrap.className = 'gallery-item';
    const img = document.createElement('img');
    img.src = images[i];
    img.alt = `Food'Trip — création ${i + 1}`;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.onclick = () => openLightbox(i);
    wrap.appendChild(img);
    grid.appendChild(wrap);
  }
  shown = end;
  if (shown >= images.length) loadMoreWrap.style.display = 'none';
}

loadMore();

/* ── Lightbox ── */
let current = 0;

function openLightbox(index) {
  current = index;
  document.getElementById('lbImg').src = images[index];
  document.getElementById('lbCounter').textContent = `${index + 1} / ${images.length}`;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

function prevImg() {
  current = (current - 1 + images.length) % images.length;
  openLightbox(current);
}

function nextImg() {
  current = (current + 1) % images.length;
  openLightbox(current);
}

document.getElementById('lbClose').onclick = closeLightbox;
document.getElementById('lbPrev').onclick = prevImg;
document.getElementById('lbNext').onclick = nextImg;
document.getElementById('lightbox').onclick = e => {
  if (e.target === document.getElementById('lightbox')) closeLightbox();
};

document.addEventListener('keydown', e => {
  if (!document.getElementById('lightbox').classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') prevImg();
  if (e.key === 'ArrowRight') nextImg();
});

/* Touch swipe on lightbox */
let touchStartX = 0;
document.getElementById('lightbox').addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });
document.getElementById('lightbox').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) dx < 0 ? nextImg() : prevImg();
});

/* ── Nav scroll ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Close Bootstrap mobile nav on link click ── */
document.querySelectorAll('#navCollapse .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const collapseEl = document.getElementById('navCollapse');
    const bsCollapse = bootstrap.Collapse.getInstance(collapseEl);
    if (bsCollapse) bsCollapse.hide();
  });
});

/* ── Scroll fade-in ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

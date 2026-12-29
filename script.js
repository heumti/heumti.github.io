// 캡처를 누르면 페이지를 떠나지 않고 크게 보여 준다.
// 자바스크립트가 꺼져 있어도 링크라서 이미지 파일이 그대로 열린다.
const viewer = document.querySelector('#viewer');
const image = viewer.querySelector('img');
const caption = viewer.querySelector('p');

document.querySelectorAll('.shot a, .thumb').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return; // 새 탭으로 열기는 그대로 둔다
    event.preventDefault();
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.parentElement.querySelector('figcaption')?.textContent ?? image.alt;
    viewer.showModal();
  });
});

// 이미지 바깥(어두운 배경)을 눌러도 닫힌다
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});

// 지금 읽는 구역을 메뉴에 표시한다. 맨 아래에서는 짧은 연락처 구역을 표시한다
const links = [...document.querySelectorAll('.top a[href^="#"]')].slice(1);
const markCurrent = () => {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const passed = links.filter((link) => document.querySelector(link.hash).getBoundingClientRect().top < innerHeight * 0.35);
  const current = atEnd ? links.at(-1) : passed.at(-1);
  links.forEach((link) => {
    if (link === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
};
addEventListener('scroll', markCurrent, { passive: true });
markCurrent();

// 가로로 넘기는 코드는 키보드로도 넘길 수 있게 한다
document.querySelectorAll('pre, .scroll').forEach((box) => { box.tabIndex = 0; });

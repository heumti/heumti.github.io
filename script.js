// 캡처를 누르면 페이지를 떠나지 않고 크게 보여 준다.
// 자바스크립트가 꺼져 있어도 링크라서 이미지 파일이 그대로 열린다.
const viewer = document.querySelector('#viewer');
const image = viewer.querySelector('img');
const caption = viewer.querySelector('p');

document.querySelectorAll('.shots a').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return; // 새 탭으로 열기는 그대로 둔다
    event.preventDefault();
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.parentElement.querySelector('figcaption').textContent;
    viewer.showModal();
  });
});

// 이미지 바깥(어두운 배경)을 눌러도 닫힌다
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});

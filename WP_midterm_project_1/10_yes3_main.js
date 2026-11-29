/* 메인 페이지 전용 스크립트 (index.html에서 defer로 불러옴)
   - ABOUT US 오른쪽 "엉뚱한 발명품" 캐러셀
   - 왼쪽 주요활동 사진 캐러셀은 index.html 안의 <script>에 있음
     (그쪽이 track, currentIndex, prevBtn, nextBtn, updateSlide 이름을 쓰니까 여기서는 invent… 이름만 씀) */

// 11주차: getElementById / 12주차: addEventListener("click")
const inventTrack = document.getElementById("invent_track");
const inventPrev = document.getElementById("invent_prev");
const inventNext = document.getElementById("invent_next");
const INVENT_COUNT = 3;          // 발명품 개수 (슬라이드를 추가하면 같이 바꿈)
let inventIndex = 0;             // 지금 보이는 발명품 번호 (0부터)

// 11주차: element.style / 12주차: CSS transform + transition
// 슬라이드 하나가 트랙 폭의 100%라서, n번째를 보려면 트랙을 -n x 100% 만큼 왼쪽으로 옮김
function showInvention() {
    inventTrack.style.transform = "translateX(" + (-inventIndex * 100) + "%)";
}

inventNext.addEventListener("click", function () {
    inventIndex = inventIndex + 1;
    if (inventIndex > INVENT_COUNT - 1) {   // 마지막 다음은 처음으로
        inventIndex = 0;
    }
    showInvention();
});

inventPrev.addEventListener("click", function () {
    inventIndex = inventIndex - 1;
    if (inventIndex < 0) {                  // 처음 이전은 마지막으로
        inventIndex = INVENT_COUNT - 1;
    }
    showInvention();
});

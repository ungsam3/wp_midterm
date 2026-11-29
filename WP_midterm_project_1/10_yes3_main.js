/* 메인 페이지 전용 스크립트 (index.html에서 defer로 불러옴)
   - ABOUT US 오른쪽 "엉뚱한 발명품" 캐러셀
   - INVENTORS 조직도 (10_yes3_members.json을 fetch로 불러와 카드 만들기)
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

/* ---------- INVENTORS 조직도 (임원진 + 부원) ----------
   사람 정보는 10_yes3_members.json에 있음 → 사람이 바뀌면 JSON만 고치면 됨
   카드 모양: <li><span class="role">회장</span><span>이름</span><span>학번 학과</span></li>
             (부원은 role 없이 이름 + 학번 학과)
   13주차: fetch().then().catch(), JSON / 10주차: for…of / 11주차: createElement, setAttribute, innerText, appendChild */
function makeSpan(text, className) {
    const span = document.createElement("span");
    if (className) span.setAttribute("class", className);
    span.innerText = text;
    return span;
}

function showMembers(data) {
    const execList = document.getElementById("org_exec_list");
    const memberList = document.getElementById("org_member_list");

    for (const person of data.executives) {
        const li = document.createElement("li");
        li.appendChild(makeSpan(person.role, "role"));   // 직책 (주황 알약)
        li.appendChild(makeSpan(person.name));
        li.appendChild(makeSpan(person.info));
        execList.appendChild(li);
    }
    for (const person of data.members) {
        const li = document.createElement("li");
        li.appendChild(makeSpan(person.name));
        li.appendChild(makeSpan(person.info));
        memberList.appendChild(li);
    }
}

fetch("10_yes3_members.json")
    .then(response => response.json())
    .then(data => showMembers(data))
    .catch(error => {
        console.error("조직도 JSON을 불러오지 못했어요 (Live Server로 열었는지 확인):", error);
        document.getElementById("org_exec_list").innerText = "조직도를 불러오지 못했어요. Live Server로 열어 주세요.";
    });

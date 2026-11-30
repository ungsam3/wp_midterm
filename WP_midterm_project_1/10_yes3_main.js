const inventTrack = document.getElementById("invent_track");
const inventPrev = document.getElementById("invent_prev");
const inventNext = document.getElementById("invent_next");
const INVENT_COUNT = 3;         
let inventIndex = 0;            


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
        li.appendChild(makeSpan(person.role, "role")); 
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

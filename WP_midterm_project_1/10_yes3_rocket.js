const FLYERS = [
    { btnId: "ft-rocket", img: "res/10_footer-rocket.png", type: "lander-rocket", name: "로켓" },
    { btnId: "ft-robot",  img: "res/10_footer-robot.png",  type: "lander-robot",  name: "로봇" }
];

const landingPanel = document.querySelector(
    "#panel-gallery, #panel-learning, #panel-supplies, #panel-rule, #panel-cleanup, .signinup_item"
);

let isFlying = false;   


function setupFlyer(flyer) {
    const footerBtn = document.getElementById(flyer.btnId);   
    if (!footerBtn || !landingPanel) return;
   
    const landed = document.createElement("button");
    landed.setAttribute("type", "button");                    
    landed.setAttribute("class", "rocket-landed " + flyer.type);
    landed.setAttribute("title", flyer.name + " 돌려보내기");
    const img = document.createElement("img");
    img.setAttribute("src", flyer.img);
    img.setAttribute("alt", flyer.name);
    landed.appendChild(img);
    landingPanel.appendChild(landed);

    footerBtn.addEventListener("click", () => {
        if (isFlying) return;
        isFlying = true;

        footerBtn.setAttribute("class", "ft-obj takeoff");

        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, 800);

        setTimeout(() => {
            landed.setAttribute("class", "rocket-landed " + flyer.type + " landing");
        }, 1600);

        setTimeout(() => {
            isFlying = false;
        }, 2400);
    });

    landed.addEventListener("click", () => {
        if (isFlying) return;
        isFlying = true;

        landed.setAttribute("class", "rocket-landed " + flyer.type + " landing leaving");

        setTimeout(() => {
            landed.setAttribute("class", "rocket-landed " + flyer.type);
            window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
        }, 700);

        setTimeout(() => {
            footerBtn.setAttribute("class", "ft-obj returning");
        }, 1500);

        setTimeout(() => {
            footerBtn.setAttribute("class", "ft-obj");
            isFlying = false;
        }, 2300);
    });
}

for (const flyer of FLYERS) {
    setupFlyer(flyer);
}

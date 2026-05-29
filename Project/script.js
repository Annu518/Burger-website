const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ================= FRAMES =================
const frameCount = 30;

const currentFrame = index =>
  `ezgif-6be93741decc7cf4-jpg/ezgif-frame-${String(index).padStart(3, '0')}.jpg`;

const images = [];

for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    images.push(img);
}

// ================= RENDER =================
function render(index) {
    const img = images[index];
    if (!img) return;

    context.clearRect(0, 0, canvas.width, canvas.height);

    const scale = canvas.width / img.width;

    const w = img.width * scale;
    const h = img.height * scale;

    const x = (canvas.width - w) / 2;
    const y = (canvas.height - h) / 2;

    context.drawImage(img, x, y, w, h);
}

// ================= SCROLL =================
window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");
    const rect = hero.getBoundingClientRect();

    const progress = Math.min(
        Math.max(-rect.top / (hero.offsetHeight - window.innerHeight), 0),
        1
    );

    const frameIndex = Math.floor(progress * (frameCount - 1));
    render(frameIndex);

    // ================= CANVAS FADE OUT =================
   

    // ================= STORY REVEAL =================
    const storySection = document.querySelector(".story-section");
    const title = document.querySelector(".story-title");
    const text = document.querySelector(".story-text");

    const rect2 = storySection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect2.top < windowHeight) {
        const p = 1 - rect2.top / windowHeight;

        title.style.opacity = Math.min(p * 2, 1);
        title.style.transform = `translateY(${50 - p * 50}px)`;

        text.style.opacity = Math.min(p * 2 - 0.5, 1);
        text.style.transform = `translateY(${50 - p * 50}px)`;
    }
});

// initial frame
setTimeout(() => render(0), 300);

// ================= MENU =================
function toggleMenu() {
    document.getElementById("dropdown").classList.toggle("show");
}
const burger = document.querySelector(".burger-img");
const area = document.querySelector(".burger-hover-area");

if (burger && area) {

    area.addEventListener("mousemove", (e) => {

        const rect = area.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // movement strength
        const moveX = (x - centerX) / 10;
        const moveY = (y - centerY) / 15;

        burger.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    // reset position when mouse leaves
    area.addEventListener("mouseleave", () => {
        burger.style.transform = "translate(0, 0)";
    });
}
let totalScore = 0;
let streak = 0;
let lastSquareTime = 0;
let hud = null;

const winSound = new Audio(chrome.runtime.getURL("win.mp3"));

function createHUD() {
    hud = document.createElement("div");
    hud.id = "square-game-hud";
    hud.innerHTML = `<div style="color: #ffd700">SCORE: 0</div><div style="font-size: 12px; color: #00ff00">STREAK: x0</div>`;
    document.body.appendChild(hud);
}

if (!document.getElementById("square-game-hud")) {
    createHUD();
}

document.addEventListener("mouseup", () => {
    const selection = window.getSelection();
    
    if (selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();

        if (rect.width > 10 && rect.height > 10) {
            const width = rect.width;
            const height = rect.height;
            const aspectRatio = width / height;
            
            // Adjusted range to include your 1.443 observation
            const isSquare = aspectRatio >= 1.440 && aspectRatio <= 1.500;

            if (isSquare) {
                handleScoring(rect);
                console.log(`Perfect Square!`);
            } else {
                // This shows you exactly why a selection failed
                console.log(`Missed! Ratio: ${aspectRatio.toFixed(3)} (W:${width.toFixed(1)} H:${height.toFixed(1)})`);
            }
        }
    }
});

function handleScoring(rect) {
    const currentTime = Date.now();
    if (currentTime - lastSquareTime < 8000) {
        streak++;
    } else {
        streak = 1;
    }
    lastSquareTime = currentTime;

    const pointsGained = 100 * streak;
    totalScore += pointsGained;

    winSound.currentTime = 0;
    winSound.play().catch(e => console.log("Click the page once to enable sound!"));

    hud.innerHTML = `
        <div style="color: #ffd700">SCORE: ${totalScore}</div>
        <div style="font-size: 12px; color: #00ff00">STREAK: x${streak}</div>
    `;

    showPointPopup(rect.right, rect.top, pointsGained);
}

function showPointPopup(x, y, points) {
    const popup = document.createElement("div");
    popup.className = "square-game-popup";
    popup.innerText = `+${points}${streak > 1 ? ' COMBO!' : ''}`;
    popup.style.left = `${x + window.scrollX}px`;
    popup.style.top = `${y + window.scrollY}px`;
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 2000);
}
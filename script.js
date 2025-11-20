let lampOn = false;
const pullString = document.getElementById("pullstring");
const lamp = document.querySelector(".lamp");
const loginBox = document.getElementById("loginBox");
let isDragging = false;

pullString.addEventListener("mousedown", startPull);
pullString.addEventListener("touchstart", startPull); 

function startPull(e) {
    isDragging = true;
    pullString.style.transition = "none";

    const startY = e.clientY || e.touches[0].clientY;

    function onMove(moveE) {
        if (!isDragging) return;
        const currentY = moveE.clientY || moveE.touches[0].clientY;
        const pulled = currentY - startY;
        if (pulled > 0) {
            pullString.style.transform = `translateY(${pulled}px)`;
        }
    }

    function onEnd() {
        if (isDragging) {
            isDragging = false;
            pullString.style.transition = "transform 0.4s ease";

            // Check if pulled at least 30px
            const pulledDistance = parseInt(pullString.style.transform.replace(/[^\d-]/g, '') || 0);
            if (pulledDistance > 30) {
                // Toggle lamp ON / OFF
                lampOn = !lampOn;

                if (lampOn) {
                    lamp.classList.add("lamp-on");
                    setTimeout(() => loginBox.classList.add("show-login"), 400);
                } else {
                    lamp.classList.remove("lamp-on");
                    loginBox.classList.remove("show-login");
                }
            }
            
            pullString.style.transform = "";
        }

        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onEnd);
        document.removeEventListener("touchmove", onMove);
        document.removeEventListener("touchend", onEnd);
    }

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onEnd);
    document.addEventListener("touchmove", onMove);
    document.addEventListener("touchend", onEnd);
}
// =========================
// ELEMENTS
// =========================

const themeToggle =
document.getElementById(
    "themeToggle"
);

const deviceButtons =
document.querySelectorAll(
    ".device-btn"
);

const previewWrapper =
document.getElementById(
    "previewWrapper"
);

const currentSize =
document.getElementById(
    "currentSize"
);

const rotateBtn =
document.getElementById(
    "rotateBtn"
);

// =========================
// DARK MODE
// =========================

themeToggle.addEventListener(
    "click",
    function(){

        document.body.classList.toggle(
            "dark-mode"
        );

        if(
            document.body.classList.contains(
                "dark-mode"
            )
        ){

            themeToggle.textContent =
            "☀️";

        }
        else{

            themeToggle.textContent =
            "🌙";

        }

    }
);

// =========================
// DEVICE SWITCHER
// =========================

deviceButtons.forEach(btn => {

    btn.addEventListener(
        "click",
        function(){

            deviceButtons.forEach(b => {

                b.classList.remove(
                    "active"
                );

            });

            this.classList.add(
                "active"
            );

            const width =
            this.dataset.width;

            previewWrapper.style.width =
            width + "px";

            currentSize.textContent =
            "Width: " +
            width +
            "px";

        }
    );

});

// =========================
// ROTATE
// =========================

let rotated = false;

rotateBtn.addEventListener(
    "click",
    function(){

        rotated = !rotated;

        if(rotated){

            previewWrapper.style.transform =
            "rotate(90deg)";

        }
        else{

            previewWrapper.style.transform =
            "rotate(0deg)";

        }

    }
);

// =========================
// DEFAULT SIZE
// =========================

previewWrapper.style.width =
"375px";

currentSize.textContent =
"Width: 375px";
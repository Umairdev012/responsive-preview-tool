// =========================
// ELEMENTS
// =========================

const captureBtn =
document.getElementById(
    "captureBtn"
);

const previewWrapperElement =
document.getElementById(
    "previewWrapper"
);

// =========================
// SCREENSHOT
// =========================

captureBtn.addEventListener(
    "click",
    async function(){

        try{

            captureBtn.disabled =
            true;

            captureBtn.textContent =
            "Capturing...";

            const canvas =
            await html2canvas(
                previewWrapperElement,
                {
                    scale:2,
                    useCORS:true,
                    allowTaint:true
                }
            );

            const imageURL =
            canvas.toDataURL(
                "image/png"
            );

            const link =
            document.createElement(
                "a"
            );

            const timestamp =
            new Date()
            .getTime();

            link.href =
            imageURL;

            link.download =
            "responsive-preview-" +
            timestamp +
            ".png";

            document.body.appendChild(
                link
            );

            link.click();

            document.body.removeChild(
                link
            );

            captureBtn.textContent =
            "Screenshot";

            captureBtn.disabled =
            false;

        }
        catch(error){

            console.error(
                error
            );

            alert(
                "Screenshot failed. Some websites block iframe access."
            );

            captureBtn.textContent =
            "Screenshot";

            captureBtn.disabled =
            false;
        }

    }
);
// =========================
// ELEMENTS
// =========================

const websiteURL =
document.getElementById(
    "websiteURL"
);

const loadWebsite =
document.getElementById(
    "loadWebsite"
);

const loadProxy =
document.getElementById(
    "loadProxy"
);

const previewFrame =
document.getElementById(
    "previewFrame"
);

const PROXY_HOST =
    "http://localhost:3000/proxy?url=";

function normalizeWebsiteUrl(url) {
    const trimmed = url.trim();
    if (!trimmed) return "";
    const lower = trimmed.toLowerCase();
    if (lower.startsWith("http://") || lower.startsWith("https://")) {
        return trimmed;
    }
    return `https://${trimmed}`;
}

function proxyUrl(url) {
    return PROXY_HOST + encodeURIComponent(url);
}

let loadTimer = null;
let isLoading = false;
let useProxyMode = false;

function startLoadTimeout() {
    clearLoadTimeout();
    isLoading = true;
    loadTimer = setTimeout(() => {
        if (isLoading && currentUrl) {
            if (!useProxyMode) {
                setPreviewStatus(
                    "Blocked by site security. Trying proxy..."
                );
                useProxyMode = true;
                previewFrame.src = proxyUrl(currentUrl);
                startLoadTimeout();
            } else {
                setPreviewStatus(
                    "Proxy failed or is unavailable. Open in a new tab."
                );
                isLoading = false;
            }
        }
    }, 7000);
}

function clearLoadTimeout() {
    if (loadTimer) {
        clearTimeout(loadTimer);
        loadTimer = null;
    }
    isLoading = false;
}

function loadWebsiteUrl(useProxy = false) {
    let url = normalizeWebsiteUrl(websiteURL.value);

    if (!url) {
        alert(
            "Please enter a website URL."
        );
        return;
    }

    currentUrl = url;
    useProxyMode = useProxy;

    if (useProxy) {
        setPreviewStatus("Loading via proxy...");
        previewFrame.src = proxyUrl(url);
    } else {
        setPreviewStatus("Loading...");
        previewFrame.src = url;
    }

    startLoadTimeout();
}

loadWebsite.addEventListener(
    "click",
    function(){
        loadWebsiteUrl(false);
    }
);

loadProxy.addEventListener(
    "click",
    function(){
        loadWebsiteUrl(true);
    }
);

previewFrame.addEventListener(
    "load",
    function () {
        clearLoadTimeout();
        setPreviewStatus("Loaded");
    }
);

previewFrame.addEventListener(
    "error",
    function () {
        clearLoadTimeout();
        setPreviewStatus("Error loading website. Open in a new tab.");
    }
);

// =========================
// OPEN IN NEW TAB
// =========================

const openExternal = document.getElementById(
    "openExternal"
);

let currentUrl = "";

function setPreviewStatus(message) {
    const previewStatus = document.getElementById(
        "previewStatus"
    );
    previewStatus.textContent = message;
}

openExternal.addEventListener(
    "click",
    function () {
        if (!currentUrl) {
            alert("Please load a website before opening in a new tab.");
            return;
        }
        window.open(currentUrl, "_blank");
    }
);

// =========================
// ENTER KEY SUPPORT
// =========================

websiteURL.addEventListener(
    "keydown",
    function(e){

        if(
            e.key === "Enter"
        ){

            loadWebsite.click();

        }

    }
);
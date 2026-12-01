const exampleButton = document.querySelector("#example-button");
const buttonMessage = document.querySelector("#button-message");
const importedImage = document.querySelector("img");

const pageStyles = document.createElement("style");
pageStyles.textContent = `
    body {
        min-height: 100vh;
        margin: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1rem;
        padding: 2rem;
        box-sizing: border-box;
        color: #fff;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        text-align: center;
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.75);
    }

    h1, h2, p { max-width: 42rem; margin: 0.25rem 0; }

    #button-message {
        min-height: 1.5em;
        font-size: 1.1rem;
        font-weight: 600;
    }

    #example-button {
        border: 0;
        border-radius: 999px;
        padding: 0.8rem 1.5rem;
        color: #172033;
        background: #fff;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
        cursor: pointer;
        font: inherit;
        font-weight: 700;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    #example-button:hover,
    #example-button:focus-visible {
        transform: translateY(-2px);
        box-shadow: 0 9px 22px rgba(0, 0, 0, 0.4);
    }
`;
document.head.appendChild(pageStyles);

if (importedImage) {
    document.body.style.backgroundImage = `url("${importedImage.currentSrc || importedImage.src}")`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    importedImage.style.display = "none";
}

if (exampleButton && buttonMessage) {
    exampleButton.addEventListener("click", () => {
        window.location.href = "https://jonathanbassedas.github.io/halloween/";
    });
}
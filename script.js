const quotes = [
    {
        text: "Believe in yourself and all that you are.",
        author: "Christian D. Larson"
    },
    {
        text: "Success is not final, failure is not fatal.",
        author: "Winston Churchill"
    },
    {
        text: "Do what you can with all you have.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "Hard work beats talent when talent doesn't work hard.",
        author: "Tim Notke"
    }
];

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = `"${quotes[randomIndex].text}"`;
    document.getElementById("author").innerText = `- ${quotes[randomIndex].author}`;
}

window.onload = generateQuote;

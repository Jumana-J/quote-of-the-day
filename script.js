const quotes = [
    "Stay hungry, stay foolish. - Steve Jobs",
    "Talk is cheap. Show me the code. - Linus Torvalds",
    "Programs must be written for people to read. - Harold Abelson",
    "Code never lies, comments sometimes do. - Ron Jeffries"

];

function newQuote(){
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
}
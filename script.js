// Array of fallback quotes (in case API fails)
const fallbackQuotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
    { text: "The best way to predict the future is to create it.", author: "Peter Drucker" }
];

// DOM elements
const quoteElement = document.getElementById('quote');
const authorElement = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote-btn');
const copyBtn = document.getElementById('copy-btn');
const shareBtn = document.getElementById('share-btn');

// Store fetched quotes
let quotes = [];

// Fetch quotes from API or use fallback
async function fetchQuotes() {
    try {
        const response = await fetch('https://type.fit/api/quotes');
        quotes = await response.json();
    } catch (error) {
        console.error('Failed to fetch quotes from API, using fallback:', error);
        quotes = fallbackQuotes;
    }
}

// Generate a random quote
function generateQuote() {
    // Fade out current quote
    quoteElement.classList.remove('fade-in');
    authorElement.classList.remove('fade-in');
    quoteElement.classList.add('fade-out');
    authorElement.classList.add('fade-out');

    setTimeout(() => {
        // Pick a random quote
        const randomIndex = Math.floor(Math.random() * quotes.length);
        const quote = quotes[randomIndex];

        // Update DOM
        quoteElement.textContent = `"${quote.text}"`;
        authorElement.textContent = `— ${quote.author || 'Unknown'}`;

        // Change background color randomly
        changeBackgroundColor();

        // Fade in new quote
        quoteElement.classList.remove('fade-out');
        authorElement.classList.remove('fade-out');
        quoteElement.classList.add('fade-in');
        authorElement.classList.add('fade-in');
    }, 500); // Match the transition duration
}

// Change background color randomly
function changeBackgroundColor() {
    const colors = ['#f8f9fa', '#e9ecef', '#dee2e6', '#ced4da', '#adb5bd', '#6c757d', '#495057', '#343a40'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}

// Copy quote to clipboard
function copyQuote() {
    const quoteText = `${quoteElement.textContent} ${authorElement.textContent}`;
    navigator.clipboard.writeText(quoteText).then(() => {
        alert('Quote copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Failed to copy quote.');
    });
}

// Share on Twitter
function shareOnTwitter() {
    const quoteText = `${quoteElement.textContent} ${authorElement.textContent}`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(quoteText)}`;
    window.open(twitterUrl, '_blank');
}

// Event listeners
newQuoteBtn.addEventListener('click', generateQuote);
copyBtn.addEventListener('click', copyQuote);
shareBtn.addEventListener('click', shareOnTwitter);

// Initialize: Fetch quotes and display the first one
fetchQuotes().then(() => {
    generateQuote(); // Load initial quote
});

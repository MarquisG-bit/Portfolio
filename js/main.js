// Quote of the Day
function loadQuote() {
    fetch('https://yurippe.vercel.app/api/quotes?show=code geass&random=1')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            document.getElementById('quote').innerText = `"${data[0].quote}" - ${data[0].character}`;
        })
        .catch(error => {
            console.error('Error fetching quote:', error);
            document.getElementById('quote').innerText = "Could not load quote.";
        });
    }
// Slideshow
const images = [
  'images/download.gif',
  'images/download.jpg',
  'images/IMG_1468.JPG',
];
// Project Images
const projectImages = [
    'images/Screenshot 2025-09-03 221048.png',
    'images/Screenshot 2025-09-03 221941.png',
    'images/Screenshot 2025-09-03 222026.png',
];
let current = 0;
function showSlide() {
  const img = document.getElementById('slide-img');
  img.src = images[current];
  current = (current + 1) % images.length;
}
setInterval(showSlide, 3000);
window.onload = function() {
  loadQuote();
  showSlide();
};

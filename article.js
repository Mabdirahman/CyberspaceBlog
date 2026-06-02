const progressBar = document.querySelector("#readingProgress");
const year = document.querySelector("#year");

function updateReadingProgress() {
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = pageHeight > 0 ? (window.scrollY / pageHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}

year.textContent = new Date().getFullYear();
window.addEventListener("scroll", updateReadingProgress);
updateReadingProgress();
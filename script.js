const posts = [
  {
    title: "All Things Social Engineering",
    date: "2026-04-08",
    readTime: "8 min read",
    excerpt:
      "Learn about social engineering with me. This unique aspect of cybersecurity plays a crucial role in the security of information.",
    tags: ["phishing", "incident response"],
    url: "articleSE.html",
    image: "images/phish.jpg"
  },
  {
    title: "Building a Useful Home Lab for Detection Work",
    date: "2026-03-01",
    readTime: "6 min read",
    excerpt:
      "A simple lab layout for testing logs, endpoint telemetry, network captures, and security tooling without unnecessary complexity.",
    tags: ["homelab", "detection"],
    url: "articleHomeLab.html",
    image: "images/terminal.png"
  },
  {
    title: "GoPhish Introduction",
    date: "2026-02-24",
    readTime: "5 min read",
    excerpt:
      "A tool built for phishing campaigns. Learn all about GoPhish.",
    tags: ["identity", "logs"],
    url: "articleGoPhish.html",
    image: "images/gophis.png"
  }

  {
    title: "GoPhish Introduction",
    date: "2026-02-24",
    readTime: "5 min read",
    excerpt:
      "A tool built for phishing campaigns. Learn all about GoPhish.",
    tags: ["identity", "logs"],
    url: "articleGoPhish.html",
    image: "images/gophis.png"
  }
];

const postsContainer = document.querySelector("#postsContainer");
const tagList = document.querySelector("#tagList");
const searchInput = document.querySelector("#searchInput");
const postCount = document.querySelector("#postCount");
const year = document.querySelector("#year");
const progressBar = document.querySelector("#progressBar");

let selectedTag = "All";

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${dateString}T00:00:00`));
}

function getAllTags() {
  const tags = posts.flatMap((post) => post.tags);
  return ["All", ...new Set(tags)].sort((a, b) => {
    if (a === "All") return -1;
    if (b === "All") return 1;
    return a.localeCompare(b);
  });
}

function createTagButtons() {
  if (!tagList) {
    return;
  }

  tagList.innerHTML = getAllTags()
    .map(
      (tag) => `
        <button class="tag-button ${tag === selectedTag ? "active" : ""}" type="button" data-tag="${tag}">
          ${tag}
        </button>
      `
    )
    .join("");
}

function postMatchesSearch(post, searchTerm) {
  const searchableText = `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLowerCase();
  return searchableText.includes(searchTerm.toLowerCase());
}

function getFilteredPosts() {
  const searchTerm = searchInput.value.trim();

  return posts.filter((post) => {
    const matchesTag = selectedTag === "All" || post.tags.includes(selectedTag);
    const matchesSearch = searchTerm === "" || postMatchesSearch(post, searchTerm);
    return matchesTag && matchesSearch;
  });
}

function renderPosts() {
  if (!postsContainer || !postCount || !searchInput) {
    return;
  }

  const filteredPosts = getFilteredPosts();

  postCount.textContent = `${filteredPosts.length} ${filteredPosts.length === 1 ? "article" : "articles"}`;

  if (filteredPosts.length === 0) {
    postsContainer.innerHTML = `<div class="empty-state">No articles found. Try another search or tag.</div>`;
    return;
  }

postsContainer.innerHTML = filteredPosts
  .map(
    (post) => `
      <article class="post-card">
        <img class="post-thumb" src="${post.image}" alt="${post.title}">
        <div>
          <div class="post-meta">
            <time datetime="${post.date}">${formatDate(post.date)}</time>
            <span> / ${post.readTime}</span>
          </div>
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
          <a class="read-more" href="${post.url}" aria-label="Read ${post.title}">
            Read article
            <span aria-hidden="true">-&gt;</span>
          </a>
          <div class="post-tags" aria-label="Article tags">
            ${post.tags.map((tag) => `<span class="post-tag">${tag}</span>`).join("")}
          </div>
        </div>
      </article>
    `
  )
  .join("");
}

function updateProgress() {
  if (!progressBar) {
    return;
  }

  const scrollTop = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}

if (tagList) {
  tagList.addEventListener("click", (event) => {
    const button = event.target.closest(".tag-button");

    if (!button) {
      return;
    }

    selectedTag = button.dataset.tag;
    createTagButtons();
    renderPosts();
  });
}

if (searchInput) {
  searchInput.addEventListener("input", renderPosts);
}

window.addEventListener("scroll", updateProgress);

if (year) {
  year.textContent = new Date().getFullYear();
}

createTagButtons();
renderPosts();
updateProgress();
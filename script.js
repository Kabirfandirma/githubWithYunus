function showPage(pageId) {
  const pages = document.querySelectorAll(".page");

  pages.forEach((page) => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");
}

function startClass() {
  alert("Welcome to GitHub Class with Yunus 🚀 Let's start learning!");
}

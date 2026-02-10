(() => {
  const container = document.getElementById("article");
  if (!container) {
    return;
  }

  const showMessage = (message) => {
    container.textContent = message;
  };

  const params = new URLSearchParams(window.location.search);
  const rawId = params.get("id");
  const articleId = rawId ? rawId.trim() : "";

  if (!articleId) {
    showMessage("Please provide an article id, for example ?id=sample.");
    return;
  }

  if (!/^[a-z0-9_-]+$/i.test(articleId)) {
    showMessage("The requested article id is not valid.");
    return;
  }

  if (!window.marked || typeof window.marked.parse !== "function") {
    showMessage("Markdown rendering is not available right now.");
    return;
  }

  const articleUrl = `/static/articles/${encodeURIComponent(articleId)}.md`;

  fetch(articleUrl)
    .then((response) => {
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("not-found");
        }
        throw new Error("fetch-failed");
      }
      return response.text();
    })
    .then((markdown) => {
      container.innerHTML = window.marked.parse(markdown);
    })
    .catch((error) => {
      if (error.message === "not-found") {
        showMessage("Sorry, that article could not be found.");
        return;
      }
      showMessage("We could not load this article. Please try again soon.");
    });
})();

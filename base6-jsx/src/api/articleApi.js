const BASE_URL = "http://localhost:3000/api/articles";

export async function fetchArticles() {
  const res = await fetch(BASE_URL);
  return res.json();
}

export async function addArticle(article) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(article),
  });
  return res.json();
}

export async function deleteArticle(id) {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
}

export async function likeArticle(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "PATCH" });
  return res.json();
}

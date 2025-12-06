
import { articleData } from "./article-mock.js"

// 模拟异步延迟
function simulateDelay(result) {
  return new Promise(resolve => setTimeout(() => resolve(result), 300));
}

export function fetchArticles() {
  return simulateDelay([...articleData]);
}

export function addArticle(article) {
  articleData.push(article);
  return simulateDelay();
}

export function deleteArticle(id) {
  articleData = articleData.filter(a => a.id !== id);
  return simulateDelay();
}

export function likeArticle(id) {
  const found = articleData.find(a => a.id === id);
  if (found) found.likes++;
  return simulateDelay();
}

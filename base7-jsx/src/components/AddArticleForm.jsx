
/** @jsx createVNode */
import { createVNode } from "../core/vdom.js";

export default function AddArticleForm(props) {
  const onclik = () => {
        const input = document.getElementById("articleInput");
        const title = input.value.trim();
        if (title) {
          props.onSubmit({ id: Date.now(), title, likes: 0 });
          input.value = "";
        }
    };
  return (
    <div>
      <input id="articleInput" placeholder="输入文章标题" />
      <button id="addArticleBtn" onClick={onclik}>添加文章</button>
    </div>
  );
}



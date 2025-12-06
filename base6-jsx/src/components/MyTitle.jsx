
// ✅ 另一个组件 MyTitle
// // 自动运行createVNode生成vnode

import { createVNode } from "../core/vdom.js";
/** @jsx createVNode */

export default function MyTitle(props) {
  return <h1 class="title">{props.text}</h1>;
}


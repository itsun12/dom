// ✅ 另一个组件 MyList
// // 自动运行createVNode生成vnode

/** @jsx createVNode */
import { createVNode } from "../core/vdom.js";

export default function MyList(props) {
  return (
    <ul>
      {props.items.map(item => <li>{item}</li>)}
    </ul>
  );
}


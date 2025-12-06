
//自动运行createVNode生成vnode

/** @jsx createVNode */
import { createVNode } from "../core/vdom.js";

export default function CardItem(props) {
  return <li>{props.children}</li>
}
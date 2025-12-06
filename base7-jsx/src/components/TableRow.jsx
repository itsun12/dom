//自动运行createVNode生成vnode

/** @jsx createVNode */
import { createVNode } from "../core/vdom.js";

export default function TableRow(props) {
      return <tr>{props.children}</tr>;
    }
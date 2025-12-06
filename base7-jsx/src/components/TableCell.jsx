
//自动运行createVNode生成vnode

/** @jsx createVNode */
import { createVNode } from "../core/vdom.js";

export default function TableCell(props) {
      return <td>{props.children}</td>;
    }
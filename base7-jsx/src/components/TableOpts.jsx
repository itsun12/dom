
//自动运行createVNode生成vnode

/** @jsx createVNode */
import { createVNode } from "../core/vdom.js";

export default function TableOpts(props) {
      return <button onClick={props.onclick}>{props.children}</button>
    }
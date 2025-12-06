
//自动运行createVNode生成vnode

/** @jsx createVNode */
import { createVNode } from "../core/vdom.js";

export default function ArticleItem(props) {
  // console.log(props);
      return (
        <div>
          <strong>{props.title}</strong> 👍 {props.likes}
          <button onClick={props.onLike}>点赞</button>
          <button onClick={props.onDelete}>删除</button>
        </div>
      );
        
    }

/** @jsx createVNode */

import MyTitle from "./MyTitle.jsx";
import MyList from "./MyList.jsx";
import { createVNode, patch } from "./vdom.js";

const root = document.getElementById("appRoot");

// 初始虚拟节点：使用自定义组件
let oldVNode = (
    <div id="app">
    <MyTitle text="欢迎访问！YYY" />
    <MyList items={["学习 HTML", "学习 CSS", "学习 JavaScript"]} />
    <button style="color:green" onClick={update}>更新内容</button>
    </div>
);

// console.log(oldVNode);
// 初次挂载用 patch，记录 el
oldVNode = patch(null, oldVNode, root);


function update() {
    const newVNode = (
    <div id="app">
        <MyTitle text="欢迎回来！XXX" />
        <MyList items={["学习 React", "学习 Hook", "🚀 加油！"]} />
        <button style="color:red" onClick={update}>再次更新</button>
    </div>
    );

    oldVNode = patch(oldVNode, newVNode, root);
}

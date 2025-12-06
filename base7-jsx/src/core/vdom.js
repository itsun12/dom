// <!-- ✅ 虚拟 DOM 核心实现 -->

//   <!-- 
//   JSX 标签类型说明：

//   JSX 中标签一共分为两类：

//   1. 原生标签（HTML 标签）：
//      例如：<div>、<button>、<ul> 等，编译后转为：
//      createVNode("div", props, children)

//   2. 自定义组件（函数组件）：
//      例如：<MyComponent />，编译后转为：
//      createVNode(MyComponent, props)
//      然后在 createElement/pach 中需要执行 MyComponent(props) 来获得实际渲染的 vnode

//   📌 注意：
//      自定义组件自身不对应 DOM 元素，它只是一个逻辑包装，其最终渲染结果由函数返回的 vnode 决定。
//      所以它的 vnode.el 等于它展开后的子 vnode.el（实际的 DOM 元素）
// -->


//  <!--  
//     函数组件渲染过程：
//     1. JSX: <MyTitle text="x" />
    
//     2. createVNode(tag = MyTitle, props = { text: "x" })

//     3. createElement:
//     → 检查 tag 是否是 function → 执行组件函数
//     → 得到子 vnode → 递归 createElement

//     4. patch:
//     → 检查 tag 是否是 function → 执行函数 → 拿到 newSubVNode
//     → patch(oldSubVNode, newSubVNode, container)
//    -->

// 创建虚拟节点（JSX 编译后的函数）
// export function createVNode(tag, props, ...children) {
//     return {
//     tag,
//     props: props || {},
//     children: children.flat(), // 支持嵌套 children
//     el: null
//     };
// }

import {FiberNode, setCurrentFiber} from "./state.js"

// 创建虚拟节点（JSX 编译后的函数），对标react将children放入props中
export function createVNode(tag, props, ...children) {
  const finalProps = props ? { ...props } : {};

  if (children.length === 1) {
    finalProps.children = children[0];
  } else if (children.length > 1) {
    finalProps.children = children;
  }

  return {
    tag,
    props: finalProps,
    children: children.flat(),
    el: null
  };
}


    // 将虚拟节点变为真实 DOM
export function createElement(vnode, container) {
    // console.log(vnode);
    if (typeof vnode === "string") {
    const textNode = document.createTextNode(vnode);
    return textNode;
    }


    // ✅ 支持自定义组件函数：tag 是函数 → 执行组件函数生成新的 vnode
    if (typeof vnode.tag === "function") {
        // console.log(vnode.tag);
        const props = vnode.props || {};
        // const subVNode = vnode.tag(props);  // 运行函数组件
        // const el = createElement(subVNode);             // 递归生成其 DOM
        // vnode.el = el;

        // ✅ 包装成 fiber 节点并执行 render
        const fiber = new FiberNode(vnode.tag, vnode.props, container);
        setCurrentFiber(fiber);           // ✅ 设置当前组件上下文
        fiber.stateIndex = 0;
        const newVNode = fiber.component(fiber.props);
        setCurrentFiber(null);           // ✅ 清除上下文

        fiber.oldVNode = patch(null, newVNode, container);  // ✅ container 是由父组件递归提供
        vnode.el = fiber.oldVNode.el;
        return vnode.el;
    }


    // ✅ 普通 HTML 元素
    const el = document.createElement(vnode.tag, container);


    //设置属性、事件
    for (const key in vnode.props) {
    const value = vnode.props[key];
    if (key.startsWith("on") && typeof value === "function") {
        const event = key.slice(2).toLowerCase();
        el.addEventListener(event, value);
    } else {
        el.setAttribute(key, value);
    }
    }

    // 递归挂载子节点
    vnode.children?.forEach(child => {
        // console.log(child)
        el.appendChild(createElement(child, el));
    });

    vnode.el = el;
    return el;
}

export function patch(oldVNode, newVNode, container) {
    // console.log(container)
    if (!oldVNode) {
    // 1️⃣ 初次挂载
        const el = createElement(newVNode, container);
        container.appendChild(el);
        newVNode.el = el;
        return newVNode;
    }

    if (!newVNode) {
    // 2️⃣ 删除节点
    container.removeChild(oldVNode.el);
    return null;
    }

    // ✅ 函数组件：执行拿到内部 vnode，然后 patch
    if (typeof newVNode.tag === "function" && typeof newVNode.tag === "function") {
    const oldSub = oldVNode;
    const newSub = newVNode.tag(newVNode.props || {});

    const patchedSub = patch(oldSub, newSub, container);
    newVNode.el = patchedSub.el;
    return newVNode;
    }

    if (oldVNode.tag !== newVNode.tag) {
    // 3️⃣ 标签不同 → 替换整个节点
    const newEl = createElement(newVNode, container);
    container.replaceChild(newEl, oldVNode.el);
    newVNode.el = newEl;
    return newVNode;
    }

    // 4️⃣ 标签相同 → 更新属性 + 子节点
    const el = oldVNode.el;
    newVNode.el = el;

    // 4-1: 属性对比更新
    const oldProps = oldVNode.props || {};
    const newProps = newVNode.props || {};


    //添加响应事件patch逻辑
    // 更新属性
    for (const key in newProps) {
    if (newProps[key] !== oldProps[key]) {
        if (key.startsWith("on")) {
        el.removeEventListener(key.slice(2).toLowerCase(), oldProps[key]);
        el.addEventListener(key.slice(2).toLowerCase(), newProps[key]);
        } else {
        el.setAttribute(key, newProps[key]);
        }
    }
    }

    // 删除旧属性
    for (const key in oldProps) {
    if (!(key in newProps)) {
        if (key.startsWith("on")) {
        el.removeEventListener(key.slice(2).toLowerCase(), oldProps[key]);
        } else {
        el.removeAttribute(key);
        }
    }
    }

    // 4-2: 更新子节点（仅支持纯文本或一维数组）
    const oldChildren = oldVNode.children || [];
    const newChildren = newVNode.children || [];

    if (
    typeof newChildren[0] === "string" ||
    typeof oldChildren[0] === "string"
    ) {
    el.textContent = newChildren.join("");
    } else {
    const max = Math.max(oldChildren.length, newChildren.length);
    for (let i = 0; i < max; i++) {
        patch(oldChildren[i], newChildren[i], el);
    }
    }

    return newVNode;
}

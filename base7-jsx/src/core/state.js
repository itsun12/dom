// JSX 写法 → 调用 createVNode(fnComponent)

// createElement 识别到函数组件 → 创建 FiberNode，执行 .render()

// FiberNode.render() → 调用组件函数 → 可以用 useState

// useState() 使用当前 fiber 存取状态

// setState() → 自动触发 fiber.render() → 调用 patch 更新组件

import {patch} from "./vdom.js"

let currentFiber = null;

export function setCurrentFiber(fiber) {
  currentFiber = fiber;
}
export function clearCurrentFiber() {
  currentFiber = null;
}

//多组件状态管理，每个组件都有一个state，且实现当前更新组件的局部渲染
export class FiberNode {
  constructor(component, props, container) {
    this.component = component;
    this.props = props || {};
    this.state = [];
    this.stateIndex = 0;
    this.oldVNode = null;
    this.container = container;
  }

  render(container) {
    if (container) this.container = container;  // ✅ 缓存容器

    currentFiber = this;
    this.stateIndex = 0;
    const newVNode = this.component(this.props);
    currentFiber = null;

    this.oldVNode = patch(this.oldVNode, newVNode, this.container);
  }
}

export function useState(initialValue) {
  const fiber = currentFiber;
  const i = fiber.stateIndex;

  if (fiber.state[i] === undefined) {
    fiber.state[i] = initialValue;
  }

  const get = () => fiber.state[i];
  const set = (newVal) => {
    fiber.state[i] = newVal;
    fiber.render(); // ✅ 只重新渲染这个组件
  };

  fiber.stateIndex++;
  return [get, set];
}



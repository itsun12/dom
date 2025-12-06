
/** @jsx createVNode */

import { createVNode } from "./core/vdom.js";
import { FiberNode } from "./core/state.js";

import {ArticleListComponent} from "./components/ArticleListComponent.jsx";
import {UserTableComponent} from "./components/UserTableComponent.jsx";

const root = document.getElementById("appRoot");

function App() {
  return (
    <div>
      <h1>我的博客系统</h1>
      <ArticleListComponent />
      <UserTableComponent />
    </div>
  );
}

const appFiber = new FiberNode(App);
appFiber.render(root);

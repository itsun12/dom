
/** @jsx createVNode */
import { createVNode } from "../core/vdom.js";

export default function AddUserForm(props) {
  const onclik = () => {
          const name = document.getElementById("userNameInput").value.trim();
          const email = document.getElementById("userEmailInput").value.trim();
          if (name && email) {
            props.onSubmit({ id: Date.now(), name, email });
          }
        };

  return (
    <div>
     <input id="userNameInput" placeholder="姓名" />
      <input id="userEmailInput" placeholder="邮箱" />
      <button id="submitUserBtn" onClick={onclik}>添加用户</button>
    </div>
  );
}

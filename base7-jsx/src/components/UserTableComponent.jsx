
//自动运行createVNode生成vnode

/** @jsx createVNode */
import { createVNode } from "../core/vdom.js";
import {useState} from "../core/state.js"

import TableRow from "./TableRow.jsx"
import TableCell from "./TableCell.jsx"
import AddUserForm from "./AddUserForm.jsx"
import TableOpts from "./TableOpts.jsx"


export function UserTableComponent() {
      const users = [
        { id: 1, name: "张三", email: "zhang@example.com" },
        { id: 2, name: "李四", email: "li@example.com" }
      ];

      const [getUsers, setUsers] = useState(users);

      const onDelete = (i) => {
        console.log(i);
        const list = [...getUsers()];
        list.splice(i, 1);
        setUsers(list);
      };

      return (
        <div>
          <AddUserForm onSubmit={(user) => {
            console.log("AddUserForm");
            setUsers([...getUsers(), user]);
          }}/>
          <table>
            <thead><tr><th>姓名</th><th>邮箱</th><th>操作</th></tr></thead>
            <tbody>{
              getUsers().map((u, i)=>
                <TableRow>
                  <TableCell>{u.name}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>
                    <TableOpts onclick={() => onDelete(i)}>删除</TableOpts>
                    <TableOpts>修改</TableOpts>
                  </TableCell>
                </TableRow>
              )
              }</tbody>
          </table>
        </div>
      );
    }
//自动运行createVNode生成vnode

/** @jsx createVNode */
import { createVNode } from "../core/vdom.js";


// import {AddArticleForm} from "./AddArticleForm.jsx"
import ArticleItem from "./aritcleItem.jsx"
import CardItem from "./CardItem.jsx"
import AddArticleForm from "./AddArticleForm.jsx"
import {useState} from "../core/state.js"

export function ArticleListComponent(props) {

    const aritcles = [
        { id: 1, title: "HTML 入门", likes: 0 },
        { id: 2, title: "Node.js 基础", likes: 0 }
      ];

      const [getArticles, setArticles] = useState(aritcles);
      // const [getArticles, setArticles] = useState(props.datas);

      return (
        <div>
          <AddArticleForm onSubmit={(article) => {
            console.log("AddArticleForm");
            setArticles([...getArticles(), article]);
          }}/>
          <ul>
            {getArticles().map((a, i) => 
            <CardItem>
                <ArticleItem 
                title={a.title}
                likes={a.likes.toString()}
                onLike={() => {
                  const list = [...getArticles()];
                  list[i].likes++;
                  setArticles(list);
                }} 
                onDelete={() => {
                  const list = [...getArticles()];
                  list.splice(i, 1);
                  setArticles(list);
              }}
              />
            </CardItem>
                
            )}
          </ul>
        </div>
        
      );
 }
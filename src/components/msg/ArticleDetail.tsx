import { useParams, Link } from "react-router-dom";
import { articles } from "../../data/for_ArticalCard"; // 引入你的数据源

import styles from "./msgD.module.css"; // 引入 CSS 模块

// ArticleCard卡片点击后跳转路由，根据main中路由配置就来到了这个组件
export default function ArticleDetail() {
  // 1. 从 URL 中拿到文章的 id (比如访问 /article/1，就拿到 "1")
  const { id } = useParams();

  // 3. 根据 id 找到对应的文章数据
  const currentArticle = articles.find((a) => a.id === Number(id));

  // 4. 使用 fetch 请求 public 文件夹下的 txt 文件
  // fetch 不能请求本地的相对路径，必须请求 public 里的绝对路径。

  if (!currentArticle) return <h2>找不到这篇文章</h2>;

  return (
    <div className={styles.articleDetail}>
      <h1>{currentArticle.title}</h1>
      <p>作者：{currentArticle.author}</p>

      <hr />

      {/* 5. 渲染 txt 内容。如果 txt 里有换行，需要在 css 里加上 white-space: pre-wrap; */}
      <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.8" }}>
        {currentArticle.content}
      </div>
    </div>
  );
}

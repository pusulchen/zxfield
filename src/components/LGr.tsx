import { articles } from "../data/for_ArticalCard";
import lgr from "./lgr.module.css";
import ArticleCard from "./msg/ArticleCard";
import './msg/msg.css'
function LGr() {
    return (
        <div className={lgr.box}>
            {/* this area is lgr */}
            {articles.map((article, index) => (
                // 把 articles 数组里的每一项，拆开全部塞给 ArticleCard 组件，并且给它们贴上
                // 一个唯一的身份证（id 优先，没有就用索引），最后渲染到页面上。
                <div key={article.id ?? index} className="msg">
                    <ArticleCard {...article} />
                </div>
                // <ArticleCard {...article} key={article.id ?? index} />

            ))}
        </div>
    );
}
export default LGr;
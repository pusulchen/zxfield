// ArticleCard.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
// import img from "../../assets/plant/planet_3.png";
// 1. 批量导入 assets/plant 目录下所有符合 planet_*.png 格式的图片
// eager: true 表示同步加载，import: 'default' 表示直接拿到图片的 URL 路径
const planetImages = import.meta.glob("../../assets/plant/planet_*.png", {
  eager: true,
  import: "default"
}) as Record<string, string>;

// 获取所有图片的路径数组
const imagePaths = Object.values(planetImages);

// 随机抽取一张：Math.random() 生成 0~1，乘以数组长度后向下取整
const randomIndex = Math.floor(Math.random() * imagePaths.length);
const randomImg = imagePaths[randomIndex];
// 定义接收的数据类型
type ArticleProps = {
  id: number;
  title: string;
  author: string;
  content: string;
  filePath: string;

  summary: string; // 新增摘要字段
};

export default function ArticleCard({
  id,
  title,
  author,
  summary,
}: ArticleProps) {
  // 👇 把随机逻辑写在组件内部，并用 useState 锁住
  const [randomImg] = useState(() => {
    const randomIndex = Math.floor(Math.random() * imagePaths.length);
    return imagePaths[randomIndex];
  });
  return (
    <Link to={`/article/${id}`} className="card-link">
      {/* 整个卡片点击跳转 */}
      {/* 左边浅黄色区域 */}
      <div className="left-yellow-box">
        <div className="left-yellow-box-content">
          <h5
            style={{
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              overflow: "hidden",
            }}
          >
            {title}
          </h5>
          <p>author{author}</p>
        </div>
        <div className="left-yellow-box-image">
          <img src={randomImg} alt="" />
        </div>
      </div>
      {/* 右边白色区域 */}
      <div className="right-white-box">
        <p>{summary}</p>
      </div>
    </Link>
  );
}

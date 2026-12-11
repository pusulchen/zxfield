// src/data.ts

// 1. 自动扫描 public/articles 文件夹下所有的 .txt 文件（这里写 public 目录下的相对路径）
// 注意：public 目录下的文件无法直接import，但 Vite 提供了 import.meta.glob 用于 src 目录
export type Article = {
    id: number;
    title: string;
    author: string;
    content: string;
    filePath: string;

    summary: string; // 新增摘要字段
};
// const author = "fun";


// 自动匹配 src/data/articles 下的所有 txt 文件
// const textModules = import.meta.glob('../data/articles/*.txt', { query: '?raw', import: 'default', eager: true });

// const articles: Article[] = Object.keys(textModules).map((path, index) => {
//     // 从路径中提取文件名作为 id 和 title（比如 "../articles/01.txt" -> "01"）
//     const fileName = path.split('/').pop()?.replace('.txt', '') || `文章${index + 1}`;
//     const content = textModules[path] as string;

//     return {
//         id: index + 1,
//         title: fileName, // 或者你可以自己解析 txt 的第一行作为标题
//         author: "fun",
//         content: content.slice(0, 15) + "...", // 截取前 15 个字作为摘要
//         filePath: path,
//     };
// });

// 假设这是你生成数据的代码 长这样： {"../data/articles/01.txt": "01 组件复用\n你需要把...", }// 键：文件路径，值：文件内容
const textModules = import.meta.glob('../data/articles/*.txt', { query: '?raw', import: 'default', eager: true });

// 这里的 index 是回调函数的第二个参数（正在处理的元素在数组中的索引），不是 map 的
// Object.keys(textModules) 把这几个路径（键名）全部抽出来，变成一个标准的数组
const articles: Article[] = Object.keys(textModules).map((path, index) => {
    // 从路径中提取文件名作为 id 和 title（比如 "../articles/01.txt" -> "01"）

    const fileName = path.split('/').pop()?.replace('.txt', '') || `文章${index + 1}`;
    const rawContent = (textModules[path] as string) || "";

    // 👇 提取第一行作为标题，剩下的作为正文
    const lines = rawContent.split('\n');
    // const firstLineTitle = lines[0]?.replace(/^0\d\s*/, '') || fileName; // 比如去掉 "01 "
    // 匹配开头的所有数字和空格
    const firstLineTitle = lines[0]?.replace(/^\d+\s*/, '') || fileName;
    const fullContent = lines.slice(1).join('\n').trim(); // 完整的正文

    return {
        id: index + 1,
        title: firstLineTitle,
        author: "fun",
        // 👇 完整正文存起来
        content: fullContent,
        // 👇 截取前35个字作为摘要，单独存一个字段
        summary: fullContent.slice(0, 35) + "...",
        // summary: "nihao",
        filePath: path,
    };
});
export { articles };
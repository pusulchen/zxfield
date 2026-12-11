import { useEffect, useState } from "react";
import topGif from "../assets/arrowDown.gif";
import abc from "./top.module.css";

function Top() {
  // const zx = ["f", "i", "e", "l", "d"];
  const zx = "ZX field";
  function clickTopGif() {
    // alert("click");
    // 使用浏览器原生的 API 实现平滑滚动
    window.scrollTo({
      top: window.innerHeight, // 滚动到下一屏的高度
      behavior: "smooth", // 平滑滚动效果
    });
  }
  const [originZX, changeZX] = useState("");
  useEffect(() => {
    let isDeleting = false;
    let i = 0;
    const timer = setInterval(() => {
      // console.log('i:', i, 'isDeleting:', isDeleting);
      if (!isDeleting) {
        if (i < zx.length) {
          const char = zx[i];
          changeZX((prev) => (prev || "") + char);

          i++;
        } else {
          // 当输入完成后，开始删除
          isDeleting = true;
        }
      } else {
        if (i > 0) {
          // 按backspace键删除最后一个字符
          changeZX((prev) => (prev || "").slice(0, -1));
          i--;
        } else {
          // i = 0;
          isDeleting = !isDeleting;
        }
      }
    }, 300);
    // 返回执行结果不行，给返回函数本身可以
    // return clearInterval(timer)
    return () => clearInterval(timer);
  }, []);
  return (
    <div className={abc.top}>
      <h1>
        {originZX}
        {/* {zx.map((char, index) => (
                <span key={index}>{char}</span>
            ))} */}
      </h1>
      <img src={topGif} alt="" onClick={clickTopGif} />
    </div>
  );
}
export default Top;

// 项目根组件
// App.tsx -> main.tsx -> index.html
// 它被引入到main.tsx、渲染到index.html
import "./App.css";
import ListGroup from "./components/ListGroup";
import LGr from "./components/LGr";
import Ad from "./components/Ad";
import Top from "./components/Top";
import topVideo1 from "./assets/eye.mp4";
import topVideo2 from "./assets/break.mp4";
import { useState } from "react";

function App() {
  const [backScreen, setBackScreen] = useState(topVideo1);
  const sharkBackScreen = () => {
    console.log(
      "点击了，当前是：",
      backScreen === topVideo1 ? "topVideo1" : "topVideo2",
    );

    setBackScreen((prev) => {
      if (prev === topVideo1) {
        return topVideo2;
      } else {
        return topVideo1;
      }
    });
  };

  return (
    <>
      <video
        key={backScreen} //<video> 元素比较特殊，只改 src 很多时候不会真正切换视频 ← 加上这一行，最重要
        autoPlay
        loop
        muted
        playsInline
        className="top-video"
        onClick={sharkBackScreen}
        title={
          backScreen === topVideo2 ? "Author xuanfengbowen9/ins" : undefined
        }
      >
        {/* <!-- 这里的路径注意看下面第三步 --> */}
        <source src={backScreen} type="video/mp4" />
      </video>

      <Top />
      {/* <Mc /> */}

      <div className="App">
        <div className="App-left">
          <ListGroup />
          <LGr />
        </div>

        <div className="App-ad">
          <Ad />
        </div>
      </div>
    </>
  );
}
export default App;

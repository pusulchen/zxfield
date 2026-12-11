import { MouseEvent, useState } from "react";
import abc from "./lg.module.css";
import mp from "../assets/风车.gif";

function ListGroup() {
  let items = [`WindField`, `tree hole`, `wad of paper`, `Lab`];
  // 局部变量selectedIndex，react不知道其存在 —— 引入hook钩子useState
  // let selectedIndex = -1;
  // Hook 一种可以使用react内件功能的函数、即状态库，告诉react此组件可以有数据和状态，这些数据和状态随着事件而改变
  const [selectedIndex, setSelectedIndex] = useState(-1);

  // if (items.length === 0) {
  //   {
  //     <>
  //       <h1>List</h1>;<p>No item found</p>;
  //     </>;
  //   }
  // }

  // Event handler\事件处理器。event: MouseEvent 是TS类型注解
  const handleClick = (event: MouseEvent) => {
    // alert("you konw");

    console.log(event);
  };

  return (
    <div className={abc.box}>
      <div className={abc.avatar}>
        <img src={mp} title="zxfield" />
        <span>Embracing the WindField</span>
      </div>
      {/* {items.length === 0 ? <p>No item found</p> : null} */}
      {/* 逻辑 与&& (短路求值) 第一个真的，返回第二个 
      第一个假的，返回第一个、这里屏幕不呈现任何内容，null*/}
      {items.length === 0 && <p>No item found</p>}
      <ul className="list-group">
        {/* 关于map语法 ？
        const newArray = 原数组.map(function(当前元素, 当前索引, 原数组本身) {
          // 返回值会组成新的数组
        }); */}
        {items.map((item, _index) => (
          <li
            className={
              selectedIndex === _index
                ? `list-group-item active`
                : `list-group-item`
            }
            key={item}
            onClick={(e) => {
              setSelectedIndex(_index);
              handleClick(e);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ListGroup;

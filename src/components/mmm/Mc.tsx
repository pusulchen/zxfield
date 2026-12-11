// Mc.tsx 的代码
type McProps = {
  onUninstall: () => void;
};
import { useRef, useState } from "react";
import styles from "./mc.module.css";

type urlItem = {
  id: number;
  url: string;
};
export default function Mc({ onUninstall }: McProps) {
  const arr: urlItem[] = [
    { id: 1, url: "/song/zzz01.mp3" },
    { id: 2, url: "/song/zzz02.mp4" },
    { id: 3, url: "/song/zzz03.mp4" },
    { id: 4, url: "/song/whour.mp4" },
    { id: 6, url: "/song/onelove.mp4" },
    { id: 7, url: "/song/zzz07.mp4" },
    { id: 8, url: "/song/魔女の宅急便.mp4" },
    { id: 9, url: "/song/watashine.mp4" },
  ];
  const [listen, setListen] = useState<string | null>(null);
  let isTurn = false;
  const [i, setI] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const handleClick = () => {
    // 铁律：在 React 函数组件里，只要你还没重新渲染，你拿到的 i 永远是上一次点击时的旧值。
    // console.log('当前arr/id /i ', i, arr[i].id)
    // 原生音频有延迟，需要稍微等一下再播放新的源
    setTimeout(() => {
      audioRef.current?.play();
    }, 50);
    // 任何在 0 到 arr.length - 1 之间取随机索引的需求，永远只用这行代码
    let randomI = Math.floor(Math.random() * arr.length);
    // let randomI = Math.floor(Math.random() * 10 + 1) > 9 ? 0 : Math.floor(Math.random() * 10 + 1)
    // setI(prev => (prev + 1) % arr.length)
    setI(randomI);

    //!!!长按1.5s视口右侧出现一个 uninstall
  };

  return (
    <div className={styles.box} onClick={handleClick} onDoubleClick={onUninstall}>
      <audio
        src={arr[i].url}
        loop
        className={styles.hiddenAudio}
        ref={audioRef}
      ></audio>
    </div>
  );
}

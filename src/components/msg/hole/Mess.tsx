import { useState } from "react"

function Mess() {
    // let isMess = true
    let isMess = false
    let aaa = []
    const [a, setA] = useState(0)
    // Math.random() [0, 1) 0-1之间的随机数
    function mess() {
        setA(Math.floor(Math.random() * 10) + 1)
    }
    return (
        // 逻辑 && || ！ 与假或真
        !isMess && <div >
            <div >
                this is Mess
                <button onClick={mess}>click me {a}</button>
            </div>
        </div>
    )
}
export default Mess
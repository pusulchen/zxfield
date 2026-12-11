import { Link, Outlet } from 'react-router-dom'
import './msg.css'
function Message01() {
    return <div className={'msg'}>
        <div className={'box'}>
            <Link to='/msg01' style={{ textDecoration: 'none', color: 'inherit' }} >
                <div>
                    <h5>Hello,World</h5>
                    <p>this is message01</p>
                </div>
                qu msg01
            </Link>
            <Outlet />
            {/* <Outlet /> */}
            <button>no one can know it better than i do</button>

        </div>
    </div>
}
export default Message01


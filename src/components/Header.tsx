import "./Header.css"
import HomeButton from "./RouterButton"
import HomeContent from "./homePage/HomeContent";
import Trivals from "./trivals/MapPage";
import Album from "./album/Album";

const buttonDefines = [
    {name:"首页", key:1, path: "/", component: HomeContent, disabled:false},
    {name:"行程", key:2, path: "/trivals", component: Trivals, disabled:false},
    {name:"相册", key:3, path: "/album", component: Album, disabled:false},
    {name:"推荐", key:4, path: "/recommend", disabled:true},
    {name:"拔草", key:5, path: "/disrecommend", disabled:true},
]

// const history = useNavigate();
// const buttonClick = (path :string) => {
//     history(path)
// }


function Header({onNnavigate}){
    const handleClick = (msg) => {
        onNnavigate(msg)
    }
    return (
        <>
            <div className="header">
                <div className="logos">
                    <img src="https://lindafang.cyou/pic/0ff8614f46b88e5406f3ec1593e7d647.webp"></img>
                    <img src="https://lindafang.cyou/pic/984d92b0d3dc2174a4ac9b2727ae150c.webp"></img>
                </div>
                <div className="buttons">
                    {
                    buttonDefines.map((item:any) =>
                            <HomeButton name={item.name} onClick={()=>{handleClick(item.key)}} disabled={item.disabled}></HomeButton>
                        )
                    }
                </div>
            </div>
        </>
    )
}

export default Header
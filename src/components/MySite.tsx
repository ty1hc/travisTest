import { useState } from "react";
import Header from "./Header"
import HomeContent from "./homePage/HomeContent";
import Trivals from "./trivals/MapPage";
import Album from "./album/Album";
import "./MySite.css"

function MySite(){
    const [pageIndex, setPageIndex] = useState(3);
    
    let content;
    if (pageIndex == 1) {
        content = <HomeContent></HomeContent>
    } else if(pageIndex == 2){
        content = <Trivals></Trivals>
    } else if(pageIndex == 3){
        content = <Album></Album>
    } else{
        content = <HomeContent></HomeContent>
    }
        

    return (
        <>
            <Header onNnavigate = {setPageIndex}></Header>
            {content}
        </>
    )
}

export default MySite;
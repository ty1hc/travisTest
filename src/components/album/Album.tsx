import './Album.css'
import { useState } from 'react'

import ImageGallery from 'react-image-gallery'
import "react-image-gallery/styles/css/image-gallery.css";

// const images = [{original:"https://lindafang.cyou/pic/5062dfbb690727392609a7877b3a6335.jpeg"}]
const images = [
  [{
    original: "https://picsum.photos/id/1018/1000/600/",
    thumbnail: "https://picsum.photos/id/1018/250/150/",
  }],
  [{
    original: "https://picsum.photos/id/1015/1000/600/",
    thumbnail: "https://picsum.photos/id/1015/250/150/",
  }],
  [{
    original: "https://picsum.photos/id/1019/1000/600/",
    thumbnail: "https://picsum.photos/id/1019/250/150/",
  }],
];

function Album() {
    const [popImage, setPopImage] = useState(false)
    const togglePop = () => setPopImage(!popImage)
    const [popImgs, setPopImgs] = useState(images[0])
    const AlbumCell = ({ imgs, title, note }) => {
        return (
            <div className="album-cell" onClick={()=>{setPopImgs(imgs);togglePop()}}>
                <img src={imgs[0].thumbnail} alt={title} className="album-cover" />
                <h2>{title}</h2>
                <p>{note}</p>
            </div>
        );
    };
    const albums = images.map(imgsItem => (<AlbumCell imgs={imgsItem} title='tup' note='shuoming'></AlbumCell>))
    return (
        <>
            <div className="container">
                {albums}
            </div>

            <div className='pop-image' style={{visibility:popImage?'visible':'hidden'}} >
                {/* <img src="https://lindafang.cyou/pic/5062dfbb690727392609a7877b3a6335.jpeg" alt="" /> */}
                <ImageGallery items={popImgs}></ImageGallery>
                <button className='close-button' onClick={togglePop}>X</button>
            </div>
        </>
    )
}

export default Album
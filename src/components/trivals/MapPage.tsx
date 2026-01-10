import { Map,View } from "ol"
import TileLayer from "ol/layer/Tile";
import {Vector as VectorSource} from "ol/source"
import {Vector as VectorLayer} from "ol/layer"
import {Fill, Stroke, Style} from "ol/style";
import OSM from "ol/source/OSM";
import { transform } from "ol/proj";
import { useEffect, useRef } from "react"
import GeoJSON from "ol/format/GeoJSON"
import {fromLonLat} from 'ol/proj'
import "./MapPage.css"
import { XYZ } from "ol/source";

import { full,full_city,loc_pic } from "./FeatureSource";

function createProvinceStyle(feature) {
    const code:number = feature.get('adcode');
    const imageUrl = loc_pic[code] || ''
    if(imageUrl){
        const img = new Image();
        img.src = imageUrl;
        const cnv = document.createElement('canvas');
        const ctx = cnv.getContext('2d');
        cnv.width = 320;
        cnv.height = 320
        ctx?.drawImage(img,0,0,320,320)

        const pattern = ctx?.createPattern(cnv, 'repeat')
        return new Style({
            fill: new Fill({
                color:pattern
            }),
            stroke: new Stroke({
                color:'#11111190'
            })
        })
    } else {
        return new Style({
            fill: new Fill({
                color:"#3372a9"
            })
        })
    }
}

function MapPage(){
    const mapElement = useRef(0);

    const provinceLayer = new VectorLayer({
                    source: new VectorSource({
                        // url: "./zj.json",
                        url: full,
                        format: new GeoJSON()
                }),
                // style: createProvinceStyle,
                style: createProvinceStyle,
            })

    const cityLayer = new VectorLayer({
                    source: new VectorSource({
                        // url: "./zj.json",
                        url: full_city,
                        format: new GeoJSON()
                }),
                // style: createProvinceStyle,
                style: createProvinceStyle,
            })
    let map = null;
    useEffect(()=>{
        // const centerPos = transform([117.29, 31.85], 'EPSG:4326', 'EPSG:3857');
        map = new Map({
            view: new View({
                center: fromLonLat([106.278179,38.46637]),
                zoom: 4,
                maxZoom: 15,
                minZoom: 1
            }),
            layers:[
                // new TileLayer({
                //     // source: new OSM()
                //     source: new XYZ({
                //         url: `http://webrd01.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}`
                //     })
                // }),
                provinceLayer
                ,
                cityLayer
            ],
            target: mapElement.current
        });

                provinceLayer.setVisible(true)
                cityLayer.setVisible(false)

        map.getView().on('change:resolution', function(){
            const zoomLevel = map.getView().getZoom();
            const center = map.getView().getCenter();
            console.log('当前缩放级别：',zoomLevel)
            console.log('当前缩放级别：',center)
            if(zoomLevel <=8){
                provinceLayer.setVisible(true)
                cityLayer.setVisible(false)
            } else {
                provinceLayer.setVisible(false)
                cityLayer.setVisible(true)
            }
        })
    },[]);
    return(
        <div ref={mapElement} className="map-container"></div>
    )
}

export default MapPage
// import GoogleMapReact from 'google-map-react';
import { useEffect, useState, useRef } from 'react';
// import * as Papa from 'papaparse';
import "./meteorsmap.scss"

// import MapComponent from "../components/Map"
import DoubleSlider from '../components/DoubleSlider';

import meteorsBannerImage from '../assets/meteors_map_banner.jpg'
import Banner from '../components/Banner'

import React, { Suspense, lazy } from 'react';
const MapComponent = lazy(() => import('../components/MapComponent'));

// In render:
// import { getAllMeteors } from '../../../Backend/controllers/meteorctrl';


// async function getAllMeteors(){
//     try{
        
//         const response = await fetch('http://localhost:3010/api/meteors')
//         console.log(response)
//     }
//     catch(err){
//         console.log(err)
//     }
// }


    const markers = []
    let lesmeteors = []
function MeteorsMap(){

    const [mapMarkers,setMapMarkers] = useState([])
    const [meteorsCount,setMeteorsCount] = useState(0)
    const [colorByMass,setColorByMass] = useState(false)
    const [colorByYear,setColorByYear] = useState(true)
    const [sizeByMass,setSizeByMass] = useState(true)

    const [doubleSliderFromValue,setDoubleSliderFromValue] = useState(800)
    const [doubleSliderToValue,setDoubleSliderToValue] = useState(2025)

    const bannerDivClassName = "banner-div-meteors"



    async function getAllMeteors(){
        try{
            const response = await fetch('http://localhost:3010/api/meteors')
            const lesMeteors = await response.json()
            //  setMeteors(lesMeteors)
             lesmeteors = lesMeteors
            // console.log(meteors)

        }
        catch(err){
            console.log(err)
        }
    }

    async function makeAllMarkers(){
        await getAllMeteors()
        let tempMarkers = []
        for(let i = 1 ; i < lesmeteors.length ; i++)
        {
            if(lesmeteors[i].reclat != 0 && isNaN(lesmeteors[i].reclat) == false)
            {
                tempMarkers.push([lesmeteors[i].reclong,lesmeteors[i].reclat,
                lesmeteors[i].name,lesmeteors[i].year,lesmeteors[i].mass,
                lesmeteors[i].recclass,lesmeteors[i].fall])
            }
        }
        setMapMarkers(tempMarkers)
    }

    if(mapMarkers.length == 0)
    {
        makeAllMarkers()
    }

    function calcBannerHeight(){
        const width  = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
        return (width - 400) * (400 - 200) / (1920 - 400) + 200;
    }



    return(<div className='meteors-map-page'>
        <Banner src={meteorsBannerImage} text="Meteors map" height={calcBannerHeight()}/>
        <div className='meteors-map-intro-text-container'>
            <p>Carte créée à partir du dataset "meteorite landings" de la NASA : <a href="https://data.nasa.gov/dataset/meteorite-landings">https://data.nasa.gov/dataset/meteorite-landings</a></p>
            <p>Le dataset a été placé sur une base de donnée MongoDB pour être géré en backend par un serveur Express.</p>
            <p>Les 45716 météorites sont ensuite placées sur la carte MapTiler pour celles dont les coordonnées sont valides, soit 31962 points.</p>
        </div>
        <section className="section-meteorsmap">
        <div className='meteors-map-container'>
        {/* {mapMarkers.length > 0 ? <Map markers={mapMarkers} colorByMass={colorByMass} colorByYear={colorByYear} sizeByMass={sizeByMass} minYear={doubleSliderFromValue} maxYear={doubleSliderToValue} /> : <p>Loading map</p>} */}
            
            <Suspense fallback={<div>Loading map...</div>}>
                {/* {mapMarkers.length > 0 ? <MapComponent markers={mapMarkers} colorByMass={colorByMass} colorByYear={colorByYear} sizeByMass={sizeByMass} minYear={doubleSliderFromValue} maxYear={doubleSliderToValue} /> : <p>Loading map</p>} */}
            </Suspense>
            <div className='map-labels'>
                {colorByMass ? <div className='labels-colorbymass'>
                    <div className='xs-circle circle'></div>
                    <span>0g</span>
                    <div className='s-circle circle'></div>
                    <span>5kg</span>
                    <div className='m-circle circle'></div>
                    <span>50kg</span>
                    <div className='l-circle circle'></div>
                    <span>500kg</span>
                    <div className='xl-circle circle'></div>
                    <span>5000kg+</span>
                </div> : null }
                {colorByYear ? <div className='labels-colorbyyear'>
                    <div className='xs-year circle'></div>
                    <span>Unkown</span>
                    <div className='s-year circle'></div>
                    <span>1700</span>
                    <div className='m-year circle'></div>
                    <span>1850</span>
                    <div className='l-year circle'></div>
                    <span>2000</span>
                    <div className='xl-year circle'></div>
                    <span>2025</span>
                </div> : null }
            </div>
        </div>
        <div className='meteors-map-options-container'>
          <div>
            <label htmlFor="color-mass">Color by mass : </label>
            <label className="switch">
              <input name="color-mass" type="checkbox" checked={colorByMass} onChange={(e) => {setColorByMass(e.target.checked);if(e.target.checked){setColorByYear(false)}}} />
              <span className="slider-toggle"></span>
              <span className="onspan">on</span>
              <span className="offspan">off</span>
            </label>
          </div>
          <div>
            <label htmlFor="color-year">Color by year : </label>
            <label className="switch">
              <input name="color-year" type="checkbox" checked={colorByYear} onChange={(e) => {setColorByYear(e.target.checked); if(e.target.checked){setColorByMass(false)}}} />
              <span className="slider-toggle"></span>
              <span className="onspan">on</span>
              <span className="offspan">off</span>
            </label>
          </div>
          <div>
            <label htmlFor="size-mass">Size by mass : </label>
            <label className="switch">
              <input name="size-mass" type="checkbox" checked={sizeByMass} onChange={(e) => setSizeByMass(e.target.checked)} />
              <span className="slider-toggle"></span>
              <span className="onspan">on</span>
              <span className="offspan">off</span>
            </label>
          </div>
          <p>Filter by year : </p>
        <DoubleSlider initialFromValue={800} initialToValue={2025} minValue={800} maxValue={2025} setParentFromValue={setDoubleSliderFromValue} setParentToValue={setDoubleSliderToValue}/>
        </div>


        {/* <p>{meteors}</p> */}
    </section>
    {navigator.maxTouchPoints > 0 ?
    <div className="scrolldiv">
      <p>scroller</p>
    </div>
     : null}
    </div>)
}

export default MeteorsMap


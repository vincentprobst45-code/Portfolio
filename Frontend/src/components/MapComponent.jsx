import React, { useRef, useEffect } from 'react';
// import * as maptilersdk from '@maptiler/sdk';
import { Map, Popup, config } from '@maptiler/sdk';
import "@maptiler/sdk/dist/maptiler-sdk.css";
import './map.css';

export default function MapComponent(props) {
  const mapContainer = useRef(null);
  const lamap = useRef(null);
  const popup = useRef(null);
  const france = { lng: 2, lat: 46.1 };
  const zoom = 1;
  // maptilersdk.config.apiKey = 'GMZbj2Lx46pgaDWfF8um';
  config.apiKey = 'GMZbj2Lx46pgaDWfF8um';


  const {markers,colorByMass,colorByYear,sizeByMass,minYear,maxYear} = props

  // Update GeoJSON data when markers change
  useEffect(() => {
    if (!lamap.current || !lamap.current.getSource('meteors')) return;

    const geojson = {
      type: 'FeatureCollection',
      features: markers.filter(marker => marker[3] > minYear && marker[3] < maxYear || parseInt(marker[3]) == 0).map(marker => ({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [marker[0], marker[1]]
        },
        properties: {
          name: marker[2] || 'Unknown',
          year: parseInt(marker[3]) || 0,
          mass: parseFloat(marker[4]) || 0,
          coords: `lat : ${marker[1]} , lng : ${marker[0]}`,
          mclass: marker[5],
          found: marker[6]
        }
      }))
    };

    lamap.current.getSource('meteors').setData(geojson);
  }, [markers,minYear, maxYear]);

  // Update layer paint properties when visualization options change
  useEffect(() => {
    if (!lamap.current || !lamap.current.getLayer('meteors-points')) return;

    // Update circle color
    const colorExpression = colorByMass ? [
      'interpolate',
      ['linear'],
      ['get', 'mass'],
      0, '#00FF00',
      5000, '#FFFF00',
      50000, '#FFA500',
      500000, '#FF0000',
      5000000, '#9900ff',
    ] : colorByYear ? [
      'interpolate',
      ['linear'],
      ['get', 'year'],
      500, '#aaa',
      1700, '#0000FF',
      1850, '#00FFFF',
      2000, '#FF00FF',
      2025, '#FF0000'
    ] : '#FF0000';

    lamap.current.setPaintProperty('meteors-points', 'circle-color', colorExpression);

    // Update circle radius
    const radiusExpression = sizeByMass ? [
      'interpolate',
      ['linear'],
      ['get', 'mass'],
      0, 4,
      500000,10,
      2000000,15,
      10000000, 20,
      100000000,40
    ] : 6;

    lamap.current.setPaintProperty('meteors-points', 'circle-radius', radiusExpression);
  }, [colorByMass, colorByYear, sizeByMass]);


  useEffect(() => {
    if (lamap.current) return; // stops map from intializing more than once
    // map.current = new maptilersdk.Map({
    lamap.current = new Map({
      container: mapContainer.current,
      style: "base-v4",
      center: [france.lng, france.lat],
      zoom: zoom
    });

    
    lamap.current.on('load', () => {
      // Convert markers to GeoJSON format with all properties
      const geojson = {
        type: 'FeatureCollection',
        features: markers.filter(marker => marker[3] > minYear && marker[3] < maxYear || parseInt(marker[3]) == 0).map(marker => ({
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [marker[0], marker[1]]
          },
          properties: {
            name: marker[2] || 'Unknown',
            year: parseInt(marker[3]) || 0,
            mass: parseFloat(marker[4]) || 0,
            coords: `lat : ${marker[1]} , lng : ${marker[0]}`,
            mclass: marker[5],
            found: marker[6]
          }
        }))
      };

      // Add data source - much faster than DOM markers
      lamap.current.addSource('meteors', {
        type: 'geojson',
        data: geojson,
        cluster: false,  // Enable clustering
        clusterMaxZoom: 4,
        clusterRadius: 50
      });

      // Unclustered points layer
      lamap.current.addLayer({
        id: 'meteors-points',
        type: 'circle',
        source: 'meteors',
        filter: ['!', ['has', 'point_count']],
        paint: {
          // Priority: colorByMass > colorByYear > default
          'circle-color': colorByMass ? [
            'interpolate',
            ['linear'],
            ['get', 'mass'],
            0, '#00FF00',        // Green for mass close to 0
            5000, '#FFFF00',   // Yellow for medium mass
            50000, '#FFA500',
            500000, '#FF0000',
            5000000, '#9900ff',
          ] : colorByYear ? [
            'interpolate',
            ['linear'],
            ['get', 'year'],
            0, '#aaa',
            1700, '#0000FF',     // Blue for year close to 1700
            1850, '#00FFFF',     // Cyan for mid-1800s
            2000, '#FF00FF',     // Magenta for year 2000
            2025, '#FF0000'      // Red for year close to 2025
          ] : '#FF0000',
          // Size by mass: 4px (small) to 20px (large)
          'circle-radius': sizeByMass ? [
            'interpolate',
            ['linear'],
            ['get', 'mass'],
            0, 4,
            500000,10,
            2000000,15,
            10000000, 20,
            100000000,40
          ] : 6,
          'circle-stroke-width': 1,
          'circle-stroke-color': '#fff'
        }
      });

      // Cluster circles
      lamap.current.addLayer({
        id: 'clusters',
        type: 'circle',
        source: 'meteors',
        filter: ['has', 'point_count'],
        paint: {
          'circle-color': [
            'step', ['get', 'point_count'],
            '#51bbd6', 100,
            '#f1f075', 750,
            '#f28cb1'
          ],
          'circle-radius': [
            'step', ['get', 'point_count'],
            20, 100,
            30, 750,
            40
          ]
        }
      });

      // Cluster count labels
      lamap.current.addLayer({
        id: 'cluster-count',
        type: 'symbol',
        source: 'meteors',
        filter: ['has', 'point_count'],
        layout: {
          'text-field': '{point_count_abbreviated}',
          'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Bold'],
          'text-size': 12
        }
      });

      // Mouse enter event - show popup
      lamap.current.on('mouseenter', 'meteors-points', (e) => {
        lamap.current.getCanvas().style.cursor = 'pointer';
        
        const coordinates = e.features[0].geometry.coordinates.slice();
        const { name, year, mass, coords, mclass, found } = e.features[0].properties;
        // popup.current = new maptilersdk.Popup({
        popup.current = new Popup({
          closeButton: false,
          closeOnClick: false,
          maxWidth: '200px'
        })
          .setLngLat(coordinates)
          .setHTML(`
            <div style="font-family: Arial, sans-serif; padding: 8px; pointer-events:none;">
              <h3 style="margin: 0 0 8px 0; font-size: 14px; color: #333;">${name}</h3>
              <p style="margin: 4px 0; font-size: 12px;"><strong>Year:</strong> ${year}</p>
              <p style="margin: 4px 0; font-size: 12px;"><strong>Mass:</strong> ${mass.toLocaleString()}g</p>
              <p style="margin: 4px 0; font-size: 12px;"><strong>Coordinates:</strong> ${coords}</p>
              <p style="margin: 4px 0; font-size: 12px;"><strong>Class:</strong> ${mclass}</p>
              <p style="margin: 4px 0; font-size: 12px;"><strong>Fell/Found:</strong> ${found}</p>
            </div>
          `)
          .addTo(lamap.current);
      });

      // Mouse leave event - remove popup
      lamap.current.on('mouseleave', 'meteors-points', () => {
        lamap.current.getCanvas().style.cursor = '';
        if (popup.current) {
          popup.current.remove();
          popup.current = null;
        }
      });
    });


  }, [colorByMass, colorByYear, sizeByMass]);


  return (
    <div className="map-wrap">
      <div ref={mapContainer} className="map" />
    </div>
  );
}
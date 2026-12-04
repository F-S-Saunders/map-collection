var wms_layers = [];

var format_ne_10m_admin_0_countries_0 = new ol.format.GeoJSON();
var features_ne_10m_admin_0_countries_0 = format_ne_10m_admin_0_countries_0.readFeatures(json_ne_10m_admin_0_countries_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ne_10m_admin_0_countries_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ne_10m_admin_0_countries_0.addFeatures(features_ne_10m_admin_0_countries_0);
var lyr_ne_10m_admin_0_countries_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ne_10m_admin_0_countries_0, 
                style: style_ne_10m_admin_0_countries_0,
                popuplayertitle: 'ne_10m_admin_0_countries',
                interactive: true,
                title: '<img src="styles/legend/ne_10m_admin_0_countries_0.png" /> ne_10m_admin_0_countries'
            });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_OneInchNewPopularEdition_2 = new ol.format.GeoJSON();
var features_OneInchNewPopularEdition_2 = format_OneInchNewPopularEdition_2.readFeatures(json_OneInchNewPopularEdition_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OneInchNewPopularEdition_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OneInchNewPopularEdition_2.addFeatures(features_OneInchNewPopularEdition_2);
var lyr_OneInchNewPopularEdition_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OneInchNewPopularEdition_2, 
                style: style_OneInchNewPopularEdition_2,
                popuplayertitle: 'One Inch New Popular Edition',
                interactive: true,
    title: 'One Inch New Popular Edition<br />\
    <img src="styles/legend/OneInchNewPopularEdition_2_0.png" /> Owned<br />\
    <img src="styles/legend/OneInchNewPopularEdition_2_1.png" /> Missing<br />' });
var format_OneInchSeventhSeries_3 = new ol.format.GeoJSON();
var features_OneInchSeventhSeries_3 = format_OneInchSeventhSeries_3.readFeatures(json_OneInchSeventhSeries_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OneInchSeventhSeries_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OneInchSeventhSeries_3.addFeatures(features_OneInchSeventhSeries_3);
var lyr_OneInchSeventhSeries_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OneInchSeventhSeries_3, 
                style: style_OneInchSeventhSeries_3,
                popuplayertitle: 'One Inch Seventh Series',
                interactive: true,
    title: 'One Inch Seventh Series<br />\
    <img src="styles/legend/OneInchSeventhSeries_3_0.png" /> Owned<br />\
    <img src="styles/legend/OneInchSeventhSeries_3_1.png" /> Missing<br />' });
var format_OneInchPopularEditionScotland_4 = new ol.format.GeoJSON();
var features_OneInchPopularEditionScotland_4 = format_OneInchPopularEditionScotland_4.readFeatures(json_OneInchPopularEditionScotland_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OneInchPopularEditionScotland_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OneInchPopularEditionScotland_4.addFeatures(features_OneInchPopularEditionScotland_4);
var lyr_OneInchPopularEditionScotland_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OneInchPopularEditionScotland_4, 
                style: style_OneInchPopularEditionScotland_4,
                popuplayertitle: 'One Inch Popular Edition Scotland',
                interactive: true,
    title: 'One Inch Popular Edition Scotland<br />\
    <img src="styles/legend/OneInchPopularEditionScotland_4_0.png" /> Owned<br />\
    <img src="styles/legend/OneInchPopularEditionScotland_4_1.png" /> Missing<br />' });
var format_HalfInch_5 = new ol.format.GeoJSON();
var features_HalfInch_5 = format_HalfInch_5.readFeatures(json_HalfInch_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HalfInch_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HalfInch_5.addFeatures(features_HalfInch_5);
var lyr_HalfInch_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HalfInch_5, 
                style: style_HalfInch_5,
                popuplayertitle: 'Half-Inch',
                interactive: true,
                title: '<img src="styles/legend/HalfInch_5.png" /> Half-Inch'
            });
var format_Routemaster_6 = new ol.format.GeoJSON();
var features_Routemaster_6 = format_Routemaster_6.readFeatures(json_Routemaster_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Routemaster_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Routemaster_6.addFeatures(features_Routemaster_6);
var lyr_Routemaster_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Routemaster_6, 
                style: style_Routemaster_6,
                popuplayertitle: 'Routemaster',
                interactive: true,
                title: '<img src="styles/legend/Routemaster_6.png" /> Routemaster'
            });
var format_Tour_7 = new ol.format.GeoJSON();
var features_Tour_7 = format_Tour_7.readFeatures(json_Tour_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tour_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tour_7.addFeatures(features_Tour_7);
var lyr_Tour_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tour_7, 
                style: style_Tour_7,
                popuplayertitle: 'Tour',
                interactive: true,
                title: '<img src="styles/legend/Tour_7.png" /> Tour'
            });
var format_Travelmaster_8 = new ol.format.GeoJSON();
var features_Travelmaster_8 = format_Travelmaster_8.readFeatures(json_Travelmaster_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Travelmaster_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Travelmaster_8.addFeatures(features_Travelmaster_8);
var lyr_Travelmaster_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Travelmaster_8, 
                style: style_Travelmaster_8,
                popuplayertitle: 'Travelmaster',
                interactive: true,
                title: '<img src="styles/legend/Travelmaster_8.png" /> Travelmaster'
            });
var format_Explorer_9 = new ol.format.GeoJSON();
var features_Explorer_9 = format_Explorer_9.readFeatures(json_Explorer_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Explorer_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Explorer_9.addFeatures(features_Explorer_9);
var lyr_Explorer_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Explorer_9, 
                style: style_Explorer_9,
                popuplayertitle: 'Explorer',
                interactive: true,
                title: '<img src="styles/legend/Explorer_9.png" /> Explorer'
            });
var format_QuarterInchMapofGreatBritain_10 = new ol.format.GeoJSON();
var features_QuarterInchMapofGreatBritain_10 = format_QuarterInchMapofGreatBritain_10.readFeatures(json_QuarterInchMapofGreatBritain_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_QuarterInchMapofGreatBritain_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_QuarterInchMapofGreatBritain_10.addFeatures(features_QuarterInchMapofGreatBritain_10);
var lyr_QuarterInchMapofGreatBritain_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_QuarterInchMapofGreatBritain_10, 
                style: style_QuarterInchMapofGreatBritain_10,
                popuplayertitle: 'Quarter-Inch Map of Great Britain',
                interactive: true,
                title: '<img src="styles/legend/QuarterInchMapofGreatBritain_10.png" /> Quarter-Inch Map of Great Britain'
            });
var format_125000_Provisional_Edition_11 = new ol.format.GeoJSON();
var features_125000_Provisional_Edition_11 = format_125000_Provisional_Edition_11.readFeatures(json_125000_Provisional_Edition_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_125000_Provisional_Edition_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_125000_Provisional_Edition_11.addFeatures(features_125000_Provisional_Edition_11);
var lyr_125000_Provisional_Edition_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_125000_Provisional_Edition_11, 
                style: style_125000_Provisional_Edition_11,
                popuplayertitle: '1:25,000_Provisional_Edition',
                interactive: true,
                title: '<img src="styles/legend/125000_Provisional_Edition_11.png" /> 1:25,000_Provisional_Edition'
            });
var format_Fifth_Relief_Edition_12 = new ol.format.GeoJSON();
var features_Fifth_Relief_Edition_12 = format_Fifth_Relief_Edition_12.readFeatures(json_Fifth_Relief_Edition_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fifth_Relief_Edition_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fifth_Relief_Edition_12.addFeatures(features_Fifth_Relief_Edition_12);
var lyr_Fifth_Relief_Edition_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fifth_Relief_Edition_12, 
                style: style_Fifth_Relief_Edition_12,
                popuplayertitle: 'Fifth_Relief_Edition',
                interactive: true,
                title: '<img src="styles/legend/Fifth_Relief_Edition_12.png" /> Fifth_Relief_Edition'
            });
var format_Extraordinary_Map_Popular_Edition_13 = new ol.format.GeoJSON();
var features_Extraordinary_Map_Popular_Edition_13 = format_Extraordinary_Map_Popular_Edition_13.readFeatures(json_Extraordinary_Map_Popular_Edition_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Extraordinary_Map_Popular_Edition_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Extraordinary_Map_Popular_Edition_13.addFeatures(features_Extraordinary_Map_Popular_Edition_13);
var lyr_Extraordinary_Map_Popular_Edition_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Extraordinary_Map_Popular_Edition_13, 
                style: style_Extraordinary_Map_Popular_Edition_13,
                popuplayertitle: 'Extraordinary_Map_Popular_Edition',
                interactive: true,
                title: '<img src="styles/legend/Extraordinary_Map_Popular_Edition_13.png" /> Extraordinary_Map_Popular_Edition'
            });
var format_SpecialSheetsTouristMaps_14 = new ol.format.GeoJSON();
var features_SpecialSheetsTouristMaps_14 = format_SpecialSheetsTouristMaps_14.readFeatures(json_SpecialSheetsTouristMaps_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SpecialSheetsTouristMaps_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SpecialSheetsTouristMaps_14.addFeatures(features_SpecialSheetsTouristMaps_14);
var lyr_SpecialSheetsTouristMaps_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SpecialSheetsTouristMaps_14, 
                style: style_SpecialSheetsTouristMaps_14,
                popuplayertitle: 'Special Sheets & Tourist Maps',
                interactive: true,
                title: '<img src="styles/legend/SpecialSheetsTouristMaps_14.png" /> Special Sheets & Tourist Maps'
            });
var format_Landranger_15 = new ol.format.GeoJSON();
var features_Landranger_15 = format_Landranger_15.readFeatures(json_Landranger_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Landranger_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Landranger_15.addFeatures(features_Landranger_15);
var lyr_Landranger_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Landranger_15, 
                style: style_Landranger_15,
                popuplayertitle: 'Landranger',
                interactive: true,
    title: 'Landranger<br />\
    <img src="styles/legend/Landranger_15_0.png" /> Owned<br />\
    <img src="styles/legend/Landranger_15_1.png" /> Missing<br />' });
var format_Provisional_16 = new ol.format.GeoJSON();
var features_Provisional_16 = format_Provisional_16.readFeatures(json_Provisional_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Provisional_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Provisional_16.addFeatures(features_Provisional_16);
var lyr_Provisional_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Provisional_16, 
                style: style_Provisional_16,
                popuplayertitle: 'Provisional',
                interactive: true,
    title: 'Provisional<br />\
    <img src="styles/legend/Provisional_16_0.png" /> Owned<br />\
    <img src="styles/legend/Provisional_16_1.png" /> Missing<br />' });
var format_Touring_17 = new ol.format.GeoJSON();
var features_Touring_17 = format_Touring_17.readFeatures(json_Touring_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Touring_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Touring_17.addFeatures(features_Touring_17);
var lyr_Touring_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Touring_17, 
                style: style_Touring_17,
                popuplayertitle: 'Touring',
                interactive: true,
                title: '<img src="styles/legend/Touring_17.png" /> Touring'
            });
var format_Outdoor_Leisure_19721983_18 = new ol.format.GeoJSON();
var features_Outdoor_Leisure_19721983_18 = format_Outdoor_Leisure_19721983_18.readFeatures(json_Outdoor_Leisure_19721983_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Outdoor_Leisure_19721983_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Outdoor_Leisure_19721983_18.addFeatures(features_Outdoor_Leisure_19721983_18);
var lyr_Outdoor_Leisure_19721983_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Outdoor_Leisure_19721983_18, 
                style: style_Outdoor_Leisure_19721983_18,
                popuplayertitle: 'Outdoor_Leisure_1972-1983',
                interactive: true,
                title: '<img src="styles/legend/Outdoor_Leisure_19721983_18.png" /> Outdoor_Leisure_1972-1983'
            });
var format_Outdoor_Leisure_19841991_19 = new ol.format.GeoJSON();
var features_Outdoor_Leisure_19841991_19 = format_Outdoor_Leisure_19841991_19.readFeatures(json_Outdoor_Leisure_19841991_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Outdoor_Leisure_19841991_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Outdoor_Leisure_19841991_19.addFeatures(features_Outdoor_Leisure_19841991_19);
var lyr_Outdoor_Leisure_19841991_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Outdoor_Leisure_19841991_19, 
                style: style_Outdoor_Leisure_19841991_19,
                popuplayertitle: 'Outdoor_Leisure_1984-1991',
                interactive: true,
                title: '<img src="styles/legend/Outdoor_Leisure_19841991_19.png" /> Outdoor_Leisure_1984-1991'
            });
var format_Outdoor_Leisure_19921998_20 = new ol.format.GeoJSON();
var features_Outdoor_Leisure_19921998_20 = format_Outdoor_Leisure_19921998_20.readFeatures(json_Outdoor_Leisure_19921998_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Outdoor_Leisure_19921998_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Outdoor_Leisure_19921998_20.addFeatures(features_Outdoor_Leisure_19921998_20);
var lyr_Outdoor_Leisure_19921998_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Outdoor_Leisure_19921998_20, 
                style: style_Outdoor_Leisure_19921998_20,
                popuplayertitle: 'Outdoor_Leisure_1992-1998',
                interactive: true,
                title: '<img src="styles/legend/Outdoor_Leisure_19921998_20.png" /> Outdoor_Leisure_1992-1998'
            });
var format_Archeological_Historical_21 = new ol.format.GeoJSON();
var features_Archeological_Historical_21 = format_Archeological_Historical_21.readFeatures(json_Archeological_Historical_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Archeological_Historical_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Archeological_Historical_21.addFeatures(features_Archeological_Historical_21);
var lyr_Archeological_Historical_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Archeological_Historical_21, 
                style: style_Archeological_Historical_21,
                popuplayertitle: 'Archeological_Historical',
                interactive: true,
                title: '<img src="styles/legend/Archeological_Historical_21.png" /> Archeological_Historical'
            });
var format_Pathfinder_22 = new ol.format.GeoJSON();
var features_Pathfinder_22 = format_Pathfinder_22.readFeatures(json_Pathfinder_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pathfinder_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pathfinder_22.addFeatures(features_Pathfinder_22);
var lyr_Pathfinder_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pathfinder_22, 
                style: style_Pathfinder_22,
                popuplayertitle: 'Pathfinder',
                interactive: true,
                title: '<img src="styles/legend/Pathfinder_22.png" /> Pathfinder'
            });
var format_RoadMap_23 = new ol.format.GeoJSON();
var features_RoadMap_23 = format_RoadMap_23.readFeatures(json_RoadMap_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RoadMap_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RoadMap_23.addFeatures(features_RoadMap_23);
var lyr_RoadMap_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RoadMap_23, 
                style: style_RoadMap_23,
                popuplayertitle: 'Road Map',
                interactive: true,
                title: '<img src="styles/legend/RoadMap_23.png" /> Road Map'
            });
var format_MapCollectionOSI_Discovery_24 = new ol.format.GeoJSON();
var features_MapCollectionOSI_Discovery_24 = format_MapCollectionOSI_Discovery_24.readFeatures(json_MapCollectionOSI_Discovery_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MapCollectionOSI_Discovery_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MapCollectionOSI_Discovery_24.addFeatures(features_MapCollectionOSI_Discovery_24);
var lyr_MapCollectionOSI_Discovery_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MapCollectionOSI_Discovery_24, 
                style: style_MapCollectionOSI_Discovery_24,
                popuplayertitle: 'MapCollection — OSI_Discovery',
                interactive: true,
    title: 'MapCollection — OSI_Discovery<br />\
    <img src="styles/legend/MapCollectionOSI_Discovery_24_0.png" /> Owned<br />\
    <img src="styles/legend/MapCollectionOSI_Discovery_24_1.png" /> Missing<br />' });
var format_OSI_Holiday_25 = new ol.format.GeoJSON();
var features_OSI_Holiday_25 = format_OSI_Holiday_25.readFeatures(json_OSI_Holiday_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OSI_Holiday_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OSI_Holiday_25.addFeatures(features_OSI_Holiday_25);
var lyr_OSI_Holiday_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OSI_Holiday_25, 
                style: style_OSI_Holiday_25,
                popuplayertitle: 'OSI_Holiday',
                interactive: true,
                title: '<img src="styles/legend/OSI_Holiday_25.png" /> OSI_Holiday'
            });
var format_WalesTouristMap_26 = new ol.format.GeoJSON();
var features_WalesTouristMap_26 = format_WalesTouristMap_26.readFeatures(json_WalesTouristMap_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WalesTouristMap_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WalesTouristMap_26.addFeatures(features_WalesTouristMap_26);
var lyr_WalesTouristMap_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WalesTouristMap_26, 
                style: style_WalesTouristMap_26,
                popuplayertitle: 'Wales Tourist Map',
                interactive: true,
                title: '<img src="styles/legend/WalesTouristMap_26.png" /> Wales Tourist Map'
            });
var format_Great_Treks_27 = new ol.format.GeoJSON();
var features_Great_Treks_27 = format_Great_Treks_27.readFeatures(json_Great_Treks_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Great_Treks_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Great_Treks_27.addFeatures(features_Great_Treks_27);
var lyr_Great_Treks_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Great_Treks_27, 
                style: style_Great_Treks_27,
                popuplayertitle: 'Great_Treks',
                interactive: true,
                title: '<img src="styles/legend/Great_Treks_27.png" /> Great_Treks'
            });
var format_Trail_Map_28 = new ol.format.GeoJSON();
var features_Trail_Map_28 = format_Trail_Map_28.readFeatures(json_Trail_Map_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trail_Map_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Trail_Map_28.addFeatures(features_Trail_Map_28);
var lyr_Trail_Map_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Trail_Map_28, 
                style: style_Trail_Map_28,
                popuplayertitle: 'Trail_Map',
                interactive: true,
                title: '<img src="styles/legend/Trail_Map_28.png" /> Trail_Map'
            });
var format_HalfInch_29 = new ol.format.GeoJSON();
var features_HalfInch_29 = format_HalfInch_29.readFeatures(json_HalfInch_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HalfInch_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HalfInch_29.addFeatures(features_HalfInch_29);
var lyr_HalfInch_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HalfInch_29, 
                style: style_HalfInch_29,
                popuplayertitle: 'Half Inch',
                interactive: true,
                title: '<img src="styles/legend/HalfInch_29.png" /> Half Inch'
            });
var format_Revised_HalfInch_Contoured_30 = new ol.format.GeoJSON();
var features_Revised_HalfInch_Contoured_30 = format_Revised_HalfInch_Contoured_30.readFeatures(json_Revised_HalfInch_Contoured_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Revised_HalfInch_Contoured_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Revised_HalfInch_Contoured_30.addFeatures(features_Revised_HalfInch_Contoured_30);
var lyr_Revised_HalfInch_Contoured_30 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Revised_HalfInch_Contoured_30, 
                style: style_Revised_HalfInch_Contoured_30,
                popuplayertitle: 'Revised_"Half-Inch"_Contoured',
                interactive: true,
                title: '<img src="styles/legend/Revised_HalfInch_Contoured_30.png" /> Revised_"Half-Inch"_Contoured'
            });
var format_RoadMap_31 = new ol.format.GeoJSON();
var features_RoadMap_31 = format_RoadMap_31.readFeatures(json_RoadMap_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RoadMap_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RoadMap_31.addFeatures(features_RoadMap_31);
var lyr_RoadMap_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RoadMap_31, 
                style: style_RoadMap_31,
                popuplayertitle: 'Road Map',
                interactive: true,
                title: '<img src="styles/legend/RoadMap_31.png" /> Road Map'
            });
var format_LargeScaleRoadMap_32 = new ol.format.GeoJSON();
var features_LargeScaleRoadMap_32 = format_LargeScaleRoadMap_32.readFeatures(json_LargeScaleRoadMap_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LargeScaleRoadMap_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LargeScaleRoadMap_32.addFeatures(features_LargeScaleRoadMap_32);
var lyr_LargeScaleRoadMap_32 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LargeScaleRoadMap_32, 
                style: style_LargeScaleRoadMap_32,
                popuplayertitle: 'Large Scale Road Map',
                interactive: true,
                title: '<img src="styles/legend/LargeScaleRoadMap_32.png" /> Large Scale Road Map'
            });
var group_CharlesCloseSociety = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'CharlesCloseSociety'});
var group_Collection = new ol.layer.Group({
                                layers: [lyr_LargeScaleRoadMap_32,],
                                fold: 'close',
                                title: 'Collection'});
var group_GeographersMapCo = new ol.layer.Group({
                                layers: [lyr_RoadMap_31,],
                                fold: 'open',
                                title: 'Geographers\' Map Co'});
var group_Bartholomew = new ol.layer.Group({
                                layers: [lyr_HalfInch_29,lyr_Revised_HalfInch_Contoured_30,],
                                fold: 'open',
                                title: 'Bartholomew'});
var group_Harvey = new ol.layer.Group({
                                layers: [lyr_Trail_Map_28,],
                                fold: 'close',
                                title: 'Harvey'});
var group_National_Geographic = new ol.layer.Group({
                                layers: [lyr_Great_Treks_27,],
                                fold: 'close',
                                title: 'National_Geographic'});
var group_BwrddCroesoCymruWalesTouristBoard = new ol.layer.Group({
                                layers: [lyr_WalesTouristMap_26,],
                                fold: 'close',
                                title: 'Bwrdd Croeso Cymru, Wales Tourist Board'});
var group_Ordnance_Survey_Ireland = new ol.layer.Group({
                                layers: [lyr_RoadMap_23,lyr_MapCollectionOSI_Discovery_24,lyr_OSI_Holiday_25,],
                                fold: 'close',
                                title: 'Ordnance_Survey_Ireland'});
var group_Ordnance_Survey = new ol.layer.Group({
                                layers: [lyr_OneInchNewPopularEdition_2,lyr_OneInchSeventhSeries_3,lyr_OneInchPopularEditionScotland_4,lyr_HalfInch_5,lyr_Routemaster_6,lyr_Tour_7,lyr_Travelmaster_8,lyr_Explorer_9,lyr_QuarterInchMapofGreatBritain_10,lyr_125000_Provisional_Edition_11,lyr_Fifth_Relief_Edition_12,lyr_Extraordinary_Map_Popular_Edition_13,lyr_SpecialSheetsTouristMaps_14,lyr_Landranger_15,lyr_Provisional_16,lyr_Touring_17,lyr_Outdoor_Leisure_19721983_18,lyr_Outdoor_Leisure_19841991_19,lyr_Outdoor_Leisure_19921998_20,lyr_Archeological_Historical_21,lyr_Pathfinder_22,],
                                fold: 'open',
                                title: 'Ordnance_Survey'});
var group_CCS_OS_Grid = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'CCS_OS_Grid'});

lyr_ne_10m_admin_0_countries_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_OneInchNewPopularEdition_2.setVisible(true);lyr_OneInchSeventhSeries_3.setVisible(true);lyr_OneInchPopularEditionScotland_4.setVisible(true);lyr_HalfInch_5.setVisible(true);lyr_Routemaster_6.setVisible(true);lyr_Tour_7.setVisible(true);lyr_Travelmaster_8.setVisible(true);lyr_Explorer_9.setVisible(true);lyr_QuarterInchMapofGreatBritain_10.setVisible(true);lyr_125000_Provisional_Edition_11.setVisible(true);lyr_Fifth_Relief_Edition_12.setVisible(true);lyr_Extraordinary_Map_Popular_Edition_13.setVisible(true);lyr_SpecialSheetsTouristMaps_14.setVisible(true);lyr_Landranger_15.setVisible(true);lyr_Provisional_16.setVisible(true);lyr_Touring_17.setVisible(true);lyr_Outdoor_Leisure_19721983_18.setVisible(true);lyr_Outdoor_Leisure_19841991_19.setVisible(true);lyr_Outdoor_Leisure_19921998_20.setVisible(true);lyr_Archeological_Historical_21.setVisible(true);lyr_Pathfinder_22.setVisible(true);lyr_RoadMap_23.setVisible(true);lyr_MapCollectionOSI_Discovery_24.setVisible(true);lyr_OSI_Holiday_25.setVisible(true);lyr_WalesTouristMap_26.setVisible(true);lyr_Great_Treks_27.setVisible(true);lyr_Trail_Map_28.setVisible(true);lyr_HalfInch_29.setVisible(true);lyr_Revised_HalfInch_Contoured_30.setVisible(true);lyr_RoadMap_31.setVisible(true);lyr_LargeScaleRoadMap_32.setVisible(true);
var layersList = [lyr_ne_10m_admin_0_countries_0,lyr_OSMStandard_1,group_Ordnance_Survey,group_Ordnance_Survey_Ireland,group_BwrddCroesoCymruWalesTouristBoard,group_National_Geographic,group_Harvey,group_Bartholomew,group_GeographersMapCo,group_Collection];
lyr_ne_10m_admin_0_countries_0.set('fieldAliases', {'featurecla': 'featurecla', 'scalerank': 'scalerank', 'LABELRANK': 'LABELRANK', 'SOVEREIGNT': 'SOVEREIGNT', 'SOV_A3': 'SOV_A3', 'ADM0_DIF': 'ADM0_DIF', 'LEVEL': 'LEVEL', 'TYPE': 'TYPE', 'TLC': 'TLC', 'ADMIN': 'ADMIN', 'ADM0_A3': 'ADM0_A3', 'GEOU_DIF': 'GEOU_DIF', 'GEOUNIT': 'GEOUNIT', 'GU_A3': 'GU_A3', 'SU_DIF': 'SU_DIF', 'SUBUNIT': 'SUBUNIT', 'SU_A3': 'SU_A3', 'BRK_DIFF': 'BRK_DIFF', 'NAME': 'NAME', 'NAME_LONG': 'NAME_LONG', 'BRK_A3': 'BRK_A3', 'BRK_NAME': 'BRK_NAME', 'BRK_GROUP': 'BRK_GROUP', 'ABBREV': 'ABBREV', 'POSTAL': 'POSTAL', 'FORMAL_EN': 'FORMAL_EN', 'FORMAL_FR': 'FORMAL_FR', 'NAME_CIAWF': 'NAME_CIAWF', 'NOTE_ADM0': 'NOTE_ADM0', 'NOTE_BRK': 'NOTE_BRK', 'NAME_SORT': 'NAME_SORT', 'NAME_ALT': 'NAME_ALT', 'MAPCOLOR7': 'MAPCOLOR7', 'MAPCOLOR8': 'MAPCOLOR8', 'MAPCOLOR9': 'MAPCOLOR9', 'MAPCOLOR13': 'MAPCOLOR13', 'POP_EST': 'POP_EST', 'POP_RANK': 'POP_RANK', 'POP_YEAR': 'POP_YEAR', 'GDP_MD': 'GDP_MD', 'GDP_YEAR': 'GDP_YEAR', 'ECONOMY': 'ECONOMY', 'INCOME_GRP': 'INCOME_GRP', 'FIPS_10': 'FIPS_10', 'ISO_A2': 'ISO_A2', 'ISO_A2_EH': 'ISO_A2_EH', 'ISO_A3': 'ISO_A3', 'ISO_A3_EH': 'ISO_A3_EH', 'ISO_N3': 'ISO_N3', 'ISO_N3_EH': 'ISO_N3_EH', 'UN_A3': 'UN_A3', 'WB_A2': 'WB_A2', 'WB_A3': 'WB_A3', 'WOE_ID': 'WOE_ID', 'WOE_ID_EH': 'WOE_ID_EH', 'WOE_NOTE': 'WOE_NOTE', 'ADM0_ISO': 'ADM0_ISO', 'ADM0_DIFF': 'ADM0_DIFF', 'ADM0_TLC': 'ADM0_TLC', 'ADM0_A3_US': 'ADM0_A3_US', 'ADM0_A3_FR': 'ADM0_A3_FR', 'ADM0_A3_RU': 'ADM0_A3_RU', 'ADM0_A3_ES': 'ADM0_A3_ES', 'ADM0_A3_CN': 'ADM0_A3_CN', 'ADM0_A3_TW': 'ADM0_A3_TW', 'ADM0_A3_IN': 'ADM0_A3_IN', 'ADM0_A3_NP': 'ADM0_A3_NP', 'ADM0_A3_PK': 'ADM0_A3_PK', 'ADM0_A3_DE': 'ADM0_A3_DE', 'ADM0_A3_GB': 'ADM0_A3_GB', 'ADM0_A3_BR': 'ADM0_A3_BR', 'ADM0_A3_IL': 'ADM0_A3_IL', 'ADM0_A3_PS': 'ADM0_A3_PS', 'ADM0_A3_SA': 'ADM0_A3_SA', 'ADM0_A3_EG': 'ADM0_A3_EG', 'ADM0_A3_MA': 'ADM0_A3_MA', 'ADM0_A3_PT': 'ADM0_A3_PT', 'ADM0_A3_AR': 'ADM0_A3_AR', 'ADM0_A3_JP': 'ADM0_A3_JP', 'ADM0_A3_KO': 'ADM0_A3_KO', 'ADM0_A3_VN': 'ADM0_A3_VN', 'ADM0_A3_TR': 'ADM0_A3_TR', 'ADM0_A3_ID': 'ADM0_A3_ID', 'ADM0_A3_PL': 'ADM0_A3_PL', 'ADM0_A3_GR': 'ADM0_A3_GR', 'ADM0_A3_IT': 'ADM0_A3_IT', 'ADM0_A3_NL': 'ADM0_A3_NL', 'ADM0_A3_SE': 'ADM0_A3_SE', 'ADM0_A3_BD': 'ADM0_A3_BD', 'ADM0_A3_UA': 'ADM0_A3_UA', 'ADM0_A3_UN': 'ADM0_A3_UN', 'ADM0_A3_WB': 'ADM0_A3_WB', 'CONTINENT': 'CONTINENT', 'REGION_UN': 'REGION_UN', 'SUBREGION': 'SUBREGION', 'REGION_WB': 'REGION_WB', 'NAME_LEN': 'NAME_LEN', 'LONG_LEN': 'LONG_LEN', 'ABBREV_LEN': 'ABBREV_LEN', 'TINY': 'TINY', 'HOMEPART': 'HOMEPART', 'MIN_ZOOM': 'MIN_ZOOM', 'MIN_LABEL': 'MIN_LABEL', 'MAX_LABEL': 'MAX_LABEL', 'LABEL_X': 'LABEL_X', 'LABEL_Y': 'LABEL_Y', 'NE_ID': 'NE_ID', 'WIKIDATAID': 'WIKIDATAID', 'NAME_AR': 'NAME_AR', 'NAME_BN': 'NAME_BN', 'NAME_DE': 'NAME_DE', 'NAME_EN': 'NAME_EN', 'NAME_ES': 'NAME_ES', 'NAME_FA': 'NAME_FA', 'NAME_FR': 'NAME_FR', 'NAME_EL': 'NAME_EL', 'NAME_HE': 'NAME_HE', 'NAME_HI': 'NAME_HI', 'NAME_HU': 'NAME_HU', 'NAME_ID': 'NAME_ID', 'NAME_IT': 'NAME_IT', 'NAME_JA': 'NAME_JA', 'NAME_KO': 'NAME_KO', 'NAME_NL': 'NAME_NL', 'NAME_PL': 'NAME_PL', 'NAME_PT': 'NAME_PT', 'NAME_RU': 'NAME_RU', 'NAME_SV': 'NAME_SV', 'NAME_TR': 'NAME_TR', 'NAME_UK': 'NAME_UK', 'NAME_UR': 'NAME_UR', 'NAME_VI': 'NAME_VI', 'NAME_ZH': 'NAME_ZH', 'NAME_ZHT': 'NAME_ZHT', 'FCLASS_ISO': 'FCLASS_ISO', 'TLC_DIFF': 'TLC_DIFF', 'FCLASS_TLC': 'FCLASS_TLC', 'FCLASS_US': 'FCLASS_US', 'FCLASS_FR': 'FCLASS_FR', 'FCLASS_RU': 'FCLASS_RU', 'FCLASS_ES': 'FCLASS_ES', 'FCLASS_CN': 'FCLASS_CN', 'FCLASS_TW': 'FCLASS_TW', 'FCLASS_IN': 'FCLASS_IN', 'FCLASS_NP': 'FCLASS_NP', 'FCLASS_PK': 'FCLASS_PK', 'FCLASS_DE': 'FCLASS_DE', 'FCLASS_GB': 'FCLASS_GB', 'FCLASS_BR': 'FCLASS_BR', 'FCLASS_IL': 'FCLASS_IL', 'FCLASS_PS': 'FCLASS_PS', 'FCLASS_SA': 'FCLASS_SA', 'FCLASS_EG': 'FCLASS_EG', 'FCLASS_MA': 'FCLASS_MA', 'FCLASS_PT': 'FCLASS_PT', 'FCLASS_AR': 'FCLASS_AR', 'FCLASS_JP': 'FCLASS_JP', 'FCLASS_KO': 'FCLASS_KO', 'FCLASS_VN': 'FCLASS_VN', 'FCLASS_TR': 'FCLASS_TR', 'FCLASS_ID': 'FCLASS_ID', 'FCLASS_PL': 'FCLASS_PL', 'FCLASS_GR': 'FCLASS_GR', 'FCLASS_IT': 'FCLASS_IT', 'FCLASS_NL': 'FCLASS_NL', 'FCLASS_SE': 'FCLASS_SE', 'FCLASS_BD': 'FCLASS_BD', 'FCLASS_UA': 'FCLASS_UA', });
lyr_OneInchNewPopularEdition_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Owned': 'Owned', 'Maps - OneInchNewPopularCollection_Issuer': 'Maps - OneInchNewPopularCollection_Issuer', 'Maps - OneInchNewPopularCollection_Series': 'Maps - OneInchNewPopularCollection_Series', 'Maps - OneInchNewPopularCollection_Format': 'Maps - OneInchNewPopularCollection_Format', 'Maps - OneInchNewPopularCollection_Medium': 'Maps - OneInchNewPopularCollection_Medium', 'Maps - OneInchNewPopularCollection_Scale': 'Maps - OneInchNewPopularCollection_Scale', 'Maps - OneInchNewPopularCollection_Year': 'Maps - OneInchNewPopularCollection_Year', 'Maps - OneInchNewPopularCollection_Edition': 'Maps - OneInchNewPopularCollection_Edition', 'Maps - OneInchNewPopularCollection_Title': 'Maps - OneInchNewPopularCollection_Title', 'Maps - OneInchNewPopularCollection_Purchase Location': 'Maps - OneInchNewPopularCollection_Purchase Location', 'Maps - OneInchNewPopularCollection_Purchase Date': 'Maps - OneInchNewPopularCollection_Purchase Date', 'Maps - OneInchNewPopularCollection_Purchase Price': 'Maps - OneInchNewPopularCollection_Purchase Price', 'Maps - OneInchNewPopularCollection_Marked Price': 'Maps - OneInchNewPopularCollection_Marked Price', 'Maps - OneInchNewPopularCollection_ISBN': 'Maps - OneInchNewPopularCollection_ISBN', 'Maps - OneInchNewPopularCollection_Notes': 'Maps - OneInchNewPopularCollection_Notes', });
lyr_OneInchSeventhSeries_3.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Owned': 'Owned', 'Maps - OneInchSeventhCollection_Issuer': 'Maps - OneInchSeventhCollection_Issuer', 'Maps - OneInchSeventhCollection_Series': 'Maps - OneInchSeventhCollection_Series', 'Maps - OneInchSeventhCollection_Format': 'Maps - OneInchSeventhCollection_Format', 'Maps - OneInchSeventhCollection_Medium': 'Maps - OneInchSeventhCollection_Medium', 'Maps - OneInchSeventhCollection_Scale': 'Maps - OneInchSeventhCollection_Scale', 'Maps - OneInchSeventhCollection_Year': 'Maps - OneInchSeventhCollection_Year', 'Maps - OneInchSeventhCollection_Edition': 'Maps - OneInchSeventhCollection_Edition', 'Maps - OneInchSeventhCollection_Title': 'Maps - OneInchSeventhCollection_Title', 'Maps - OneInchSeventhCollection_Purchase Location': 'Maps - OneInchSeventhCollection_Purchase Location', 'Maps - OneInchSeventhCollection_Purchase Date': 'Maps - OneInchSeventhCollection_Purchase Date', 'Maps - OneInchSeventhCollection_Purchase Price': 'Maps - OneInchSeventhCollection_Purchase Price', 'Maps - OneInchSeventhCollection_Marked Price': 'Maps - OneInchSeventhCollection_Marked Price', 'Maps - OneInchSeventhCollection_ISBN': 'Maps - OneInchSeventhCollection_ISBN', 'Maps - OneInchSeventhCollection_Notes': 'Maps - OneInchSeventhCollection_Notes', });
lyr_OneInchPopularEditionScotland_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Owned': 'Owned', 'Maps - OneInchPopularScotlandCollection_Issuer': 'Maps - OneInchPopularScotlandCollection_Issuer', 'Maps - OneInchPopularScotlandCollection_Series': 'Maps - OneInchPopularScotlandCollection_Series', 'Maps - OneInchPopularScotlandCollection_Format': 'Maps - OneInchPopularScotlandCollection_Format', 'Maps - OneInchPopularScotlandCollection_Medium': 'Maps - OneInchPopularScotlandCollection_Medium', 'Maps - OneInchPopularScotlandCollection_Scale': 'Maps - OneInchPopularScotlandCollection_Scale', 'Maps - OneInchPopularScotlandCollection_Year': 'Maps - OneInchPopularScotlandCollection_Year', 'Maps - OneInchPopularScotlandCollection_Edition': 'Maps - OneInchPopularScotlandCollection_Edition', 'Maps - OneInchPopularScotlandCollection_Title': 'Maps - OneInchPopularScotlandCollection_Title', 'Maps - OneInchPopularScotlandCollection_Purchase Location': 'Maps - OneInchPopularScotlandCollection_Purchase Location', 'Maps - OneInchPopularScotlandCollection_Purchase Date': 'Maps - OneInchPopularScotlandCollection_Purchase Date', 'Maps - OneInchPopularScotlandCollection_Purchase Price': 'Maps - OneInchPopularScotlandCollection_Purchase Price', 'Maps - OneInchPopularScotlandCollection_Marked Price': 'Maps - OneInchPopularScotlandCollection_Marked Price', 'Maps - OneInchPopularScotlandCollection_ISBN': 'Maps - OneInchPopularScotlandCollection_ISBN', 'Maps - OneInchPopularScotlandCollection_Notes': 'Maps - OneInchPopularScotlandCollection_Notes', 'Maps - OneInchPopularScotlandCollection_field_16': 'Maps - OneInchPopularScotlandCollection_field_16', });
lyr_HalfInch_5.set('fieldAliases', {'fid': 'fid', 'SheetNo': 'SheetNo', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Routemaster_6.set('fieldAliases', {'fid': 'fid', 'SheetNo': 'SheetNo', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Tour_7.set('fieldAliases', {'fid': 'fid', 'SheetNo': 'SheetNo', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Travelmaster_8.set('fieldAliases', {'fid': 'fid', 'SheetNo': 'SheetNo', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Explorer_9.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_QuarterInchMapofGreatBritain_10.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_125000_Provisional_Edition_11.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Fifth_Relief_Edition_12.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Extraordinary_Map_Popular_Edition_13.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_SpecialSheetsTouristMaps_14.set('fieldAliases', {'fid': 'fid', 'SheeNo': 'SheeNo', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Landranger_15.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Owned': 'Owned', 'Maps - LandrangerCollection_Issuer': 'Maps - LandrangerCollection_Issuer', 'Maps - LandrangerCollection_Series': 'Maps - LandrangerCollection_Series', 'Maps - LandrangerCollection_Format': 'Maps - LandrangerCollection_Format', 'Maps - LandrangerCollection_Medium': 'Maps - LandrangerCollection_Medium', 'Maps - LandrangerCollection_Scale': 'Maps - LandrangerCollection_Scale', 'Maps - LandrangerCollection_Year': 'Maps - LandrangerCollection_Year', 'Maps - LandrangerCollection_Edition': 'Maps - LandrangerCollection_Edition', 'Maps - LandrangerCollection_Title': 'Maps - LandrangerCollection_Title', 'Maps - LandrangerCollection_Purchase Location': 'Maps - LandrangerCollection_Purchase Location', 'Maps - LandrangerCollection_Purchase Date': 'Maps - LandrangerCollection_Purchase Date', 'Maps - LandrangerCollection_Purchase Price': 'Maps - LandrangerCollection_Purchase Price', 'Maps - LandrangerCollection_Marked Price': 'Maps - LandrangerCollection_Marked Price', 'Maps - LandrangerCollection_ISBN': 'Maps - LandrangerCollection_ISBN', 'Maps - LandrangerCollection_Notes': 'Maps - LandrangerCollection_Notes', });
lyr_Provisional_16.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Owned': 'Owned', 'Maps - ProvisionalCollection_Issuer': 'Maps - ProvisionalCollection_Issuer', 'Maps - ProvisionalCollection_Series': 'Maps - ProvisionalCollection_Series', 'Maps - ProvisionalCollection_Format': 'Maps - ProvisionalCollection_Format', 'Maps - ProvisionalCollection_Medium': 'Maps - ProvisionalCollection_Medium', 'Maps - ProvisionalCollection_Scale': 'Maps - ProvisionalCollection_Scale', 'Maps - ProvisionalCollection_Year': 'Maps - ProvisionalCollection_Year', 'Maps - ProvisionalCollection_Edition': 'Maps - ProvisionalCollection_Edition', 'Maps - ProvisionalCollection_Title': 'Maps - ProvisionalCollection_Title', 'Maps - ProvisionalCollection_Purchase Location': 'Maps - ProvisionalCollection_Purchase Location', 'Maps - ProvisionalCollection_Purchase Date': 'Maps - ProvisionalCollection_Purchase Date', 'Maps - ProvisionalCollection_Purchase Price': 'Maps - ProvisionalCollection_Purchase Price', 'Maps - ProvisionalCollection_Marked Price': 'Maps - ProvisionalCollection_Marked Price', 'Maps - ProvisionalCollection_ISBN': 'Maps - ProvisionalCollection_ISBN', 'Maps - ProvisionalCollection_Notes': 'Maps - ProvisionalCollection_Notes', });
lyr_Touring_17.set('fieldAliases', {'fid': 'fid', 'SheetNo': 'SheetNo', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Outdoor_Leisure_19721983_18.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Outdoor_Leisure_19841991_19.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Outdoor_Leisure_19921998_20.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Archeological_Historical_21.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Pathfinder_22.set('fieldAliases', {'fid': 'fid', 'SheetNo': 'SheetNo', 'Title': 'Title', 'Owned': 'Owned', });
lyr_RoadMap_23.set('fieldAliases', {'fid': 'fid', 'SheetNo': 'SheetNo', 'Title': 'Title', 'Owned': 'Owned', });
lyr_MapCollectionOSI_Discovery_24.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Owned': 'Owned', 'Maps - OSIDiscoveryCollection_Issuer': 'Maps - OSIDiscoveryCollection_Issuer', 'Maps - OSIDiscoveryCollection_Series': 'Maps - OSIDiscoveryCollection_Series', 'Maps - OSIDiscoveryCollection_Format': 'Maps - OSIDiscoveryCollection_Format', 'Maps - OSIDiscoveryCollection_Medium': 'Maps - OSIDiscoveryCollection_Medium', 'Maps - OSIDiscoveryCollection_Scale': 'Maps - OSIDiscoveryCollection_Scale', 'Maps - OSIDiscoveryCollection_Year': 'Maps - OSIDiscoveryCollection_Year', 'Maps - OSIDiscoveryCollection_Edition': 'Maps - OSIDiscoveryCollection_Edition', 'Maps - OSIDiscoveryCollection_Title': 'Maps - OSIDiscoveryCollection_Title', 'Maps - OSIDiscoveryCollection_Purchase Location': 'Maps - OSIDiscoveryCollection_Purchase Location', 'Maps - OSIDiscoveryCollection_Purchase Date': 'Maps - OSIDiscoveryCollection_Purchase Date', 'Maps - OSIDiscoveryCollection_Purchase Price': 'Maps - OSIDiscoveryCollection_Purchase Price', 'Maps - OSIDiscoveryCollection_Marked Price': 'Maps - OSIDiscoveryCollection_Marked Price', 'Maps - OSIDiscoveryCollection_ISBN': 'Maps - OSIDiscoveryCollection_ISBN', 'Maps - OSIDiscoveryCollection_Notes': 'Maps - OSIDiscoveryCollection_Notes', });
lyr_OSI_Holiday_25.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_WalesTouristMap_26.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Great_Treks_27.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Trail_Map_28.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_HalfInch_29.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_Revised_HalfInch_Contoured_30.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_RoadMap_31.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_LargeScaleRoadMap_32.set('fieldAliases', {'fid': 'fid', 'Sheet No': 'Sheet No', 'Title': 'Title', 'Owned': 'Owned', });
lyr_ne_10m_admin_0_countries_0.set('fieldImages', {'featurecla': 'TextEdit', 'scalerank': 'Range', 'LABELRANK': 'Range', 'SOVEREIGNT': 'TextEdit', 'SOV_A3': 'TextEdit', 'ADM0_DIF': 'Range', 'LEVEL': 'Range', 'TYPE': 'TextEdit', 'TLC': 'TextEdit', 'ADMIN': 'TextEdit', 'ADM0_A3': 'TextEdit', 'GEOU_DIF': 'Range', 'GEOUNIT': 'TextEdit', 'GU_A3': 'TextEdit', 'SU_DIF': 'Range', 'SUBUNIT': 'TextEdit', 'SU_A3': 'TextEdit', 'BRK_DIFF': 'Range', 'NAME': 'TextEdit', 'NAME_LONG': 'TextEdit', 'BRK_A3': 'TextEdit', 'BRK_NAME': 'TextEdit', 'BRK_GROUP': 'TextEdit', 'ABBREV': 'TextEdit', 'POSTAL': 'TextEdit', 'FORMAL_EN': 'TextEdit', 'FORMAL_FR': 'TextEdit', 'NAME_CIAWF': 'TextEdit', 'NOTE_ADM0': 'TextEdit', 'NOTE_BRK': 'TextEdit', 'NAME_SORT': 'TextEdit', 'NAME_ALT': 'TextEdit', 'MAPCOLOR7': 'Range', 'MAPCOLOR8': 'Range', 'MAPCOLOR9': 'Range', 'MAPCOLOR13': 'Range', 'POP_EST': 'TextEdit', 'POP_RANK': 'Range', 'POP_YEAR': 'Range', 'GDP_MD': 'Range', 'GDP_YEAR': 'Range', 'ECONOMY': 'TextEdit', 'INCOME_GRP': 'TextEdit', 'FIPS_10': 'TextEdit', 'ISO_A2': 'TextEdit', 'ISO_A2_EH': 'TextEdit', 'ISO_A3': 'TextEdit', 'ISO_A3_EH': 'TextEdit', 'ISO_N3': 'TextEdit', 'ISO_N3_EH': 'TextEdit', 'UN_A3': 'TextEdit', 'WB_A2': 'TextEdit', 'WB_A3': 'TextEdit', 'WOE_ID': 'Range', 'WOE_ID_EH': 'Range', 'WOE_NOTE': 'TextEdit', 'ADM0_ISO': 'TextEdit', 'ADM0_DIFF': 'TextEdit', 'ADM0_TLC': 'TextEdit', 'ADM0_A3_US': 'TextEdit', 'ADM0_A3_FR': 'TextEdit', 'ADM0_A3_RU': 'TextEdit', 'ADM0_A3_ES': 'TextEdit', 'ADM0_A3_CN': 'TextEdit', 'ADM0_A3_TW': 'TextEdit', 'ADM0_A3_IN': 'TextEdit', 'ADM0_A3_NP': 'TextEdit', 'ADM0_A3_PK': 'TextEdit', 'ADM0_A3_DE': 'TextEdit', 'ADM0_A3_GB': 'TextEdit', 'ADM0_A3_BR': 'TextEdit', 'ADM0_A3_IL': 'TextEdit', 'ADM0_A3_PS': 'TextEdit', 'ADM0_A3_SA': 'TextEdit', 'ADM0_A3_EG': 'TextEdit', 'ADM0_A3_MA': 'TextEdit', 'ADM0_A3_PT': 'TextEdit', 'ADM0_A3_AR': 'TextEdit', 'ADM0_A3_JP': 'TextEdit', 'ADM0_A3_KO': 'TextEdit', 'ADM0_A3_VN': 'TextEdit', 'ADM0_A3_TR': 'TextEdit', 'ADM0_A3_ID': 'TextEdit', 'ADM0_A3_PL': 'TextEdit', 'ADM0_A3_GR': 'TextEdit', 'ADM0_A3_IT': 'TextEdit', 'ADM0_A3_NL': 'TextEdit', 'ADM0_A3_SE': 'TextEdit', 'ADM0_A3_BD': 'TextEdit', 'ADM0_A3_UA': 'TextEdit', 'ADM0_A3_UN': 'Range', 'ADM0_A3_WB': 'Range', 'CONTINENT': 'TextEdit', 'REGION_UN': 'TextEdit', 'SUBREGION': 'TextEdit', 'REGION_WB': 'TextEdit', 'NAME_LEN': 'Range', 'LONG_LEN': 'Range', 'ABBREV_LEN': 'Range', 'TINY': 'Range', 'HOMEPART': 'Range', 'MIN_ZOOM': 'TextEdit', 'MIN_LABEL': 'TextEdit', 'MAX_LABEL': 'TextEdit', 'LABEL_X': 'TextEdit', 'LABEL_Y': 'TextEdit', 'NE_ID': 'TextEdit', 'WIKIDATAID': 'TextEdit', 'NAME_AR': 'TextEdit', 'NAME_BN': 'TextEdit', 'NAME_DE': 'TextEdit', 'NAME_EN': 'TextEdit', 'NAME_ES': 'TextEdit', 'NAME_FA': 'TextEdit', 'NAME_FR': 'TextEdit', 'NAME_EL': 'TextEdit', 'NAME_HE': 'TextEdit', 'NAME_HI': 'TextEdit', 'NAME_HU': 'TextEdit', 'NAME_ID': 'TextEdit', 'NAME_IT': 'TextEdit', 'NAME_JA': 'TextEdit', 'NAME_KO': 'TextEdit', 'NAME_NL': 'TextEdit', 'NAME_PL': 'TextEdit', 'NAME_PT': 'TextEdit', 'NAME_RU': 'TextEdit', 'NAME_SV': 'TextEdit', 'NAME_TR': 'TextEdit', 'NAME_UK': 'TextEdit', 'NAME_UR': 'TextEdit', 'NAME_VI': 'TextEdit', 'NAME_ZH': 'TextEdit', 'NAME_ZHT': 'TextEdit', 'FCLASS_ISO': 'TextEdit', 'TLC_DIFF': 'TextEdit', 'FCLASS_TLC': 'TextEdit', 'FCLASS_US': 'TextEdit', 'FCLASS_FR': 'TextEdit', 'FCLASS_RU': 'TextEdit', 'FCLASS_ES': 'TextEdit', 'FCLASS_CN': 'TextEdit', 'FCLASS_TW': 'TextEdit', 'FCLASS_IN': 'TextEdit', 'FCLASS_NP': 'TextEdit', 'FCLASS_PK': 'TextEdit', 'FCLASS_DE': 'TextEdit', 'FCLASS_GB': 'TextEdit', 'FCLASS_BR': 'TextEdit', 'FCLASS_IL': 'TextEdit', 'FCLASS_PS': 'TextEdit', 'FCLASS_SA': 'TextEdit', 'FCLASS_EG': 'TextEdit', 'FCLASS_MA': 'TextEdit', 'FCLASS_PT': 'TextEdit', 'FCLASS_AR': 'TextEdit', 'FCLASS_JP': 'TextEdit', 'FCLASS_KO': 'TextEdit', 'FCLASS_VN': 'TextEdit', 'FCLASS_TR': 'TextEdit', 'FCLASS_ID': 'TextEdit', 'FCLASS_PL': 'TextEdit', 'FCLASS_GR': 'TextEdit', 'FCLASS_IT': 'TextEdit', 'FCLASS_NL': 'TextEdit', 'FCLASS_SE': 'TextEdit', 'FCLASS_BD': 'TextEdit', 'FCLASS_UA': 'TextEdit', });
lyr_OneInchNewPopularEdition_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'Owned': 'TextEdit', 'Maps - OneInchNewPopularCollection_Issuer': 'TextEdit', 'Maps - OneInchNewPopularCollection_Series': 'TextEdit', 'Maps - OneInchNewPopularCollection_Format': 'TextEdit', 'Maps - OneInchNewPopularCollection_Medium': 'TextEdit', 'Maps - OneInchNewPopularCollection_Scale': 'TextEdit', 'Maps - OneInchNewPopularCollection_Year': 'Range', 'Maps - OneInchNewPopularCollection_Edition': 'TextEdit', 'Maps - OneInchNewPopularCollection_Title': 'TextEdit', 'Maps - OneInchNewPopularCollection_Purchase Location': 'TextEdit', 'Maps - OneInchNewPopularCollection_Purchase Date': 'TextEdit', 'Maps - OneInchNewPopularCollection_Purchase Price': 'TextEdit', 'Maps - OneInchNewPopularCollection_Marked Price': 'TextEdit', 'Maps - OneInchNewPopularCollection_ISBN': 'TextEdit', 'Maps - OneInchNewPopularCollection_Notes': 'TextEdit', });
lyr_OneInchSeventhSeries_3.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'Owned': 'TextEdit', 'Maps - OneInchSeventhCollection_Issuer': 'TextEdit', 'Maps - OneInchSeventhCollection_Series': 'TextEdit', 'Maps - OneInchSeventhCollection_Format': 'TextEdit', 'Maps - OneInchSeventhCollection_Medium': 'TextEdit', 'Maps - OneInchSeventhCollection_Scale': 'TextEdit', 'Maps - OneInchSeventhCollection_Year': 'Range', 'Maps - OneInchSeventhCollection_Edition': 'TextEdit', 'Maps - OneInchSeventhCollection_Title': 'TextEdit', 'Maps - OneInchSeventhCollection_Purchase Location': 'TextEdit', 'Maps - OneInchSeventhCollection_Purchase Date': 'TextEdit', 'Maps - OneInchSeventhCollection_Purchase Price': 'TextEdit', 'Maps - OneInchSeventhCollection_Marked Price': 'TextEdit', 'Maps - OneInchSeventhCollection_ISBN': 'TextEdit', 'Maps - OneInchSeventhCollection_Notes': 'TextEdit', });
lyr_OneInchPopularEditionScotland_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'Owned': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_Issuer': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_Series': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_Format': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_Medium': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_Scale': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_Year': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_Edition': 'Range', 'Maps - OneInchPopularScotlandCollection_Title': 'Range', 'Maps - OneInchPopularScotlandCollection_Purchase Location': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_Purchase Date': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_Purchase Price': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_Marked Price': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_ISBN': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_Notes': 'TextEdit', 'Maps - OneInchPopularScotlandCollection_field_16': 'TextEdit', });
lyr_HalfInch_5.set('fieldImages', {'fid': 'TextEdit', 'SheetNo': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Routemaster_6.set('fieldImages', {'fid': 'TextEdit', 'SheetNo': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Tour_7.set('fieldImages', {'fid': 'TextEdit', 'SheetNo': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Travelmaster_8.set('fieldImages', {'fid': 'TextEdit', 'SheetNo': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Explorer_9.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_QuarterInchMapofGreatBritain_10.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_125000_Provisional_Edition_11.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Fifth_Relief_Edition_12.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Extraordinary_Map_Popular_Edition_13.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_SpecialSheetsTouristMaps_14.set('fieldImages', {'fid': 'TextEdit', 'SheeNo': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Landranger_15.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'Owned': 'TextEdit', 'Maps - LandrangerCollection_Issuer': 'TextEdit', 'Maps - LandrangerCollection_Series': 'TextEdit', 'Maps - LandrangerCollection_Format': 'TextEdit', 'Maps - LandrangerCollection_Medium': 'TextEdit', 'Maps - LandrangerCollection_Scale': 'TextEdit', 'Maps - LandrangerCollection_Year': 'Range', 'Maps - LandrangerCollection_Edition': 'TextEdit', 'Maps - LandrangerCollection_Title': 'TextEdit', 'Maps - LandrangerCollection_Purchase Location': 'TextEdit', 'Maps - LandrangerCollection_Purchase Date': 'TextEdit', 'Maps - LandrangerCollection_Purchase Price': 'TextEdit', 'Maps - LandrangerCollection_Marked Price': 'TextEdit', 'Maps - LandrangerCollection_ISBN': 'TextEdit', 'Maps - LandrangerCollection_Notes': 'TextEdit', });
lyr_Provisional_16.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'Owned': 'TextEdit', 'Maps - ProvisionalCollection_Issuer': 'TextEdit', 'Maps - ProvisionalCollection_Series': 'TextEdit', 'Maps - ProvisionalCollection_Format': 'TextEdit', 'Maps - ProvisionalCollection_Medium': 'TextEdit', 'Maps - ProvisionalCollection_Scale': 'TextEdit', 'Maps - ProvisionalCollection_Year': 'Range', 'Maps - ProvisionalCollection_Edition': 'TextEdit', 'Maps - ProvisionalCollection_Title': 'TextEdit', 'Maps - ProvisionalCollection_Purchase Location': 'TextEdit', 'Maps - ProvisionalCollection_Purchase Date': 'TextEdit', 'Maps - ProvisionalCollection_Purchase Price': 'TextEdit', 'Maps - ProvisionalCollection_Marked Price': 'TextEdit', 'Maps - ProvisionalCollection_ISBN': 'TextEdit', 'Maps - ProvisionalCollection_Notes': 'TextEdit', });
lyr_Touring_17.set('fieldImages', {'fid': 'TextEdit', 'SheetNo': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Outdoor_Leisure_19721983_18.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Outdoor_Leisure_19841991_19.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Outdoor_Leisure_19921998_20.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Archeological_Historical_21.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Pathfinder_22.set('fieldImages', {'fid': 'TextEdit', 'SheetNo': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_RoadMap_23.set('fieldImages', {'fid': 'TextEdit', 'SheetNo': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_MapCollectionOSI_Discovery_24.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'Owned': 'TextEdit', 'Maps - OSIDiscoveryCollection_Issuer': 'TextEdit', 'Maps - OSIDiscoveryCollection_Series': 'TextEdit', 'Maps - OSIDiscoveryCollection_Format': 'TextEdit', 'Maps - OSIDiscoveryCollection_Medium': 'TextEdit', 'Maps - OSIDiscoveryCollection_Scale': 'TextEdit', 'Maps - OSIDiscoveryCollection_Year': 'Range', 'Maps - OSIDiscoveryCollection_Edition': 'TextEdit', 'Maps - OSIDiscoveryCollection_Title': 'TextEdit', 'Maps - OSIDiscoveryCollection_Purchase Location': 'TextEdit', 'Maps - OSIDiscoveryCollection_Purchase Date': 'TextEdit', 'Maps - OSIDiscoveryCollection_Purchase Price': 'TextEdit', 'Maps - OSIDiscoveryCollection_Marked Price': 'TextEdit', 'Maps - OSIDiscoveryCollection_ISBN': 'TextEdit', 'Maps - OSIDiscoveryCollection_Notes': 'TextEdit', });
lyr_OSI_Holiday_25.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_WalesTouristMap_26.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Great_Treks_27.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Trail_Map_28.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_HalfInch_29.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_Revised_HalfInch_Contoured_30.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_RoadMap_31.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_LargeScaleRoadMap_32.set('fieldImages', {'fid': 'TextEdit', 'Sheet No': 'TextEdit', 'Title': 'TextEdit', 'Owned': 'TextEdit', });
lyr_ne_10m_admin_0_countries_0.set('fieldLabels', {'featurecla': 'no label', 'scalerank': 'no label', 'LABELRANK': 'no label', 'SOVEREIGNT': 'no label', 'SOV_A3': 'no label', 'ADM0_DIF': 'no label', 'LEVEL': 'no label', 'TYPE': 'no label', 'TLC': 'no label', 'ADMIN': 'no label', 'ADM0_A3': 'no label', 'GEOU_DIF': 'no label', 'GEOUNIT': 'no label', 'GU_A3': 'no label', 'SU_DIF': 'no label', 'SUBUNIT': 'no label', 'SU_A3': 'no label', 'BRK_DIFF': 'no label', 'NAME': 'no label', 'NAME_LONG': 'no label', 'BRK_A3': 'no label', 'BRK_NAME': 'no label', 'BRK_GROUP': 'no label', 'ABBREV': 'no label', 'POSTAL': 'no label', 'FORMAL_EN': 'no label', 'FORMAL_FR': 'no label', 'NAME_CIAWF': 'no label', 'NOTE_ADM0': 'no label', 'NOTE_BRK': 'no label', 'NAME_SORT': 'no label', 'NAME_ALT': 'no label', 'MAPCOLOR7': 'no label', 'MAPCOLOR8': 'no label', 'MAPCOLOR9': 'no label', 'MAPCOLOR13': 'no label', 'POP_EST': 'no label', 'POP_RANK': 'no label', 'POP_YEAR': 'no label', 'GDP_MD': 'no label', 'GDP_YEAR': 'no label', 'ECONOMY': 'no label', 'INCOME_GRP': 'no label', 'FIPS_10': 'no label', 'ISO_A2': 'no label', 'ISO_A2_EH': 'no label', 'ISO_A3': 'no label', 'ISO_A3_EH': 'no label', 'ISO_N3': 'no label', 'ISO_N3_EH': 'no label', 'UN_A3': 'no label', 'WB_A2': 'no label', 'WB_A3': 'no label', 'WOE_ID': 'no label', 'WOE_ID_EH': 'no label', 'WOE_NOTE': 'no label', 'ADM0_ISO': 'no label', 'ADM0_DIFF': 'no label', 'ADM0_TLC': 'no label', 'ADM0_A3_US': 'no label', 'ADM0_A3_FR': 'no label', 'ADM0_A3_RU': 'no label', 'ADM0_A3_ES': 'no label', 'ADM0_A3_CN': 'no label', 'ADM0_A3_TW': 'no label', 'ADM0_A3_IN': 'no label', 'ADM0_A3_NP': 'no label', 'ADM0_A3_PK': 'no label', 'ADM0_A3_DE': 'no label', 'ADM0_A3_GB': 'no label', 'ADM0_A3_BR': 'no label', 'ADM0_A3_IL': 'no label', 'ADM0_A3_PS': 'no label', 'ADM0_A3_SA': 'no label', 'ADM0_A3_EG': 'no label', 'ADM0_A3_MA': 'no label', 'ADM0_A3_PT': 'no label', 'ADM0_A3_AR': 'no label', 'ADM0_A3_JP': 'no label', 'ADM0_A3_KO': 'no label', 'ADM0_A3_VN': 'no label', 'ADM0_A3_TR': 'no label', 'ADM0_A3_ID': 'no label', 'ADM0_A3_PL': 'no label', 'ADM0_A3_GR': 'no label', 'ADM0_A3_IT': 'no label', 'ADM0_A3_NL': 'no label', 'ADM0_A3_SE': 'no label', 'ADM0_A3_BD': 'no label', 'ADM0_A3_UA': 'no label', 'ADM0_A3_UN': 'no label', 'ADM0_A3_WB': 'no label', 'CONTINENT': 'no label', 'REGION_UN': 'no label', 'SUBREGION': 'no label', 'REGION_WB': 'no label', 'NAME_LEN': 'no label', 'LONG_LEN': 'no label', 'ABBREV_LEN': 'no label', 'TINY': 'no label', 'HOMEPART': 'no label', 'MIN_ZOOM': 'no label', 'MIN_LABEL': 'no label', 'MAX_LABEL': 'no label', 'LABEL_X': 'no label', 'LABEL_Y': 'no label', 'NE_ID': 'no label', 'WIKIDATAID': 'no label', 'NAME_AR': 'no label', 'NAME_BN': 'no label', 'NAME_DE': 'no label', 'NAME_EN': 'no label', 'NAME_ES': 'no label', 'NAME_FA': 'no label', 'NAME_FR': 'no label', 'NAME_EL': 'no label', 'NAME_HE': 'no label', 'NAME_HI': 'no label', 'NAME_HU': 'no label', 'NAME_ID': 'no label', 'NAME_IT': 'no label', 'NAME_JA': 'no label', 'NAME_KO': 'no label', 'NAME_NL': 'no label', 'NAME_PL': 'no label', 'NAME_PT': 'no label', 'NAME_RU': 'no label', 'NAME_SV': 'no label', 'NAME_TR': 'no label', 'NAME_UK': 'no label', 'NAME_UR': 'no label', 'NAME_VI': 'no label', 'NAME_ZH': 'no label', 'NAME_ZHT': 'no label', 'FCLASS_ISO': 'no label', 'TLC_DIFF': 'no label', 'FCLASS_TLC': 'no label', 'FCLASS_US': 'no label', 'FCLASS_FR': 'no label', 'FCLASS_RU': 'no label', 'FCLASS_ES': 'no label', 'FCLASS_CN': 'no label', 'FCLASS_TW': 'no label', 'FCLASS_IN': 'no label', 'FCLASS_NP': 'no label', 'FCLASS_PK': 'no label', 'FCLASS_DE': 'no label', 'FCLASS_GB': 'no label', 'FCLASS_BR': 'no label', 'FCLASS_IL': 'no label', 'FCLASS_PS': 'no label', 'FCLASS_SA': 'no label', 'FCLASS_EG': 'no label', 'FCLASS_MA': 'no label', 'FCLASS_PT': 'no label', 'FCLASS_AR': 'no label', 'FCLASS_JP': 'no label', 'FCLASS_KO': 'no label', 'FCLASS_VN': 'no label', 'FCLASS_TR': 'no label', 'FCLASS_ID': 'no label', 'FCLASS_PL': 'no label', 'FCLASS_GR': 'no label', 'FCLASS_IT': 'no label', 'FCLASS_NL': 'no label', 'FCLASS_SE': 'no label', 'FCLASS_BD': 'no label', 'FCLASS_UA': 'no label', });
lyr_OneInchNewPopularEdition_2.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Owned': 'no label', 'Maps - OneInchNewPopularCollection_Issuer': 'no label', 'Maps - OneInchNewPopularCollection_Series': 'no label', 'Maps - OneInchNewPopularCollection_Format': 'no label', 'Maps - OneInchNewPopularCollection_Medium': 'no label', 'Maps - OneInchNewPopularCollection_Scale': 'no label', 'Maps - OneInchNewPopularCollection_Year': 'no label', 'Maps - OneInchNewPopularCollection_Edition': 'no label', 'Maps - OneInchNewPopularCollection_Title': 'no label', 'Maps - OneInchNewPopularCollection_Purchase Location': 'no label', 'Maps - OneInchNewPopularCollection_Purchase Date': 'no label', 'Maps - OneInchNewPopularCollection_Purchase Price': 'no label', 'Maps - OneInchNewPopularCollection_Marked Price': 'no label', 'Maps - OneInchNewPopularCollection_ISBN': 'no label', 'Maps - OneInchNewPopularCollection_Notes': 'no label', });
lyr_OneInchSeventhSeries_3.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Owned': 'no label', 'Maps - OneInchSeventhCollection_Issuer': 'no label', 'Maps - OneInchSeventhCollection_Series': 'no label', 'Maps - OneInchSeventhCollection_Format': 'no label', 'Maps - OneInchSeventhCollection_Medium': 'no label', 'Maps - OneInchSeventhCollection_Scale': 'no label', 'Maps - OneInchSeventhCollection_Year': 'no label', 'Maps - OneInchSeventhCollection_Edition': 'no label', 'Maps - OneInchSeventhCollection_Title': 'no label', 'Maps - OneInchSeventhCollection_Purchase Location': 'no label', 'Maps - OneInchSeventhCollection_Purchase Date': 'no label', 'Maps - OneInchSeventhCollection_Purchase Price': 'no label', 'Maps - OneInchSeventhCollection_Marked Price': 'no label', 'Maps - OneInchSeventhCollection_ISBN': 'no label', 'Maps - OneInchSeventhCollection_Notes': 'no label', });
lyr_OneInchPopularEditionScotland_4.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Owned': 'no label', 'Maps - OneInchPopularScotlandCollection_Issuer': 'no label', 'Maps - OneInchPopularScotlandCollection_Series': 'no label', 'Maps - OneInchPopularScotlandCollection_Format': 'no label', 'Maps - OneInchPopularScotlandCollection_Medium': 'no label', 'Maps - OneInchPopularScotlandCollection_Scale': 'no label', 'Maps - OneInchPopularScotlandCollection_Year': 'no label', 'Maps - OneInchPopularScotlandCollection_Edition': 'no label', 'Maps - OneInchPopularScotlandCollection_Title': 'no label', 'Maps - OneInchPopularScotlandCollection_Purchase Location': 'no label', 'Maps - OneInchPopularScotlandCollection_Purchase Date': 'no label', 'Maps - OneInchPopularScotlandCollection_Purchase Price': 'no label', 'Maps - OneInchPopularScotlandCollection_Marked Price': 'no label', 'Maps - OneInchPopularScotlandCollection_ISBN': 'no label', 'Maps - OneInchPopularScotlandCollection_Notes': 'no label', 'Maps - OneInchPopularScotlandCollection_field_16': 'no label', });
lyr_HalfInch_5.set('fieldLabels', {'fid': 'no label', 'SheetNo': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Routemaster_6.set('fieldLabels', {'fid': 'no label', 'SheetNo': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Tour_7.set('fieldLabels', {'fid': 'no label', 'SheetNo': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Travelmaster_8.set('fieldLabels', {'fid': 'no label', 'SheetNo': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Explorer_9.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_QuarterInchMapofGreatBritain_10.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_125000_Provisional_Edition_11.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Fifth_Relief_Edition_12.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Extraordinary_Map_Popular_Edition_13.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_SpecialSheetsTouristMaps_14.set('fieldLabels', {'fid': 'no label', 'SheeNo': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Landranger_15.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Name': 'hidden field', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'Owned': 'hidden field', 'Maps - LandrangerCollection_Issuer': 'hidden field', 'Maps - LandrangerCollection_Series': 'hidden field', 'Maps - LandrangerCollection_Format': 'hidden field', 'Maps - LandrangerCollection_Medium': 'hidden field', 'Maps - LandrangerCollection_Scale': 'hidden field', 'Maps - LandrangerCollection_Year': 'hidden field', 'Maps - LandrangerCollection_Edition': 'hidden field', 'Maps - LandrangerCollection_Title': 'hidden field', 'Maps - LandrangerCollection_Purchase Location': 'hidden field', 'Maps - LandrangerCollection_Purchase Date': 'hidden field', 'Maps - LandrangerCollection_Purchase Price': 'hidden field', 'Maps - LandrangerCollection_Marked Price': 'hidden field', 'Maps - LandrangerCollection_ISBN': 'hidden field', 'Maps - LandrangerCollection_Notes': 'hidden field', });
lyr_Provisional_16.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Owned': 'no label', 'Maps - ProvisionalCollection_Issuer': 'no label', 'Maps - ProvisionalCollection_Series': 'no label', 'Maps - ProvisionalCollection_Format': 'no label', 'Maps - ProvisionalCollection_Medium': 'no label', 'Maps - ProvisionalCollection_Scale': 'no label', 'Maps - ProvisionalCollection_Year': 'no label', 'Maps - ProvisionalCollection_Edition': 'no label', 'Maps - ProvisionalCollection_Title': 'no label', 'Maps - ProvisionalCollection_Purchase Location': 'no label', 'Maps - ProvisionalCollection_Purchase Date': 'no label', 'Maps - ProvisionalCollection_Purchase Price': 'no label', 'Maps - ProvisionalCollection_Marked Price': 'no label', 'Maps - ProvisionalCollection_ISBN': 'no label', 'Maps - ProvisionalCollection_Notes': 'no label', });
lyr_Touring_17.set('fieldLabels', {'fid': 'no label', 'SheetNo': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Outdoor_Leisure_19721983_18.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Outdoor_Leisure_19841991_19.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Outdoor_Leisure_19921998_20.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Archeological_Historical_21.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Pathfinder_22.set('fieldLabels', {'fid': 'no label', 'SheetNo': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_RoadMap_23.set('fieldLabels', {'fid': 'no label', 'SheetNo': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_MapCollectionOSI_Discovery_24.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Owned': 'no label', 'Maps - OSIDiscoveryCollection_Issuer': 'no label', 'Maps - OSIDiscoveryCollection_Series': 'no label', 'Maps - OSIDiscoveryCollection_Format': 'no label', 'Maps - OSIDiscoveryCollection_Medium': 'no label', 'Maps - OSIDiscoveryCollection_Scale': 'no label', 'Maps - OSIDiscoveryCollection_Year': 'no label', 'Maps - OSIDiscoveryCollection_Edition': 'no label', 'Maps - OSIDiscoveryCollection_Title': 'no label', 'Maps - OSIDiscoveryCollection_Purchase Location': 'no label', 'Maps - OSIDiscoveryCollection_Purchase Date': 'no label', 'Maps - OSIDiscoveryCollection_Purchase Price': 'no label', 'Maps - OSIDiscoveryCollection_Marked Price': 'no label', 'Maps - OSIDiscoveryCollection_ISBN': 'no label', 'Maps - OSIDiscoveryCollection_Notes': 'no label', });
lyr_OSI_Holiday_25.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_WalesTouristMap_26.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Great_Treks_27.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Trail_Map_28.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_HalfInch_29.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_Revised_HalfInch_Contoured_30.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_RoadMap_31.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_LargeScaleRoadMap_32.set('fieldLabels', {'fid': 'no label', 'Sheet No': 'no label', 'Title': 'no label', 'Owned': 'no label', });
lyr_LargeScaleRoadMap_32.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
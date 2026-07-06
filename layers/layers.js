ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3795").setExtent([39198.035318, 151834.316367, 512139.035318, 402072.761720]);
var wms_layers = [];

var format_PR_TODOS_LEVANTAMIENTOS_0 = new ol.format.GeoJSON();
var features_PR_TODOS_LEVANTAMIENTOS_0 = format_PR_TODOS_LEVANTAMIENTOS_0.readFeatures(json_PR_TODOS_LEVANTAMIENTOS_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3795'});
var jsonSource_PR_TODOS_LEVANTAMIENTOS_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PR_TODOS_LEVANTAMIENTOS_0.addFeatures(features_PR_TODOS_LEVANTAMIENTOS_0);
var lyr_PR_TODOS_LEVANTAMIENTOS_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PR_TODOS_LEVANTAMIENTOS_0, 
                style: style_PR_TODOS_LEVANTAMIENTOS_0,
                popuplayertitle: 'PR_TODOS_LEVANTAMIENTOS',
                interactive: true,
                title: '<img src="styles/legend/PR_TODOS_LEVANTAMIENTOS_0.png" /> PR_TODOS_LEVANTAMIENTOS'
            });

        var lyr_GoogleSatelite_1 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_PR_TODOS_PETROLEO_GAS_2 = new ol.format.GeoJSON();
var features_PR_TODOS_PETROLEO_GAS_2 = format_PR_TODOS_PETROLEO_GAS_2.readFeatures(json_PR_TODOS_PETROLEO_GAS_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3795'});
var jsonSource_PR_TODOS_PETROLEO_GAS_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PR_TODOS_PETROLEO_GAS_2.addFeatures(features_PR_TODOS_PETROLEO_GAS_2);
var lyr_PR_TODOS_PETROLEO_GAS_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PR_TODOS_PETROLEO_GAS_2, 
                style: style_PR_TODOS_PETROLEO_GAS_2,
                popuplayertitle: 'PR_TODOS_PETROLEO_GAS',
                interactive: true,
                title: '<img src="styles/legend/PR_TODOS_PETROLEO_GAS_2.png" /> PR_TODOS_PETROLEO_GAS'
            });
var format_PR_TODOS_MINERALESNOMETALICOS_3 = new ol.format.GeoJSON();
var features_PR_TODOS_MINERALESNOMETALICOS_3 = format_PR_TODOS_MINERALESNOMETALICOS_3.readFeatures(json_PR_TODOS_MINERALESNOMETALICOS_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3795'});
var jsonSource_PR_TODOS_MINERALESNOMETALICOS_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PR_TODOS_MINERALESNOMETALICOS_3.addFeatures(features_PR_TODOS_MINERALESNOMETALICOS_3);
var lyr_PR_TODOS_MINERALESNOMETALICOS_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PR_TODOS_MINERALESNOMETALICOS_3, 
                style: style_PR_TODOS_MINERALESNOMETALICOS_3,
                popuplayertitle: 'PR_TODOS_MINERALES NO METALICOS',
                interactive: true,
                title: '<img src="styles/legend/PR_TODOS_MINERALESNOMETALICOS_3.png" /> PR_TODOS_MINERALES NO METALICOS'
            });
var format_PR_TODOS_MINERALESMETALICOS_4 = new ol.format.GeoJSON();
var features_PR_TODOS_MINERALESMETALICOS_4 = format_PR_TODOS_MINERALESMETALICOS_4.readFeatures(json_PR_TODOS_MINERALESMETALICOS_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3795'});
var jsonSource_PR_TODOS_MINERALESMETALICOS_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PR_TODOS_MINERALESMETALICOS_4.addFeatures(features_PR_TODOS_MINERALESMETALICOS_4);
var lyr_PR_TODOS_MINERALESMETALICOS_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PR_TODOS_MINERALESMETALICOS_4, 
                style: style_PR_TODOS_MINERALESMETALICOS_4,
                popuplayertitle: 'PR_TODOS_MINERALES METALICOS',
                interactive: true,
                title: '<img src="styles/legend/PR_TODOS_MINERALESMETALICOS_4.png" /> PR_TODOS_MINERALES METALICOS'
            });
var format_PR_TODOS_MEDIOAMBIENTE_5 = new ol.format.GeoJSON();
var features_PR_TODOS_MEDIOAMBIENTE_5 = format_PR_TODOS_MEDIOAMBIENTE_5.readFeatures(json_PR_TODOS_MEDIOAMBIENTE_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3795'});
var jsonSource_PR_TODOS_MEDIOAMBIENTE_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PR_TODOS_MEDIOAMBIENTE_5.addFeatures(features_PR_TODOS_MEDIOAMBIENTE_5);
var lyr_PR_TODOS_MEDIOAMBIENTE_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PR_TODOS_MEDIOAMBIENTE_5, 
                style: style_PR_TODOS_MEDIOAMBIENTE_5,
                popuplayertitle: 'PR_TODOS_MEDIOAMBIENTE',
                interactive: true,
                title: '<img src="styles/legend/PR_TODOS_MEDIOAMBIENTE_5.png" /> PR_TODOS_MEDIOAMBIENTE'
            });
var format_PR_TODOS_AGUASYFANGOS_6 = new ol.format.GeoJSON();
var features_PR_TODOS_AGUASYFANGOS_6 = format_PR_TODOS_AGUASYFANGOS_6.readFeatures(json_PR_TODOS_AGUASYFANGOS_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3795'});
var jsonSource_PR_TODOS_AGUASYFANGOS_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PR_TODOS_AGUASYFANGOS_6.addFeatures(features_PR_TODOS_AGUASYFANGOS_6);
var lyr_PR_TODOS_AGUASYFANGOS_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PR_TODOS_AGUASYFANGOS_6, 
                style: style_PR_TODOS_AGUASYFANGOS_6,
                popuplayertitle: 'PR_TODOS_AGUAS Y FANGOS',
                interactive: true,
                title: '<img src="styles/legend/PR_TODOS_AGUASYFANGOS_6.png" /> PR_TODOS_AGUAS Y FANGOS'
            });
var format_PR_TODOS_BD_7 = new ol.format.GeoJSON();
var features_PR_TODOS_BD_7 = format_PR_TODOS_BD_7.readFeatures(json_PR_TODOS_BD_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3795'});
var jsonSource_PR_TODOS_BD_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PR_TODOS_BD_7.addFeatures(features_PR_TODOS_BD_7);
var lyr_PR_TODOS_BD_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PR_TODOS_BD_7, 
                style: style_PR_TODOS_BD_7,
                popuplayertitle: 'PR_TODOS_BD',
                interactive: true,
                title: '<img src="styles/legend/PR_TODOS_BD_7.png" /> PR_TODOS_BD'
            });

lyr_PR_TODOS_LEVANTAMIENTOS_0.setVisible(false);lyr_GoogleSatelite_1.setVisible(true);lyr_PR_TODOS_PETROLEO_GAS_2.setVisible(false);lyr_PR_TODOS_MINERALESNOMETALICOS_3.setVisible(false);lyr_PR_TODOS_MINERALESMETALICOS_4.setVisible(true);lyr_PR_TODOS_MEDIOAMBIENTE_5.setVisible(false);lyr_PR_TODOS_AGUASYFANGOS_6.setVisible(false);lyr_PR_TODOS_BD_7.setVisible(true);
var layersList = [lyr_PR_TODOS_LEVANTAMIENTOS_0,lyr_GoogleSatelite_1,lyr_PR_TODOS_PETROLEO_GAS_2,lyr_PR_TODOS_MINERALESNOMETALICOS_3,lyr_PR_TODOS_MINERALESMETALICOS_4,lyr_PR_TODOS_MEDIOAMBIENTE_5,lyr_PR_TODOS_AGUASYFANGOS_6,lyr_PR_TODOS_BD_7];
lyr_PR_TODOS_LEVANTAMIENTOS_0.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'CodSector': 'CodSector', 'Novertice': 'Novertice', 'GE_TODOS_AUTOR_A¥O': 'GE_TODOS_AUTOR_A¥O', 'GE_TODOS_AUTOR_TITUO': 'GE_TODOS_AUTOR_TITUO', 'GE_TODOS_AUTOR_PLANCHETAS': 'GE_TODOS_AUTOR_PLANCHETAS', 'GE_TODOS_AUTOR_MATERIA': 'GE_TODOS_AUTOR_MATERIA', 'GE_TODOS_AUTOR_AUTOR': 'GE_TODOS_AUTOR_AUTOR', });
lyr_PR_TODOS_PETROLEO_GAS_2.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'CodSector': 'CodSector', 'Novertice': 'Novertice', 'GE_TODOS_AUTOR_A¥O': 'GE_TODOS_AUTOR_A¥O', 'GE_TODOS_AUTOR_TITUO': 'GE_TODOS_AUTOR_TITUO', 'GE_TODOS_AUTOR_PLANCHETAS': 'GE_TODOS_AUTOR_PLANCHETAS', 'GE_TODOS_AUTOR_MATERIA': 'GE_TODOS_AUTOR_MATERIA', 'GE_TODOS_AUTOR_AUTOR': 'GE_TODOS_AUTOR_AUTOR', });
lyr_PR_TODOS_MINERALESNOMETALICOS_3.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'CodSector': 'CodSector', 'Novertice': 'Novertice', 'AÑO': 'AÑO', 'TITULO': 'TITULO', 'PLANCHETA': 'PLANCHETA', 'MATERIA': 'MATERIA', 'AUTOR': 'AUTOR', 'PR_SECTOR_': 'PR_SECTOR_', 'PR_SECTO_1': 'PR_SECTO_1', });
lyr_PR_TODOS_MINERALESMETALICOS_4.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'CodSector': 'CodSector', 'Novertice': 'Novertice', 'AÑO': 'AÑO', 'TITULO': 'TITULO', 'PLANCHETA': 'PLANCHETA', 'MATERIA': 'MATERIA', 'AUTOR': 'AUTOR', 'PR_SECTOR_': 'PR_SECTOR_', 'PR_SECTO_1': 'PR_SECTO_1', });
lyr_PR_TODOS_MEDIOAMBIENTE_5.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'CodSector': 'CodSector', 'Novertice': 'Novertice', 'AÑO': 'AÑO', 'TITULO': 'TITULO', 'PLANCHETA': 'PLANCHETA', 'MATERIA': 'MATERIA', 'AUTOR': 'AUTOR', 'PR_SECTOR_': 'PR_SECTOR_', 'PR_SECTO_1': 'PR_SECTO_1', });
lyr_PR_TODOS_AGUASYFANGOS_6.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'CodSector': 'CodSector', 'Novertice': 'Novertice', 'AÑO': 'AÑO', 'TITULO': 'TITULO', 'PLANCHETA': 'PLANCHETA', 'MATERIA': 'MATERIA', 'AUTOR': 'AUTOR', 'PR_SECTOR_': 'PR_SECTOR_', 'PR_SECTO_1': 'PR_SECTO_1', });
lyr_PR_TODOS_BD_7.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'CodSector': 'CodSector', 'Novertice': 'Novertice', 'AÑO': 'AÑO', 'TITULO': 'TITULO', 'PLANCHETA': 'PLANCHETA', 'MATERIA': 'MATERIA', 'AUTOR': 'AUTOR', 'PR_SECTOR_': 'PR_SECTOR_', 'PR_SECTO_1': 'PR_SECTO_1', });
lyr_PR_TODOS_LEVANTAMIENTOS_0.set('fieldImages', {'INVENTARIO': 'Range', 'CodSector': 'Range', 'Novertice': 'Range', 'GE_TODOS_AUTOR_A¥O': 'TextEdit', 'GE_TODOS_AUTOR_TITUO': 'TextEdit', 'GE_TODOS_AUTOR_PLANCHETAS': 'TextEdit', 'GE_TODOS_AUTOR_MATERIA': 'TextEdit', 'GE_TODOS_AUTOR_AUTOR': 'TextEdit', });
lyr_PR_TODOS_PETROLEO_GAS_2.set('fieldImages', {'INVENTARIO': 'Range', 'CodSector': 'Range', 'Novertice': 'Range', 'GE_TODOS_AUTOR_A¥O': 'TextEdit', 'GE_TODOS_AUTOR_TITUO': 'TextEdit', 'GE_TODOS_AUTOR_PLANCHETAS': 'TextEdit', 'GE_TODOS_AUTOR_MATERIA': 'TextEdit', 'GE_TODOS_AUTOR_AUTOR': 'TextEdit', });
lyr_PR_TODOS_MINERALESNOMETALICOS_3.set('fieldImages', {'INVENTARIO': 'Range', 'CodSector': 'Range', 'Novertice': 'Range', 'AÑO': 'TextEdit', 'TITULO': 'TextEdit', 'PLANCHETA': 'TextEdit', 'MATERIA': 'TextEdit', 'AUTOR': 'TextEdit', 'PR_SECTOR_': 'TextEdit', 'PR_SECTO_1': 'TextEdit', });
lyr_PR_TODOS_MINERALESMETALICOS_4.set('fieldImages', {'INVENTARIO': 'Range', 'CodSector': 'Range', 'Novertice': 'Range', 'AÑO': 'TextEdit', 'TITULO': 'TextEdit', 'PLANCHETA': 'TextEdit', 'MATERIA': 'TextEdit', 'AUTOR': 'TextEdit', 'PR_SECTOR_': 'TextEdit', 'PR_SECTO_1': 'TextEdit', });
lyr_PR_TODOS_MEDIOAMBIENTE_5.set('fieldImages', {'INVENTARIO': 'Range', 'CodSector': 'Range', 'Novertice': 'Range', 'AÑO': 'TextEdit', 'TITULO': 'TextEdit', 'PLANCHETA': 'TextEdit', 'MATERIA': 'TextEdit', 'AUTOR': 'TextEdit', 'PR_SECTOR_': 'TextEdit', 'PR_SECTO_1': 'TextEdit', });
lyr_PR_TODOS_AGUASYFANGOS_6.set('fieldImages', {'INVENTARIO': 'Range', 'CodSector': 'Range', 'Novertice': 'Range', 'AÑO': 'TextEdit', 'TITULO': 'TextEdit', 'PLANCHETA': 'TextEdit', 'MATERIA': 'TextEdit', 'AUTOR': 'TextEdit', 'PR_SECTOR_': 'TextEdit', 'PR_SECTO_1': 'TextEdit', });
lyr_PR_TODOS_BD_7.set('fieldImages', {'INVENTARIO': 'Range', 'CodSector': 'Range', 'Novertice': 'Range', 'AÑO': 'TextEdit', 'TITULO': 'TextEdit', 'PLANCHETA': 'TextEdit', 'MATERIA': 'TextEdit', 'AUTOR': 'TextEdit', 'PR_SECTOR_': 'TextEdit', 'PR_SECTO_1': 'TextEdit', });
lyr_PR_TODOS_LEVANTAMIENTOS_0.set('fieldLabels', {'INVENTARIO': 'inline label - always visible', 'CodSector': 'hidden field', 'Novertice': 'inline label - always visible', 'GE_TODOS_AUTOR_A¥O': 'inline label - always visible', 'GE_TODOS_AUTOR_TITUO': 'inline label - always visible', 'GE_TODOS_AUTOR_PLANCHETAS': 'inline label - always visible', 'GE_TODOS_AUTOR_MATERIA': 'inline label - always visible', 'GE_TODOS_AUTOR_AUTOR': 'inline label - always visible', });
lyr_PR_TODOS_PETROLEO_GAS_2.set('fieldLabels', {'INVENTARIO': 'inline label - always visible', 'CodSector': 'hidden field', 'Novertice': 'inline label - always visible', 'GE_TODOS_AUTOR_A¥O': 'inline label - always visible', 'GE_TODOS_AUTOR_TITUO': 'inline label - always visible', 'GE_TODOS_AUTOR_PLANCHETAS': 'inline label - always visible', 'GE_TODOS_AUTOR_MATERIA': 'inline label - always visible', 'GE_TODOS_AUTOR_AUTOR': 'inline label - always visible', });
lyr_PR_TODOS_MINERALESNOMETALICOS_3.set('fieldLabels', {'INVENTARIO': 'inline label - always visible', 'CodSector': 'hidden field', 'Novertice': 'inline label - always visible', 'AÑO': 'inline label - always visible', 'TITULO': 'inline label - always visible', 'PLANCHETA': 'inline label - always visible', 'MATERIA': 'inline label - always visible', 'AUTOR': 'inline label - always visible', 'PR_SECTOR_': 'inline label - always visible', 'PR_SECTO_1': 'inline label - always visible', });
lyr_PR_TODOS_MINERALESMETALICOS_4.set('fieldLabels', {'INVENTARIO': 'inline label - always visible', 'CodSector': 'hidden field', 'Novertice': 'inline label - always visible', 'AÑO': 'inline label - always visible', 'TITULO': 'inline label - always visible', 'PLANCHETA': 'inline label - always visible', 'MATERIA': 'inline label - always visible', 'AUTOR': 'inline label - always visible', 'PR_SECTOR_': 'inline label - always visible', 'PR_SECTO_1': 'inline label - always visible', });
lyr_PR_TODOS_MEDIOAMBIENTE_5.set('fieldLabels', {'INVENTARIO': 'inline label - always visible', 'CodSector': 'inline label - always visible', 'Novertice': 'inline label - always visible', 'AÑO': 'inline label - always visible', 'TITULO': 'inline label - always visible', 'PLANCHETA': 'inline label - always visible', 'MATERIA': 'inline label - always visible', 'AUTOR': 'inline label - always visible', 'PR_SECTOR_': 'inline label - always visible', 'PR_SECTO_1': 'inline label - always visible', });
lyr_PR_TODOS_AGUASYFANGOS_6.set('fieldLabels', {'INVENTARIO': 'inline label - always visible', 'CodSector': 'inline label - always visible', 'Novertice': 'inline label - always visible', 'AÑO': 'inline label - always visible', 'TITULO': 'inline label - always visible', 'PLANCHETA': 'inline label - always visible', 'MATERIA': 'inline label - always visible', 'AUTOR': 'inline label - always visible', 'PR_SECTOR_': 'inline label - always visible', 'PR_SECTO_1': 'inline label - always visible', });
lyr_PR_TODOS_BD_7.set('fieldLabels', {'INVENTARIO': 'inline label - always visible', 'CodSector': 'inline label - always visible', 'Novertice': 'inline label - always visible', 'AÑO': 'inline label - visible with data', 'TITULO': 'inline label - always visible', 'PLANCHETA': 'inline label - always visible', 'MATERIA': 'inline label - always visible', 'AUTOR': 'inline label - always visible', 'PR_SECTOR_': 'inline label - always visible', 'PR_SECTO_1': 'inline label - always visible', });
lyr_PR_TODOS_BD_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
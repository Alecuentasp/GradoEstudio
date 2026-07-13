var wms_layers = [];


        var lyr_GoogleSatelite_0 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_PETROLEOYGAS_1 = new ol.format.GeoJSON();
var features_PETROLEOYGAS_1 = format_PETROLEOYGAS_1.readFeatures(json_PETROLEOYGAS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PETROLEOYGAS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PETROLEOYGAS_1.addFeatures(features_PETROLEOYGAS_1);
var lyr_PETROLEOYGAS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PETROLEOYGAS_1, 
                style: style_PETROLEOYGAS_1,
                popuplayertitle: 'PETROLEO Y GAS',
                interactive: true,
                title: '<img src="styles/legend/PETROLEOYGAS_1.png" /> PETROLEO Y GAS'
            });
var format_AGUASYFANGOS_2 = new ol.format.GeoJSON();
var features_AGUASYFANGOS_2 = format_AGUASYFANGOS_2.readFeatures(json_AGUASYFANGOS_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AGUASYFANGOS_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AGUASYFANGOS_2.addFeatures(features_AGUASYFANGOS_2);
var lyr_AGUASYFANGOS_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AGUASYFANGOS_2, 
                style: style_AGUASYFANGOS_2,
                popuplayertitle: 'AGUAS Y FANGOS',
                interactive: true,
                title: '<img src="styles/legend/AGUASYFANGOS_2.png" /> AGUAS Y FANGOS'
            });
var format_TRABAJOSGEOFISICOS_3 = new ol.format.GeoJSON();
var features_TRABAJOSGEOFISICOS_3 = format_TRABAJOSGEOFISICOS_3.readFeatures(json_TRABAJOSGEOFISICOS_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TRABAJOSGEOFISICOS_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TRABAJOSGEOFISICOS_3.addFeatures(features_TRABAJOSGEOFISICOS_3);
var lyr_TRABAJOSGEOFISICOS_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TRABAJOSGEOFISICOS_3, 
                style: style_TRABAJOSGEOFISICOS_3,
                popuplayertitle: 'TRABAJOS GEOFISICOS',
                interactive: true,
                title: '<img src="styles/legend/TRABAJOSGEOFISICOS_3.png" /> TRABAJOS GEOFISICOS'
            });
var format_LEVANTAMIENTOS_4 = new ol.format.GeoJSON();
var features_LEVANTAMIENTOS_4 = format_LEVANTAMIENTOS_4.readFeatures(json_LEVANTAMIENTOS_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LEVANTAMIENTOS_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LEVANTAMIENTOS_4.addFeatures(features_LEVANTAMIENTOS_4);
var lyr_LEVANTAMIENTOS_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LEVANTAMIENTOS_4, 
                style: style_LEVANTAMIENTOS_4,
                popuplayertitle: 'LEVANTAMIENTOS',
                interactive: true,
                title: '<img src="styles/legend/LEVANTAMIENTOS_4.png" /> LEVANTAMIENTOS'
            });
var format_YACIMIENTOSNOMETALICOS_5 = new ol.format.GeoJSON();
var features_YACIMIENTOSNOMETALICOS_5 = format_YACIMIENTOSNOMETALICOS_5.readFeatures(json_YACIMIENTOSNOMETALICOS_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_YACIMIENTOSNOMETALICOS_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_YACIMIENTOSNOMETALICOS_5.addFeatures(features_YACIMIENTOSNOMETALICOS_5);
var lyr_YACIMIENTOSNOMETALICOS_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_YACIMIENTOSNOMETALICOS_5, 
                style: style_YACIMIENTOSNOMETALICOS_5,
                popuplayertitle: 'YACIMIENTOS NO METALICOS',
                interactive: true,
                title: '<img src="styles/legend/YACIMIENTOSNOMETALICOS_5.png" /> YACIMIENTOS NO METALICOS'
            });
var format_YACIMIENTOSMETALICOS_6 = new ol.format.GeoJSON();
var features_YACIMIENTOSMETALICOS_6 = format_YACIMIENTOSMETALICOS_6.readFeatures(json_YACIMIENTOSMETALICOS_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_YACIMIENTOSMETALICOS_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_YACIMIENTOSMETALICOS_6.addFeatures(features_YACIMIENTOSMETALICOS_6);
var lyr_YACIMIENTOSMETALICOS_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_YACIMIENTOSMETALICOS_6, 
                style: style_YACIMIENTOSMETALICOS_6,
                popuplayertitle: 'YACIMIENTOS METALICOS',
                interactive: true,
                title: '<img src="styles/legend/YACIMIENTOSMETALICOS_6.png" /> YACIMIENTOS METALICOS'
            });
var format_MINERALESNOMETALICOS_7 = new ol.format.GeoJSON();
var features_MINERALESNOMETALICOS_7 = format_MINERALESNOMETALICOS_7.readFeatures(json_MINERALESNOMETALICOS_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MINERALESNOMETALICOS_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MINERALESNOMETALICOS_7.addFeatures(features_MINERALESNOMETALICOS_7);
var lyr_MINERALESNOMETALICOS_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MINERALESNOMETALICOS_7, 
                style: style_MINERALESNOMETALICOS_7,
                popuplayertitle: 'MINERALES NO METALICOS',
                interactive: true,
                title: '<img src="styles/legend/MINERALESNOMETALICOS_7.png" /> MINERALES NO METALICOS'
            });
var format_MINERALESMETALICOS_8 = new ol.format.GeoJSON();
var features_MINERALESMETALICOS_8 = format_MINERALESMETALICOS_8.readFeatures(json_MINERALESMETALICOS_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MINERALESMETALICOS_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MINERALESMETALICOS_8.addFeatures(features_MINERALESMETALICOS_8);
var lyr_MINERALESMETALICOS_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MINERALESMETALICOS_8, 
                style: style_MINERALESMETALICOS_8,
                popuplayertitle: 'MINERALES METALICOS',
                interactive: true,
                title: '<img src="styles/legend/MINERALESMETALICOS_8.png" /> MINERALES METALICOS'
            });

lyr_GoogleSatelite_0.setVisible(true);lyr_PETROLEOYGAS_1.setVisible(false);lyr_AGUASYFANGOS_2.setVisible(false);lyr_TRABAJOSGEOFISICOS_3.setVisible(false);lyr_LEVANTAMIENTOS_4.setVisible(true);lyr_YACIMIENTOSNOMETALICOS_5.setVisible(true);lyr_YACIMIENTOSMETALICOS_6.setVisible(false);lyr_MINERALESNOMETALICOS_7.setVisible(true);lyr_MINERALESMETALICOS_8.setVisible(false);
var layersList = [lyr_GoogleSatelite_0,lyr_PETROLEOYGAS_1,lyr_AGUASYFANGOS_2,lyr_TRABAJOSGEOFISICOS_3,lyr_LEVANTAMIENTOS_4,lyr_YACIMIENTOSNOMETALICOS_5,lyr_YACIMIENTOSMETALICOS_6,lyr_MINERALESNOMETALICOS_7,lyr_MINERALESMETALICOS_8];
lyr_PETROLEOYGAS_1.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'AÑO': 'AÑO', 'TITUO': 'TITUO', 'PLANCHETA': 'PLANCHETA', 'AUTOR': 'AUTOR', 'SECTOR': 'SECTOR', 'Escala': 'Escala', 'Area': 'Area', 'Cono': 'Cono', 'CodSector': 'CodSector', 'MATERIA': 'MATERIA', 'Novertice': 'Novertice', });
lyr_AGUASYFANGOS_2.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'AÑO': 'AÑO', 'TITUO': 'TITUO', 'PLANCHETA': 'PLANCHETA', 'AUTOR': 'AUTOR', 'SECTOR': 'SECTOR', 'Escala': 'Escala', 'Area': 'Area', 'Cono': 'Cono', 'CodSector': 'CodSector', 'MATERIA': 'MATERIA', 'Novertice': 'Novertice', });
lyr_TRABAJOSGEOFISICOS_3.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'AÑO': 'AÑO', 'TITUO': 'TITUO', 'PLANCHETA': 'PLANCHETA', 'AUTOR': 'AUTOR', 'SECTOR': 'SECTOR', 'Escala': 'Escala', 'Area': 'Area', 'Cono': 'Cono', 'CodSector': 'CodSector', 'MATERIA': 'MATERIA', 'Novertice': 'Novertice', });
lyr_LEVANTAMIENTOS_4.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'AÑO': 'AÑO', 'TITUO': 'TITUO', 'PLANCHETA': 'PLANCHETA', 'AUTOR': 'AUTOR', 'SECTOR': 'SECTOR', 'Escala': 'Escala', 'Area': 'Area', 'Cono': 'Cono', 'CodSector': 'CodSector', 'MATERIA': 'MATERIA', 'Novertice': 'Novertice', });
lyr_YACIMIENTOSNOMETALICOS_5.set('fieldAliases', {'idbal': 'idbal', 'YACIMIENTO': 'YACIMIENTO', 'SECTOR': 'SECTOR', 'TIPO': 'TIPO', 'MAT_PRIMA': 'MAT_PRIMA', 'EMPRESA': 'EMPRESA', 'ESTATUS': 'ESTATUS', 'extracc': 'extracc', 'extraccNat': 'extraccNat', 'UM': 'UM', 'umtext': 'umtext', 'PAR_CALIDA': 'PAR_CALIDA', 'parametr_1': 'parametr_1', 'R_MEDIDOS': 'R_MEDIDOS', 'R_INDICADO': 'R_INDICADO', 'REC_MED_IN': 'REC_MED_IN', 'R_INFERIDO': 'R_INFERIDO', 'RESERVAS': 'RESERVAS', 'C1_M_I': 'C1_M_I', 'C2_M_I': 'C2_M_I', 'C3_M_I': 'C3_M_I', 'PAR_CAL1_M': 'PAR_CAL1_M', 'PAR_CAL2_M': 'PAR_CAL2_M', 'PAR_CAL3_M': 'PAR_CAL3_M', 'PAR_CAL1_I': 'PAR_CAL1_I', 'PAR_CAL2_I': 'PAR_CAL2_I', 'PAR_CAL3_I': 'PAR_CAL3_I', 'PAR_CAL1_1': 'PAR_CAL1_1', 'PAR_CAL2_1': 'PAR_CAL2_1', 'PAR_CAL3_1': 'PAR_CAL3_1', 'C1_R_M_I': 'C1_R_M_I', 'C2_R_M_I': 'C2_R_M_I', 'C3_R_M_I': 'C3_R_M_I', 'X': 'X', 'Y': 'Y', 'XNORTE': 'XNORTE', 'YNORTE': 'YNORTE', 'CONON': 'CONON', 'PROVINCIA': 'PROVINCIA', 'MUNICIPIO': 'MUNICIPIO', });
lyr_YACIMIENTOSMETALICOS_6.set('fieldAliases', {'idbal': 'idbal', 'YACIMIENTO': 'YACIMIENTO', 'SECTOR': 'SECTOR', 'TIPO': 'TIPO', 'MAT_PRIMA': 'MAT_PRIMA', 'EMPRESA': 'EMPRESA', 'ESTATUS': 'ESTATUS', 'extracc': 'extracc', 'extraccNat': 'extraccNat', 'UM': 'UM', 'umtext': 'umtext', 'parametros': 'parametros', 'parametr_1': 'parametr_1', 'Medidos': 'Medidos', 'Indicados': 'Indicados', 'R_MED_IN': 'R_MED_IN', 'R_INFERIDO': 'R_INFERIDO', 'Reservas_M': 'Reservas_M', 'C1_M_I': 'C1_M_I', 'C2_M_I': 'C2_M_I', 'C3_M_I': 'C3_M_I', 'C1_M': 'C1_M', 'C2_M': 'C2_M', 'C3_M': 'C3_M', 'C1_I': 'C1_I', 'C2_I': 'C2_I', 'C3_I': 'C3_I', 'C1_Inf': 'C1_Inf', 'C2_Inf': 'C2_Inf', 'C3_Inf': 'C3_Inf', 'C1_R_M_I': 'C1_R_M_I', 'C2_R_M_I': 'C2_R_M_I', 'C3_R_M_I': 'C3_R_M_I', 'X': 'X', 'Y': 'Y', 'XNORTE': 'XNORTE', 'YNORTE': 'YNORTE', 'CONON': 'CONON', 'PROVINCIA': 'PROVINCIA', 'MUNICIPIO': 'MUNICIPIO', });
lyr_MINERALESNOMETALICOS_7.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'AÑO': 'AÑO', 'TITUO': 'TITUO', 'PLANCHETA': 'PLANCHETA', 'AUTOR': 'AUTOR', 'SECTOR': 'SECTOR', 'Escala': 'Escala', 'Area': 'Area', 'Cono': 'Cono', 'CodSector': 'CodSector', 'MATERIA': 'MATERIA', 'Novertice': 'Novertice', });
lyr_MINERALESMETALICOS_8.set('fieldAliases', {'INVENTARIO': 'INVENTARIO', 'AÑO': 'AÑO', 'TITUO': 'TITUO', 'PLANCHETA': 'PLANCHETA', 'AUTOR': 'AUTOR', 'SECTOR': 'SECTOR', 'Escala': 'Escala', 'Area': 'Area', 'Cono': 'Cono', 'CodSector': 'CodSector', 'MATERIA': 'MATERIA', 'Novertice': 'Novertice', });
lyr_PETROLEOYGAS_1.set('fieldImages', {'INVENTARIO': 'Range', 'AÑO': 'Range', 'TITUO': 'TextEdit', 'PLANCHETA': 'TextEdit', 'AUTOR': 'TextEdit', 'SECTOR': 'TextEdit', 'Escala': 'TextEdit', 'Area': 'TextEdit', 'Cono': 'Range', 'CodSector': 'Range', 'MATERIA': 'TextEdit', 'Novertice': 'Range', });
lyr_AGUASYFANGOS_2.set('fieldImages', {'INVENTARIO': 'Range', 'AÑO': 'Range', 'TITUO': 'TextEdit', 'PLANCHETA': 'TextEdit', 'AUTOR': 'TextEdit', 'SECTOR': 'TextEdit', 'Escala': 'TextEdit', 'Area': 'TextEdit', 'Cono': 'Range', 'CodSector': 'Range', 'MATERIA': 'TextEdit', 'Novertice': 'Range', });
lyr_TRABAJOSGEOFISICOS_3.set('fieldImages', {'INVENTARIO': 'Range', 'AÑO': 'Range', 'TITUO': 'TextEdit', 'PLANCHETA': 'TextEdit', 'AUTOR': 'TextEdit', 'SECTOR': 'TextEdit', 'Escala': 'TextEdit', 'Area': 'TextEdit', 'Cono': 'Range', 'CodSector': 'Range', 'MATERIA': 'TextEdit', 'Novertice': 'Range', });
lyr_LEVANTAMIENTOS_4.set('fieldImages', {'INVENTARIO': 'Range', 'AÑO': 'Range', 'TITUO': 'TextEdit', 'PLANCHETA': 'TextEdit', 'AUTOR': 'TextEdit', 'SECTOR': 'TextEdit', 'Escala': 'TextEdit', 'Area': 'TextEdit', 'Cono': 'Range', 'CodSector': 'Range', 'MATERIA': 'TextEdit', 'Novertice': 'Range', });
lyr_YACIMIENTOSNOMETALICOS_5.set('fieldImages', {'idbal': 'Range', 'YACIMIENTO': 'TextEdit', 'SECTOR': 'TextEdit', 'TIPO': 'TextEdit', 'MAT_PRIMA': 'TextEdit', 'EMPRESA': 'TextEdit', 'ESTATUS': 'TextEdit', 'extracc': 'TextEdit', 'extraccNat': 'TextEdit', 'UM': 'TextEdit', 'umtext': 'TextEdit', 'PAR_CALIDA': 'TextEdit', 'parametr_1': 'TextEdit', 'R_MEDIDOS': 'TextEdit', 'R_INDICADO': 'TextEdit', 'REC_MED_IN': 'TextEdit', 'R_INFERIDO': 'TextEdit', 'RESERVAS': 'TextEdit', 'C1_M_I': 'TextEdit', 'C2_M_I': 'TextEdit', 'C3_M_I': 'TextEdit', 'PAR_CAL1_M': 'TextEdit', 'PAR_CAL2_M': 'TextEdit', 'PAR_CAL3_M': 'TextEdit', 'PAR_CAL1_I': 'TextEdit', 'PAR_CAL2_I': 'TextEdit', 'PAR_CAL3_I': 'TextEdit', 'PAR_CAL1_1': 'TextEdit', 'PAR_CAL2_1': 'TextEdit', 'PAR_CAL3_1': 'TextEdit', 'C1_R_M_I': 'TextEdit', 'C2_R_M_I': 'TextEdit', 'C3_R_M_I': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'XNORTE': 'TextEdit', 'YNORTE': 'TextEdit', 'CONON': 'TextEdit', 'PROVINCIA': 'TextEdit', 'MUNICIPIO': 'TextEdit', });
lyr_YACIMIENTOSMETALICOS_6.set('fieldImages', {'idbal': 'Range', 'YACIMIENTO': 'TextEdit', 'SECTOR': 'TextEdit', 'TIPO': 'TextEdit', 'MAT_PRIMA': 'TextEdit', 'EMPRESA': 'TextEdit', 'ESTATUS': 'TextEdit', 'extracc': 'TextEdit', 'extraccNat': 'TextEdit', 'UM': 'TextEdit', 'umtext': 'TextEdit', 'parametros': 'TextEdit', 'parametr_1': 'TextEdit', 'Medidos': 'TextEdit', 'Indicados': 'TextEdit', 'R_MED_IN': 'TextEdit', 'R_INFERIDO': 'TextEdit', 'Reservas_M': 'TextEdit', 'C1_M_I': 'TextEdit', 'C2_M_I': 'TextEdit', 'C3_M_I': 'TextEdit', 'C1_M': 'TextEdit', 'C2_M': 'TextEdit', 'C3_M': 'TextEdit', 'C1_I': 'TextEdit', 'C2_I': 'TextEdit', 'C3_I': 'TextEdit', 'C1_Inf': 'TextEdit', 'C2_Inf': 'TextEdit', 'C3_Inf': 'TextEdit', 'C1_R_M_I': 'TextEdit', 'C2_R_M_I': 'TextEdit', 'C3_R_M_I': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'XNORTE': 'TextEdit', 'YNORTE': 'TextEdit', 'CONON': 'TextEdit', 'PROVINCIA': 'TextEdit', 'MUNICIPIO': 'TextEdit', });
lyr_MINERALESNOMETALICOS_7.set('fieldImages', {'INVENTARIO': 'Range', 'AÑO': 'Range', 'TITUO': 'TextEdit', 'PLANCHETA': 'TextEdit', 'AUTOR': 'TextEdit', 'SECTOR': 'TextEdit', 'Escala': 'TextEdit', 'Area': 'TextEdit', 'Cono': 'Range', 'CodSector': 'Range', 'MATERIA': 'TextEdit', 'Novertice': 'Range', });
lyr_MINERALESMETALICOS_8.set('fieldImages', {'INVENTARIO': 'Range', 'AÑO': 'Range', 'TITUO': 'TextEdit', 'PLANCHETA': 'TextEdit', 'AUTOR': 'TextEdit', 'SECTOR': 'TextEdit', 'Escala': 'TextEdit', 'Area': 'TextEdit', 'Cono': 'Range', 'CodSector': 'Range', 'MATERIA': 'TextEdit', 'Novertice': 'Range', });
lyr_PETROLEOYGAS_1.set('fieldLabels', {'INVENTARIO': 'hidden field', 'AÑO': 'hidden field', 'TITUO': 'hidden field', 'PLANCHETA': 'hidden field', 'AUTOR': 'hidden field', 'SECTOR': 'hidden field', 'Escala': 'hidden field', 'Area': 'hidden field', 'Cono': 'hidden field', 'CodSector': 'hidden field', 'MATERIA': 'hidden field', 'Novertice': 'hidden field', });
lyr_AGUASYFANGOS_2.set('fieldLabels', {'INVENTARIO': 'inline label - always visible', 'AÑO': 'inline label - always visible', 'TITUO': 'inline label - always visible', 'PLANCHETA': 'inline label - always visible', 'AUTOR': 'inline label - always visible', 'SECTOR': 'inline label - always visible', 'Escala': 'inline label - always visible', 'Area': 'inline label - always visible', 'Cono': 'hidden field', 'CodSector': 'hidden field', 'MATERIA': 'hidden field', 'Novertice': 'hidden field', });
lyr_TRABAJOSGEOFISICOS_3.set('fieldLabels', {'INVENTARIO': 'inline label - always visible', 'AÑO': 'inline label - always visible', 'TITUO': 'inline label - always visible', 'PLANCHETA': 'inline label - always visible', 'AUTOR': 'inline label - always visible', 'SECTOR': 'inline label - always visible', 'Escala': 'inline label - always visible', 'Area': 'inline label - always visible', 'Cono': 'hidden field', 'CodSector': 'hidden field', 'MATERIA': 'hidden field', 'Novertice': 'hidden field', });
lyr_LEVANTAMIENTOS_4.set('fieldLabels', {'INVENTARIO': 'inline label - always visible', 'AÑO': 'inline label - always visible', 'TITUO': 'inline label - always visible', 'PLANCHETA': 'hidden field', 'AUTOR': 'inline label - always visible', 'SECTOR': 'inline label - always visible', 'Escala': 'inline label - always visible', 'Area': 'inline label - always visible', 'Cono': 'hidden field', 'CodSector': 'hidden field', 'MATERIA': 'hidden field', 'Novertice': 'hidden field', });
lyr_YACIMIENTOSNOMETALICOS_5.set('fieldLabels', {'idbal': 'hidden field', 'YACIMIENTO': 'inline label - always visible', 'SECTOR': 'inline label - always visible', 'TIPO': 'inline label - always visible', 'MAT_PRIMA': 'inline label - always visible', 'EMPRESA': 'inline label - always visible', 'ESTATUS': 'inline label - always visible', 'extracc': 'hidden field', 'extraccNat': 'hidden field', 'UM': 'inline label - always visible', 'umtext': 'hidden field', 'PAR_CALIDA': 'hidden field', 'parametr_1': 'hidden field', 'R_MEDIDOS': 'hidden field', 'R_INDICADO': 'hidden field', 'REC_MED_IN': 'inline label - always visible', 'R_INFERIDO': 'inline label - always visible', 'RESERVAS': 'inline label - always visible', 'C1_M_I': 'hidden field', 'C2_M_I': 'hidden field', 'C3_M_I': 'hidden field', 'PAR_CAL1_M': 'hidden field', 'PAR_CAL2_M': 'hidden field', 'PAR_CAL3_M': 'hidden field', 'PAR_CAL1_I': 'hidden field', 'PAR_CAL2_I': 'hidden field', 'PAR_CAL3_I': 'hidden field', 'PAR_CAL1_1': 'hidden field', 'PAR_CAL2_1': 'hidden field', 'PAR_CAL3_1': 'hidden field', 'C1_R_M_I': 'hidden field', 'C2_R_M_I': 'hidden field', 'C3_R_M_I': 'hidden field', 'X': 'hidden field', 'Y': 'hidden field', 'XNORTE': 'hidden field', 'YNORTE': 'hidden field', 'CONON': 'hidden field', 'PROVINCIA': 'hidden field', 'MUNICIPIO': 'hidden field', });
lyr_YACIMIENTOSMETALICOS_6.set('fieldLabels', {'idbal': 'hidden field', 'YACIMIENTO': 'inline label - always visible', 'SECTOR': 'inline label - always visible', 'TIPO': 'inline label - always visible', 'MAT_PRIMA': 'hidden field', 'EMPRESA': 'hidden field', 'ESTATUS': 'inline label - always visible', 'extracc': 'hidden field', 'extraccNat': 'hidden field', 'UM': 'inline label - always visible', 'umtext': 'hidden field', 'parametros': 'hidden field', 'parametr_1': 'hidden field', 'Medidos': 'hidden field', 'Indicados': 'hidden field', 'R_MED_IN': 'inline label - always visible', 'R_INFERIDO': 'inline label - always visible', 'Reservas_M': 'hidden field', 'C1_M_I': 'hidden field', 'C2_M_I': 'hidden field', 'C3_M_I': 'hidden field', 'C1_M': 'hidden field', 'C2_M': 'hidden field', 'C3_M': 'hidden field', 'C1_I': 'hidden field', 'C2_I': 'hidden field', 'C3_I': 'hidden field', 'C1_Inf': 'hidden field', 'C2_Inf': 'hidden field', 'C3_Inf': 'hidden field', 'C1_R_M_I': 'hidden field', 'C2_R_M_I': 'hidden field', 'C3_R_M_I': 'hidden field', 'X': 'hidden field', 'Y': 'hidden field', 'XNORTE': 'hidden field', 'YNORTE': 'hidden field', 'CONON': 'hidden field', 'PROVINCIA': 'hidden field', 'MUNICIPIO': 'hidden field', });
lyr_MINERALESNOMETALICOS_7.set('fieldLabels', {'INVENTARIO': 'inline label - always visible', 'AÑO': 'inline label - always visible', 'TITUO': 'inline label - always visible', 'PLANCHETA': 'inline label - always visible', 'AUTOR': 'inline label - always visible', 'SECTOR': 'inline label - always visible', 'Escala': 'inline label - always visible', 'Area': 'hidden field', 'Cono': 'hidden field', 'CodSector': 'hidden field', 'MATERIA': 'hidden field', 'Novertice': 'hidden field', });
lyr_MINERALESMETALICOS_8.set('fieldLabels', {'INVENTARIO': 'inline label - always visible', 'AÑO': 'inline label - always visible', 'TITUO': 'inline label - always visible', 'PLANCHETA': 'inline label - always visible', 'AUTOR': 'inline label - always visible', 'SECTOR': 'inline label - always visible', 'Escala': 'inline label - always visible', 'Area': 'inline label - always visible', 'Cono': 'hidden field', 'CodSector': 'hidden field', 'MATERIA': 'hidden field', 'Novertice': 'hidden field', });
lyr_MINERALESMETALICOS_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
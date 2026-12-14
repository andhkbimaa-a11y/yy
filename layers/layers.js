var wms_layers = [];

var format_Kabupaten_Bandung_0 = new ol.format.GeoJSON();
var features_Kabupaten_Bandung_0 = format_Kabupaten_Bandung_0.readFeatures(json_Kabupaten_Bandung_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kabupaten_Bandung_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kabupaten_Bandung_0.addFeatures(features_Kabupaten_Bandung_0);
var lyr_Kabupaten_Bandung_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kabupaten_Bandung_0, 
                style: style_Kabupaten_Bandung_0,
                popuplayertitle: 'Kabupaten_Bandung',
                interactive: true,
    title: 'Kabupaten_Bandung<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_0.png" /> Arjasari<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_1.png" /> Baleendah<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_2.png" /> Banjaran<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_3.png" /> Bojongsoang<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_4.png" /> Cangkuang<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_5.png" /> Cicalengka<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_6.png" /> Cikancung<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_7.png" /> Cilengkrang<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_8.png" /> Cileunyi<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_9.png" /> Cimaung<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_10.png" /> Cimenyan<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_11.png" /> Ciparay<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_12.png" /> Ciwidey<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_13.png" /> Dayeuhkolot<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_14.png" /> Ibun<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_15.png" /> Katapang<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_16.png" /> Kertasari<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_17.png" /> Kutawaringin<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_18.png" /> Majalaya<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_19.png" /> Margaasih<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_20.png" /> Margahayu<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_21.png" /> Nagreg<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_22.png" /> Pacet<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_23.png" /> Pameungpeuk<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_24.png" /> Pangalengan<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_25.png" /> Paseh<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_26.png" /> Pasirjambu<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_27.png" /> Rancabali<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_28.png" /> Rancaekek<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_29.png" /> Solokan Jeruk<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_30.png" /> Soreang<br />\
    <img src="styles/legend/Kabupaten_Bandung_0_31.png" /> <br />' });
var format_Jalan_Bandung_1 = new ol.format.GeoJSON();
var features_Jalan_Bandung_1 = format_Jalan_Bandung_1.readFeatures(json_Jalan_Bandung_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_Bandung_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_Bandung_1.addFeatures(features_Jalan_Bandung_1);
var lyr_Jalan_Bandung_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_Bandung_1, 
                style: style_Jalan_Bandung_1,
                popuplayertitle: 'Jalan_Bandung',
                interactive: true,
                title: '<img src="styles/legend/Jalan_Bandung_1.png" /> Jalan_Bandung'
            });

lyr_Kabupaten_Bandung_0.setVisible(true);lyr_Jalan_Bandung_1.setVisible(true);
var layersList = [lyr_Kabupaten_Bandung_0,lyr_Jalan_Bandung_1];
lyr_Kabupaten_Bandung_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'GID_3': 'GID_3', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'NL_NAME_1': 'NL_NAME_1', 'GID_2': 'GID_2', 'NAME_2': 'NAME_2', 'NL_NAME_2': 'NL_NAME_2', 'NAME_3': 'NAME_3', 'VARNAME_3': 'VARNAME_3', 'NL_NAME_3': 'NL_NAME_3', 'TYPE_3': 'TYPE_3', 'ENGTYPE_3': 'ENGTYPE_3', 'CC_3': 'CC_3', 'HASC_3': 'HASC_3', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Jalan_Bandung_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'ARHRJL': 'ARHRJL', 'AUTRJL': 'AUTRJL', 'FGSRJL': 'FGSRJL', 'JARRJL': 'JARRJL', 'JPARJL': 'JPARJL', 'KLLRJL': 'KLLRJL', 'KONRJL': 'KONRJL', 'KPMSTR': 'KPMSTR', 'LKONOF': 'LKONOF', 'LKSBSP': 'LKSBSP', 'LKSRTA': 'LKSRTA', 'LLHRRT': 'LLHRRT', 'LOCRJL': 'LOCRJL', 'LBRBHJ': 'LBRBHJ', 'LBRJLN': 'LBRJLN', 'MATRJL': 'MATRJL', 'MEDRJL': 'MEDRJL', 'SPCRJL': 'SPCRJL', 'STARJL': 'STARJL', 'TOLRJL': 'TOLRJL', 'UTKRJL': 'UTKRJL', 'VLCPRT': 'VLCPRT', 'WLYRJL': 'WLYRJL', 'TGL_SK': 'TGL_SK', 'JLNLYG': 'JLNLYG', 'KLSRJL': 'KLSRJL', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_Kabupaten_Bandung_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'GID_3': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'GID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'NAME_3': 'TextEdit', 'VARNAME_3': 'TextEdit', 'NL_NAME_3': 'TextEdit', 'TYPE_3': 'TextEdit', 'ENGTYPE_3': 'TextEdit', 'CC_3': 'TextEdit', 'HASC_3': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Jalan_Bandung_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'ARHRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'KPMSTR': 'TextEdit', 'LKONOF': 'TextEdit', 'LKSBSP': 'TextEdit', 'LKSRTA': 'TextEdit', 'LLHRRT': 'TextEdit', 'LOCRJL': 'TextEdit', 'LBRBHJ': 'TextEdit', 'LBRJLN': 'TextEdit', 'MATRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'STARJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'VLCPRT': 'TextEdit', 'WLYRJL': 'TextEdit', 'TGL_SK': 'DateTime', 'JLNLYG': 'TextEdit', 'KLSRJL': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_Kabupaten_Bandung_0.set('fieldLabels', {'OBJECTID': 'no label', 'GID_3': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'NL_NAME_1': 'no label', 'GID_2': 'no label', 'NAME_2': 'no label', 'NL_NAME_2': 'no label', 'NAME_3': 'no label', 'VARNAME_3': 'no label', 'NL_NAME_3': 'no label', 'TYPE_3': 'no label', 'ENGTYPE_3': 'no label', 'CC_3': 'no label', 'HASC_3': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Jalan_Bandung_1.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'ARHRJL': 'no label', 'AUTRJL': 'no label', 'FGSRJL': 'no label', 'JARRJL': 'no label', 'JPARJL': 'no label', 'KLLRJL': 'no label', 'KONRJL': 'no label', 'KPMSTR': 'no label', 'LKONOF': 'no label', 'LKSBSP': 'no label', 'LKSRTA': 'no label', 'LLHRRT': 'no label', 'LOCRJL': 'no label', 'LBRBHJ': 'no label', 'LBRJLN': 'no label', 'MATRJL': 'no label', 'MEDRJL': 'no label', 'SPCRJL': 'no label', 'STARJL': 'no label', 'TOLRJL': 'no label', 'UTKRJL': 'no label', 'VLCPRT': 'no label', 'WLYRJL': 'no label', 'TGL_SK': 'no label', 'JLNLYG': 'no label', 'KLSRJL': 'no label', 'SHAPE_Leng': 'no label', });
lyr_Jalan_Bandung_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
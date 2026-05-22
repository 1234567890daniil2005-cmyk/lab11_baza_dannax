var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'Конфликт населенного пункта и водоохранной территории',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> Конфликт населенного пункта и водоохранной территории'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'Собрано ферма',
                interactive: true,
                title: '<img src="styles/legend/_2.png" /> Собрано ферма'
            });
var format_Buffered_3 = new ol.format.GeoJSON();
var features_Buffered_3 = format_Buffered_3.readFeatures(json_Buffered_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buffered_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buffered_3.addFeatures(features_Buffered_3);
var lyr_Buffered_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buffered_3, 
                style: style_Buffered_3,
                popuplayertitle: 'Buffered ферма',
                interactive: true,
                title: '<img src="styles/legend/Buffered_3.png" /> Buffered ферма'
            });
var format__4 = new ol.format.GeoJSON();
var features__4 = format__4.readFeatures(json__4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__4.addFeatures(features__4);
var lyr__4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__4, 
                style: style__4,
                popuplayertitle: 'Водоохранная территория',
                interactive: true,
                title: '<img src="styles/legend/_4.png" /> Водоохранная территория'
            });
var format__5 = new ol.format.GeoJSON();
var features__5 = format__5.readFeatures(json__5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__5.addFeatures(features__5);
var lyr__5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__5, 
                style: style__5,
                popuplayertitle: 'прибрежная полоса',
                interactive: true,
                title: '<img src="styles/legend/_5.png" /> прибрежная полоса'
            });
var format__6 = new ol.format.GeoJSON();
var features__6 = format__6.readFeatures(json__6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__6.addFeatures(features__6);
var lyr__6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__6, 
                style: style__6,
                popuplayertitle: 'конфликт прибрежной зоны и населенного пункта',
                interactive: true,
                title: '<img src="styles/legend/_6.png" /> конфликт прибрежной зоны и населенного пункта'
            });
var format__7 = new ol.format.GeoJSON();
var features__7 = format__7.readFeatures(json__7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__7.addFeatures(features__7);
var lyr__7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__7, 
                style: style__7,
                popuplayertitle: 'конфликт населенного пункта и фермы',
                interactive: true,
                title: '<img src="styles/legend/_7.png" /> конфликт населенного пункта и фермы'
            });
var format_Buffered_8 = new ol.format.GeoJSON();
var features_Buffered_8 = format_Buffered_8.readFeatures(json_Buffered_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buffered_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buffered_8.addFeatures(features_Buffered_8);
var lyr_Buffered_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buffered_8, 
                style: style_Buffered_8,
                popuplayertitle: 'Buffered кладбища',
                interactive: true,
                title: '<img src="styles/legend/Buffered_8.png" /> Buffered кладбища'
            });
var format__9 = new ol.format.GeoJSON();
var features__9 = format__9.readFeatures(json__9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__9.addFeatures(features__9);
var lyr__9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__9, 
                style: style__9,
                popuplayertitle: 'Пересечение',
                interactive: true,
                title: '<img src="styles/legend/_9.png" /> Пересечение'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(true);lyr__2.setVisible(true);lyr_Buffered_3.setVisible(true);lyr__4.setVisible(true);lyr__5.setVisible(true);lyr__6.setVisible(true);lyr__7.setVisible(true);lyr_Buffered_8.setVisible(true);lyr__9.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr__1,lyr__2,lyr_Buffered_3,lyr__4,lyr__5,lyr__6,lyr__7,lyr_Buffered_8,lyr__9];
lyr__1.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'path': 'path', });
lyr__2.set('fieldAliases', {'fid': 'fid', });
lyr_Buffered_3.set('fieldAliases', {'fid': 'fid', });
lyr__4.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'path': 'path', });
lyr__5.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'path': 'path', });
lyr__6.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'path': 'path', });
lyr__7.set('fieldAliases', {'fid': 'fid', 'fid_2': 'fid_2', });
lyr_Buffered_8.set('fieldAliases', {'fid': 'fid', '4цпп': '4цпп', });
lyr__9.set('fieldAliases', {'fid': 'fid', 'fid_2': 'fid_2', 'layer': 'layer', 'path': 'path', });
lyr__1.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr__2.set('fieldImages', {'fid': 'TextEdit', });
lyr_Buffered_3.set('fieldImages', {'fid': 'TextEdit', });
lyr__4.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr__5.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr__6.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr__7.set('fieldImages', {'fid': 'TextEdit', 'fid_2': 'TextEdit', });
lyr_Buffered_8.set('fieldImages', {'fid': 'TextEdit', '4цпп': 'Range', });
lyr__9.set('fieldImages', {'fid': 'TextEdit', 'fid_2': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr__1.set('fieldLabels', {'fid': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr__2.set('fieldLabels', {'fid': 'no label', });
lyr_Buffered_3.set('fieldLabels', {'fid': 'no label', });
lyr__4.set('fieldLabels', {'fid': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr__5.set('fieldLabels', {'fid': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr__6.set('fieldLabels', {'fid': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr__7.set('fieldLabels', {'fid': 'no label', 'fid_2': 'no label', });
lyr_Buffered_8.set('fieldLabels', {'fid': 'no label', '4цпп': 'no label', });
lyr__9.set('fieldLabels', {'fid': 'no label', 'fid_2': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr__9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
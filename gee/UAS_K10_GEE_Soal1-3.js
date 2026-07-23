// ============================================================
// UAS KS-GIS - Kelompok 10 - SOAL 1 (RESTART BERSIH)
// Wilayah : Kabupaten Probolinggo (Kawasan Bromo), Jawa Timur
// Objek   : Vegetasi | Periode: 2023 vs 2024
// ============================================================

// ===== PENGATURAN TAHUN (ubah di sini bila perlu) =====
var TAHUN_1 = 2023;
var TAHUN_2 = 2024;

// ------------------------------------------------------------
// TAHAP 1 : Batas administrasi (AOI)
// ------------------------------------------------------------
var gaul  = ee.FeatureCollection('FAO/GAUL_SIMPLIFIED_500m/2015/level2');
var jatim = gaul.filter(ee.Filter.eq('ADM1_NAME', 'Jawa Timur'));
var kab   = jatim.filter(ee.Filter.eq('ADM2_NAME', 'Probolinggo'));
var aoi   = kab.geometry();
print('Jumlah feature terpilih (harus 1):', kab.size());
Map.centerObject(kab, 9);
Map.addLayer(kab, {color: 'red'}, 'Batas Kab. Probolinggo');

// ------------------------------------------------------------
// TAHAP 2 : Parameter + fungsi (WAJIB identik untuk 2 tahun)
// ------------------------------------------------------------
var KOLEKSI     = 'COPERNICUS/S2_SR_HARMONIZED';
var BULAN_AWAL  = 6;    // Juni
var BULAN_AKHIR = 10;   // Oktober
var MAX_AWAN    = 30;   // %
var BAND_PAKAI  = ['B2','B3','B4','B8','B11','B12'];

function maskS2(img) {
  var scl = img.select('SCL');
  var sclMask = scl.neq(1).and(scl.neq(3)).and(scl.neq(8))
                  .and(scl.neq(9)).and(scl.neq(10)).and(scl.neq(11));
  var qa = img.select('QA60');
  var qaMask = qa.bitwiseAnd(1 << 10).eq(0)
              .and(qa.bitwiseAnd(1 << 11).eq(0));
  var mask = sclMask.and(qaMask).focalMin({radius: 1, units: 'pixels'});
  return img.updateMask(mask)
            .select(BAND_PAKAI)
            .divide(10000)
            .copyProperties(img, ['system:time_start']);
}

function buatKomposit(tahun) {
  var awal  = ee.Date.fromYMD(tahun, BULAN_AWAL, 1);
  var akhir = ee.Date.fromYMD(tahun, BULAN_AKHIR, 30);
  var koleksi = ee.ImageCollection(KOLEKSI)
    .filterBounds(aoi)
    .filterDate(awal, akhir)
    .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', MAX_AWAN))
    .map(maskS2);
  return koleksi.median().clip(aoi)   // median = representatif untuk deteksi perubahan
    .set('tahun', tahun)
    .set('jumlah_scene', koleksi.size());
}

// ------------------------------------------------------------
// TAHAP 3 : Komposit + tampilkan
// ------------------------------------------------------------
var kompositA = buatKomposit(TAHUN_1);
var kompositB = buatKomposit(TAHUN_2);
print('Jumlah scene ' + TAHUN_1 + ':', kompositA.get('jumlah_scene'));
print('Jumlah scene ' + TAHUN_2 + ':', kompositB.get('jumlah_scene'));

var visTrue = {bands: ['B4','B3','B2'], min: 0, max: 0.3};
Map.addLayer(kompositA, visTrue, TAHUN_1 + ' True Color');
Map.addLayer(kompositB, visTrue, TAHUN_2 + ' True Color');

// ------------------------------------------------------------
// TAHAP 4a : Tabel parameter preprocessing
// ------------------------------------------------------------
var tabelParam = ee.Dictionary({
  '01_Koleksi'             : KOLEKSI,
  '02_Batas administrasi'  : 'FAO GAUL 2015 Level-2 (Kab. Probolinggo)',
  '03_CRS'                 : 'EPSG:4326',
  '04_Rentang bulan'       : 'Bulan ' + BULAN_AWAL + ' s/d ' + BULAN_AKHIR,
  '05_Tanggal tahun-1'     : TAHUN_1 + '-06-01 s/d ' + TAHUN_1 + '-10-30',
  '06_Tanggal tahun-2'     : TAHUN_2 + '-06-01 s/d ' + TAHUN_2 + '-10-30',
  '07_Cloud masking'       : 'SCL(1,3,8,9,10,11) + QA60(bit10,11) + focalMin 1px',
  '08_Max awan per-scene'  : MAX_AWAN + ' %',
  '09_Metode komposit'     : 'Median',
  '10_Resolusi analisis'   : '10 meter',
  '11_Band dipakai'        : BAND_PAKAI.join(', '),
  '12_Jumlah scene tahun-1': kompositA.get('jumlah_scene'),
  '13_Jumlah scene tahun-2': kompositB.get('jumlah_scene')
});
print('=== TABEL PARAMETER PREPROCESSING ===', tabelParam);

// ------------------------------------------------------------
// TAHAP 4b : Export komposit + batas administrasi ke Drive
// ------------------------------------------------------------
Export.image.toDrive({
  image: kompositA.toFloat(), description: 'komposit' + TAHUN_1 + '_probolinggo',
  folder: 'UAS_K10_Bromo', region: aoi, scale: 10, crs: 'EPSG:4326', maxPixels: 1e13
});
Export.image.toDrive({
  image: kompositB.toFloat(), description: 'komposit' + TAHUN_2 + '_probolinggo',
  folder: 'UAS_K10_Bromo', region: aoi, scale: 10, crs: 'EPSG:4326', maxPixels: 1e13
});
Export.table.toDrive({
  collection: kab, description: 'batas_probolinggo',
  folder: 'UAS_K10_Bromo', fileFormat: 'GeoJSON'
});

// ============================================================
// SOAL 2 - TAHAP 1 : Feature stack (band + indeks), identik 2 tahun
// ============================================================

// Fungsi menambahkan indeks ke sebuah komposit
function tambahIndeks(img) {
  // NDVI = (B8 - B4)/(B8 + B4)   -> kehijauan vegetasi
  var ndvi = img.normalizedDifference(['B8','B4']).rename('NDVI');
  // NDMI = (B8 - B11)/(B8 + B11) -> kelembापan/kadar air vegetasi
  var ndmi = img.normalizedDifference(['B8','B11']).rename('NDMI');
  // NDBI = (B11 - B8)/(B11 + B8) -> area terbangun
  var ndbi = img.normalizedDifference(['B11','B8']).rename('NDBI');
  // BSI = ((B11+B4)-(B8+B2)) / ((B11+B4)+(B8+B2)) -> tanah terbuka
  var bsi = img.expression(
    '((SWIR1 + RED) - (NIR + BLUE)) / ((SWIR1 + RED) + (NIR + BLUE))', {
      'SWIR1': img.select('B11'),
      'RED'  : img.select('B4'),
      'NIR'  : img.select('B8'),
      'BLUE' : img.select('B2')
  }).rename('BSI');

  return img.addBands([ndvi, ndmi, ndbi, bsi]);
}

// Bangun feature stack untuk kedua tahun (struktur band IDENTIK)
var stack2023 = tambahIndeks(kompositA);  // kompositA = 2023
var stack2024 = tambahIndeks(kompositB);  // kompositB = 2024

// Daftar fitur final (6 band + 4 indeks = 10 fitur)
var FITUR = ['B2','B3','B4','B8','B11','B12','NDVI','NDMI','NDBI','BSI'];
stack2023 = stack2023.select(FITUR);
stack2024 = stack2024.select(FITUR);

print('Nama band feature stack 2023:', stack2023.bandNames());
print('Nama band feature stack 2024:', stack2024.bandNames());

// Cek visual NDVI (vegetasi = hijau terang)
var visNDVI = {bands:['NDVI'], min:-0.2, max:0.8,
               palette:['red','white','green']};
Map.addLayer(stack2023.select('NDVI'), visNDVI, 'NDVI 2023', false);
Map.addLayer(stack2024.select('NDVI'), visNDVI, 'NDVI 2024', false);

// ============================================================
// SOAL 2 - TAHAP 3 : Gabung ground truth + ekstrak fitur + rekap
// ============================================================

// 1) Gabung 4 layer jadi satu FeatureCollection per tahun
var gt2023 = veg2023.merge(non2023);   // punya properti class & year=2023
var gt2024 = veg2024.merge(non2024);   // punya properti class & year=2024

// 2) Rekap jumlah per kombinasi (OUTPUT WAJIB)
print('=== REKAP GROUND TRUTH ===');
print('2023 - Vegetasi (class 1):', veg2023.size());
print('2023 - Non-vegetasi (class 0):', non2023.size());
print('2024 - Vegetasi (class 1):', veg2024.size());
print('2024 - Non-vegetasi (class 0):', non2024.size());
print('Total ground truth:', gt2023.size().add(gt2024.size()));

// 3) Ekstrak nilai fitur di tiap titik (pakai stack tahun yang SESUAI)
//    - titik 2023 mengambil nilai dari stack2023
//    - titik 2024 mengambil nilai dari stack2024
var sample2023 = stack2023.sampleRegions({
  collection: gt2023,
  properties: ['class','year'],
  scale: 10,
  geometries: true
});
var sample2024 = stack2024.sampleRegions({
  collection: gt2024,
  properties: ['class','year'],
  scale: 10,
  geometries: true
});

// 4) Gabung semua sampel jadi satu dataset berlabel
var sampelAll = sample2023.merge(sample2024);

print('Jumlah sampel akhir (harus ~360):', sampelAll.size());
print('Contoh 1 sampel (cek ada 10 fitur + class + year):', sampelAll.first());

// Export ground truth + PAKSA properti class & year menempel di tiap titik
function beriLabel(fc, kelas, tahun) {
  return fc.map(function(f) {
    return f.set({'class': kelas, 'year': tahun});
  });
}

var groundtruth_k10 = beriLabel(veg2023, 1, 2023)
  .merge(beriLabel(non2023, 0, 2023))
  .merge(beriLabel(veg2024, 1, 2024))
  .merge(beriLabel(non2024, 0, 2024));

print('Total ground truth (harus 360):', groundtruth_k10.size());
print('Cek 1 fitur (harus ada class & year):', groundtruth_k10.first());

Export.table.toDrive({
  collection: groundtruth_k10,
  description: 'groundtruth_k10',
  folder: 'UAS_K10_Bromo',
  fileFormat: 'GeoJSON'
});

//======================================================
// 2. SENTINEL-2 TAHUN 2023 DAN 2024
//======================================================

// Sentinel-2 Tahun 2023
var s2_2023 = ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
  .filterBounds(aoi)
  .filterDate("2023-01-01", "2023-12-31")
  .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE",20))
  .median()
  .clip(aoi);

// Sentinel-2 Tahun 2024
var s2_2024 = ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
  .filterBounds(aoi)
  .filterDate("2024-01-01", "2024-12-31")
  .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE",20))
  .median()
  .clip(aoi);
  
  //======================================================
// 3. VISUALISASI RGB
//======================================================

Map.addLayer(
    s2_2023,
    {
      bands:['B4','B3','B2'],
      min:0,
      max:3000
    },
    'RGB 2023'
);

Map.addLayer(
    s2_2024,
    {
      bands:['B4','B3','B2'],
      min:0,
      max:3000
    },
    'RGB 2024'
);
//======================================================
// 4. MEMBUAT FEATURE STACK
//======================================================

function featureStack(img){

var NDVI = img.normalizedDifference(['B8','B4'])
.rename('NDVI');

var NDMI = img.normalizedDifference(['B8','B11'])
.rename('NDMI');

var NDBI = img.normalizedDifference(['B11','B8'])
.rename('NDBI');

var BSI = img.expression(

'((SWIR+RED)-(NIR+BLUE))/((SWIR+RED)+(NIR+BLUE))',

{

SWIR:img.select('B11'),

RED:img.select('B4'),

NIR:img.select('B8'),

BLUE:img.select('B2')

}

).rename('BSI');

return img.select(

['B2','B3','B4','B8','B11','B12']

).addBands([

NDVI,

NDMI,

NDBI,

BSI

]);

}

//======================================================
// 5. FEATURE STACK 2023 DAN 2024
//======================================================

var feature2023 = featureStack(s2_2023);

var feature2024 = featureStack(s2_2024);

//======================================================
// 6. CEK BAND
//======================================================

print("Band Feature Stack 2023",feature2023.bandNames());

print("Band Feature Stack 2024",feature2024.bandNames());

//======================================================
// 7. MENGAMBIL SAMPEL
//======================================================
print(gt.first());

// Ground truth berdasarkan tahun
var gt2023 = gt.filter(ee.Filter.eq('year', 2023));
var gt2024 = gt.filter(ee.Filter.eq('year', 2024));

// Ekstrak sampel 2023 dari citra 2023
var sample2023 = feature2023.sampleRegions({
  collection: gt2023,
  properties:['class','year'],
  scale:10,
  geometries:true
});

// Ekstrak sampel 2024 dari citra 2024
var sample2024 = feature2024.sampleRegions({
  collection: gt2024,
  properties:['class','year'],
  scale:10,
  geometries:true
});

// Gabungkan seluruh sampel
var sample = sample2023.merge(sample2024);

print("GT 2023", gt2023.size());
print("GT 2024", gt2024.size());
//======================================================
// 8. JUMLAH SAMPEL
//======================================================

print("Jumlah Sampel",sample.size());

//======================================================
// 9. SPLIT DATA 70 : 30
//======================================================

var split = sample.randomColumn({

columnName:'random',

seed:42

});

var training = split.filter(

ee.Filter.lt('random',0.7)

);

var testing = split.filter(

ee.Filter.gte('random',0.7)

);

print("Training",training.size());

print("Testing",testing.size());

//======================================================
// 10. EXPORT TRAINING DATASET
//======================================================

Export.table.toDrive({

collection:training,

description:'training_dataset',

fileFormat:'CSV'

});

//======================================================
// 11. EXPORT TESTING DATASET
//======================================================

Export.table.toDrive({

collection:testing,

description:'testing_dataset',

fileFormat:'CSV'

});

print("Sample 2023", sample2023.size());
print("Sample 2024", sample2024.size());

//======================================================
// SOAL 3 - RANDOM FOREST CLASSIFICATION
//
// Catatan:
// Script ini membangun kembali Feature Stack agar dapat
// berdiri sendiri. Tahapan preprocessing mengacu pada
// Script 02 (Feature Stack Training Dataset).
//======================================================
//======================================================
// 1. SENTINEL-2 TAHUN 2023 DAN 2024
//======================================================

// Sentinel-2 Tahun 2023
var s2_2023 = ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
  .filterBounds(aoi)
  .filterDate("2023-01-01", "2023-12-31")
  .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE",20))
  .median()
  .clip(aoi);

// Sentinel-2 Tahun 2024
var s2_2024 = ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
  .filterBounds(aoi)
  .filterDate("2024-01-01", "2024-12-31")
  .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE",20))
  .median()
  .clip(aoi);
//======================================================
// 2. VISUALISASI RGB
//======================================================

Map.addLayer(
    s2_2023,
    {
      bands:['B4','B3','B2'],
      min:0,
      max:3000
    },
    'RGB 2023'
);

Map.addLayer(
    s2_2024,
    {
      bands:['B4','B3','B2'],
      min:0,
      max:3000
    },
    'RGB 2024'
);
//======================================================
// 3. MEMBUAT FEATURE STACK
//======================================================

function featureStack(img){

var NDVI = img.normalizedDifference(['B8','B4'])
.rename('NDVI');

var NDMI = img.normalizedDifference(['B8','B11'])
.rename('NDMI');

var NDBI = img.normalizedDifference(['B11','B8'])
.rename('NDBI');

var BSI = img.expression(

'((SWIR+RED)-(NIR+BLUE))/((SWIR+RED)+(NIR+BLUE))',

{

SWIR:img.select('B11'),

RED:img.select('B4'),

NIR:img.select('B8'),

BLUE:img.select('B2')

}

).rename('BSI');

return img.select(

['B2','B3','B4','B8','B11','B12']

).addBands([

NDVI,

NDMI,

NDBI,

BSI

]);

}

//======================================================
// 4. FEATURE STACK 2023 DAN 2024
//======================================================

var feature2023 = featureStack(s2_2023);

var feature2024 = featureStack(s2_2024);

//======================================================
// 5. CEK BAND
//======================================================

print("Band Feature Stack 2023",feature2023.bandNames());

print("Band Feature Stack 2024",feature2024.bandNames());

//======================================================
// 6. MENGAMBIL SAMPEL
//======================================================

var gt2023 = gt.filter(ee.Filter.eq('year', 2023));
var gt2024 = gt.filter(ee.Filter.eq('year', 2024));

var sample2023 = feature2023.sampleRegions({
  collection: gt2023,
  properties:['class','year'],
  scale:10,
  geometries:true
});

var sample2024 = feature2024.sampleRegions({
  collection: gt2024,
  properties:['class','year'],
  scale:10,
  geometries:true
});

var sample = sample2023.merge(sample2024);

//======================================================
// 7. SPLIT DATA 70 : 30
//======================================================

var split = sample.randomColumn({

columnName:'random',

seed:42

});

var training = split.filter(

ee.Filter.lt('random',0.7)

);

var testing = split.filter(

ee.Filter.gte('random',0.7)

);

print("Training",training.size());

print("Testing",testing.size());



//======================================================
// RANDOM FOREST CLASSIFIER
//======================================================

// Membuat model Random Forest
var classifier = ee.Classifier.smileRandomForest({
  numberOfTrees: 100,
  seed: 42
}).train({
  features: training,
  classProperty: 'class',
  inputProperties: feature2024.bandNames()
});

print("Random Forest", classifier);

//======================================================
// 2. PREDIKSI DATA TESTING
//======================================================

var validation = testing.classify(classifier);

print("Validation", validation.limit(5));

//======================================================
// 3. CONFUSION MATRIX
//======================================================

var confusionMatrix = validation.errorMatrix('class','classification');

print("Confusion Matrix", confusionMatrix);

//======================================================
// DETAIL CONFUSION MATRIX
//======================================================

var matrix = confusionMatrix.array();

var TN = ee.Number(matrix.get([0,0]));
var FP = ee.Number(matrix.get([0,1]));
var FN = ee.Number(matrix.get([1,0]));
var TP = ee.Number(matrix.get([1,1]));

print("True Negative (TN)", TN);
print("False Positive (FP)", FP);
print("False Negative (FN)", FN);
print("True Positive (TP)", TP);

//======================================================
// 4. AKURASI
//======================================================

print("Overall Accuracy", confusionMatrix.accuracy());

//======================================================
// 5. PRECISION DAN RECALL
//======================================================

print("Producer Accuracy (Recall)", confusionMatrix.producersAccuracy());

print("Consumer Accuracy (Precision)", confusionMatrix.consumersAccuracy());

//======================================================
// 6. F1 SCORE
//======================================================

// Precision dan Recall untuk kelas Vegetasi (class = 1)
var precision = TP.divide(TP.add(FP));

var recall = TP.divide(TP.add(FN));

var f1 = precision.multiply(recall)
.multiply(2)
.divide(precision.add(recall));

print("F1 Score", f1);

//======================================================
// 7. KLASIFIKASI 2023
//======================================================

var classified2023 = feature2023.classify(classifier);

Map.addLayer(
  classified2023,
  {
    min:0,
    max:1,
    palette:['red','green']
  },
  'Klasifikasi 2023'
);

//======================================================
// 8. KLASIFIKASI 2024
//======================================================

var classified2024 = feature2024.classify(classifier);

Map.addLayer(
  classified2024,
  {
    min:0,
    max:1,
    palette:['red','green']
  },
  'Klasifikasi 2024'
);
//======================================================
// 9. HITUNG LUAS VEGETASI
//======================================================

// pixel area
var areaImage = ee.Image.pixelArea();


// Tahun 2023
var luas2023 = areaImage.updateMask(classified2023.eq(1))
.reduceRegion({

reducer:ee.Reducer.sum(),

geometry:aoi,

scale:10,

maxPixels:1e13

});


// Tahun 2024
var luas2024 = areaImage.updateMask(classified2024.eq(1))
.reduceRegion({

reducer:ee.Reducer.sum(),

geometry:aoi,

scale:10,

maxPixels:1e13

});

print("Luas Vegetasi 2023 (m2)", luas2023);

print("Luas Vegetasi 2024 (m2)", luas2024);

//======================================================
// 10. PERSENTASE LUAS
//======================================================

var luasAOI = areaImage.reduceRegion({

reducer:ee.Reducer.sum(),

geometry:aoi,

scale:10,

maxPixels:1e13

});

var totalArea = ee.Number(luasAOI.get('area'));

var persen2023 = ee.Number(luas2023.get('area'))
.divide(totalArea)
.multiply(100);

var persen2024 = ee.Number(luas2024.get('area'))
.divide(totalArea)
.multiply(100);

print("Persentase Vegetasi 2023",persen2023);

print("Persentase Vegetasi 2024",persen2024);

//======================================================
// 11. CHANGE MAP
//======================================================

var change = classified2023.multiply(2)
.add(classified2024);

Map.addLayer(

change,

{

min:0,

max:3,

palette:[

'gray',      // 0->0

'red',       // loss

'yellow',    // gain

'green'      // tetap vegetasi

]

},

'Change Map'

);

//======================================================
// 12. LUAS GAIN DAN LOSS
//======================================================

var gain = change.eq(1);

var loss = change.eq(2);

var tetap = change.eq(3);

var gainArea = areaImage.updateMask(gain)
.reduceRegion({

reducer:ee.Reducer.sum(),

geometry:aoi,

scale:10,

maxPixels:1e13

});

var lossArea = areaImage.updateMask(loss)
.reduceRegion({

reducer:ee.Reducer.sum(),

geometry:aoi,

scale:10,

maxPixels:1e13

});
var tetapArea = areaImage.updateMask(tetap)
.reduceRegion({

reducer: ee.Reducer.sum(),

geometry: aoi,

scale:10,

maxPixels:1e13

});


print("Gain Area",gainArea);

print("Loss Area",lossArea);

print("Tetap Vegetasi", tetapArea);

//======================================================
// 13. NET CHANGE
//======================================================

var net = ee.Number(luas2024.get('area'))
.subtract(
ee.Number(luas2023.get('area'))
);

print("Net Change",net);

var persenPerubahan =
net.divide(
ee.Number(luas2023.get('area'))
).multiply(100);

print(
"Persentase Perubahan (%)",
persenPerubahan
);  
//======================================================
// 14. EXPORT 2023
//======================================================

Export.image.toDrive({
  image: classified2023,
  description: 'RF_Classification_2023',
  region: aoi,
  scale: 10,
  maxPixels: 1e13
});

//======================================================
// 15. EXPORT 2024
//======================================================

Export.image.toDrive({
  image: classified2024,
  description: 'RF_Classification_2024',
  region: aoi,
  scale: 10,
  maxPixels: 1e13
});

//======================================================
// 16. MEMBUAT MASK UNTUK WEBGIS
//======================================================

// Target Vegetasi 2023
var target2023 = classified2023.eq(1).selfMask();

// Target Vegetasi 2024
var target2024 = classified2024.eq(1).selfMask();

// Gain (0 -> 1)
var gainMask = classified2023.eq(0)
  .and(classified2024.eq(1))
  .selfMask();

// Loss (1 -> 0)
var lossMask = classified2023.eq(1)
  .and(classified2024.eq(0))
  .selfMask();


//======================================================
// 17. MEMBERSIHKAN RASTER DAN VECTORISASI
//======================================================

function rasterToVector(mask, kategori, tahun){

  // smoothing
  mask = mask
    .focal_mode({
      radius: 1,
      units: 'pixels'
    });

  // hilangkan patch kecil
  var connected = mask.connectedPixelCount({
    maxSize:100,
    eightConnected:true
  });

  mask = mask.updateMask(
    connected.gte(30)
  );

  // vectorisasi
  var vector = mask.reduceToVectors({

    geometry:aoi,

    geometryType:'polygon',

    reducer:ee.Reducer.countEvery(),

    scale:40,

    eightConnected:true,

    maxPixels:1e13,
    bestEffort: true

  });
  
  // atribut
  vector = vector.map(function(f){

    return f.set({

      kategori:kategori,

      tahun:tahun

    });

  });

  return vector;

}

//======================================================
// 18. MEMBUAT VECTOR
//======================================================

var vector2023 = rasterToVector(
  target2023,
  'Target',
  2023
);

var vector2024 = rasterToVector(
  target2024,
  'Target',
  2024
);

var vectorGain = rasterToVector(
  gainMask,
  'Gain',
  '2023-2024'
);

var vectorLoss = rasterToVector(
  lossMask,
  'Loss',
  '2023-2024'
);

// Cek jumlah polygon
print('Jumlah Polygon Target 2023', vector2023.size());
print('Jumlah Polygon Target 2024', vector2024.size());
print('Jumlah Polygon Gain', vectorGain.size());
print('Jumlah Polygon Loss', vectorLoss.size());
print('Polygon Target 2023', vector2023.size());
print('Polygon Target 2024', vector2024.size());

//======================================================
// 19. PREVIEW
//======================================================

Map.addLayer(
  vector2023,
  {color:'00AA00'},
  'Vector Target 2023',
  false
);

Map.addLayer(
  vector2024,
  {color:'006400'},
  'Vector Target 2024',
  false
);

Map.addLayer(
  vectorGain,
  {color:'FFFF00'},
  'Vector Gain',
  false
);

Map.addLayer(
  vectorLoss,
  {color:'FF0000'},
  'Vector Loss',
  false
);


//======================================================
// 20. EXPORT GEOJSON
//======================================================

Export.table.toDrive({
  collection:vector2023,
  description:'Target_2023',
  fileFormat:'GeoJSON'
});

Export.table.toDrive({
  collection:vector2024,
  description:'Target_2024',
  fileFormat:'GeoJSON'
});

Export.table.toDrive({
  collection:vectorGain,
  description:'Gain_2023_2024',
  fileFormat:'GeoJSON'
});

Export.table.toDrive({
  collection:vectorLoss,
  description:'Loss_2023_2024',
  fileFormat:'GeoJSON'
});

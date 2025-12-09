import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Camera, CameraView } from 'expo-camera';

export default function App() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [barcode, setBarcode] = useState<string>('');
  const [facing, setFacing] = useState<'back' | 'front'>('back');

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);


  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    setBarcode(data);
    console.log(`Barcode with type ${type} and data ${data} has been scanned!`);
  };

  const handleScanAgain = () => {
    setScanned(false);
    setBarcode('');
  };

  const toggleCameraType = () => {
    setFacing(current => current === 'back' ? 'front' : 'back');
  };

  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <Text>Requesting camera permission...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Text>No access to camera</Text>
        <Text>Please allow camera access in settings</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing={facing}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['ean13']
        }}
      >
        <View style={styles.overlay}>
          {}
          <View style={styles.scannerFrame} />
          
          <View style={styles.controls}>
            {}
            <TouchableOpacity style={styles.button} onPress={toggleCameraType}>
              <Text style={styles.buttonText}>Flip Camera</Text>
            </TouchableOpacity>
          </View>
        </View>
      </CameraView>

      {}
      <View style={styles.resultContainer}>
        {barcode ? (
          <>
            <Text style={styles.title}>Scanned Barcode:</Text>
            <Text style={styles.barcode}>{barcode}</Text>
            <Text style={styles.note}>
              Type: EAN-13 ({barcode.length} digits)
            </Text>
            
            <TouchableOpacity style={styles.scanButton} onPress={handleScanAgain}>
              <Text style={styles.scanButtonText}>Scan Again</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.title}>Barcode Scanner</Text>
            <Text style={styles.instruction}>
              Point green area from camera at a barcode.
            </Text>
            {scanned && (
              <TouchableOpacity style={styles.scanButton} onPress={handleScanAgain}>
                <Text style={styles.scanButtonText}>Tap to scan again</Text>
              </TouchableOpacity>
            )}
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'space-between',
  },
  scannerFrame: {
    alignSelf: 'center',
    marginTop: 100,
    width: 250,
    height: 150,
    borderWidth: 2,
    borderColor: '#00FF00',
    backgroundColor: 'transparent',
    borderRadius: 10,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  resultContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  barcode: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
    marginVertical: 10,
    letterSpacing: 2,
  },
  note: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  instruction: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  scanButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  scanButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
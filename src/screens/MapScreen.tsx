import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useReliefStore } from '../store/useReliefStore';

const MapScreen = () => {
  const requests = useReliefStore((state) => state.requests);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 16.0544,
          longitude: 108.2022,
          latitudeDelta: 2.5,
          longitudeDelta: 2.5,
        }}
      >
        {requests.map((request) => (
          <Marker
            key={request.id}
            coordinate={request.coordinates}
            title={request.location}
            description={`${request.type} - ${request.status}`}
            pinColor={
              request.status === 'pending'
                ? 'red'
                : request.status === 'in_progress'
                ? 'orange'
                : 'green'
            }
          />
        ))}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});

export default MapScreen;

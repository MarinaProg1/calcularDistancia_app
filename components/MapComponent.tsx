import * as Location from "expo-location";
import MapView, { Marker, Polyline } from "react-native-maps";

type Props = {
    route: Location.LocationObjectCoords[];
    showMarkers?: boolean;
    showUserLocation?: boolean;
};



export default function MapComponent({
    route,
    showMarkers = false,
    showUserLocation = false
}: Props) {

    return (
        <MapView
            style={{ flex: 1 }}
            showsUserLocation={showUserLocation}
            initialRegion={{
                latitude: -29.1403,
                longitude: -59.2636,
                latitudeDelta: 0.05,
                longitudeDelta: 0.05
            }}
        >
            {showMarkers && route.length > 0 && (
                <>
                    <Marker
                        coordinate={route[0]}
                        title="Origen"
                        pinColor="green"
                    />

                    <Marker
                        coordinate={route[route.length - 1]}
                        title="Destino"
                        pinColor="red"
                    />
                </>
            )}

            {route.length > 1 && (
                <Polyline
                    coordinates={route}
                    strokeWidth={4}
                    strokeColor="blue"
                />
            )}
        </MapView>
    );
}
import { styles } from "@/styles/globalStyles";
import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import MapComponent from "../../components/MapComponent";

export default function CalcularRuta() {

    const [origen, setOrigen] = useState("");
    const [destino, setDestino] = useState("");
    const [route, setRoute] = useState<any[]>([]);
    const [distancia, setDistancia] = useState(0);
    const [precioKm, setPrecioKm] = useState("");
    const tarifaBase = 5000;

    useEffect(() => {
        pedirPermiso();
    }, []);

    const pedirPermiso = async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
            Alert.alert("Permiso requerido", "Se necesita permiso de ubicación");
        }
    };

    async function obtenerRutaOSRM(
        origen: { latitude: number; longitude: number },
        destino: { latitude: number; longitude: number }
    ) {

        const url = `https://router.project-osrm.org/route/v1/driving/${origen.longitude},${origen.latitude};${destino.longitude},${destino.latitude}?overview=full&geometries=geojson`;

        const response = await fetch(url);
        const data = await response.json();

        const routeCoords = data.routes[0].geometry.coordinates.map((c: number[]) => ({
            latitude: c[1],
            longitude: c[0],
        }));

        const distance = data.routes[0].distance;

        return {
            routeCoords,
            distance
        };
    }

    const calcularRuta = async () => {

        if (!precioKm || Number(precioKm) <= 0) {
            Alert.alert("Precio requerido", "Ingrese un precio por kilómetro válido");
            return;
        }

        try {

            const origenGeo = await Location.geocodeAsync(origen);
            const destinoGeo = await Location.geocodeAsync(destino);

            if (!origenGeo.length || !destinoGeo.length) {
                Alert.alert("Error", "No se pudieron encontrar las direcciones");
                return;
            }

            const start = origenGeo[0];
            const end = destinoGeo[0];

            const result = await obtenerRutaOSRM(start, end);

            setRoute(result.routeCoords);
            setDistancia(result.distance);

        } catch (error) {
            console.log(error);
            Alert.alert("Error", "Error calculando la ruta");
        }
    };

    const resetRuta = () => {
        setRoute([]);
        setDistancia(0);
        setOrigen("");
        setDestino("");
    };

    const calcularPrecio = () => {

        const precio = (distancia / 1000) * Number(precioKm);

        return Math.max(precio, tarifaBase);
    };

    const precio = calcularPrecio();

    return (

        <View style={styles.container}>

            <MapComponent
                route={route}
                showMarkers={true}
            />

            <View style={styles.contentTwo}>

                <Text style={styles.title}>Calcular ruta por dirección</Text>

                <Text>Dirección de origen</Text>
                <TextInput
                    style={styles.inputTwo}
                    value={origen}
                    onChangeText={setOrigen}
                    placeholder="Ej: Corrientes 123, Buenos Aires"
                />

                <Text>Dirección de destino</Text>
                <TextInput
                    style={styles.inputTwo}
                    value={destino}
                    onChangeText={setDestino}
                    placeholder="Ej: Córdoba 450, Buenos Aires"
                />

                <Text>Precio por km</Text>
                <TextInput
                    style={styles.inputTwo}
                    value={precioKm}
                    onChangeText={setPrecioKm}
                    placeholder="Ej: 2000"
                    keyboardType="numeric"
                />

                <View style={styles.buttons}>

                    <Pressable
                        style={({ pressed }) => [
                            styles.button,
                            pressed && styles.buttonPressed,
                        ]}
                        onPress={calcularRuta}
                    >
                        <Text style={styles.buttonText}>Calculate</Text>
                    </Pressable>

                    <Pressable
                        style={({ pressed }) => [
                            styles.button,
                            pressed && styles.buttonPressed,
                        ]}
                        onPress={resetRuta}
                    >
                        <Text style={styles.buttonText}>Reset</Text>
                    </Pressable>

                </View>

                <Text style={styles.info}>
                    Distancia: {(distancia / 1000).toFixed(2)} km
                </Text>

                <Text style={styles.price}>
                    Precio estimado: ${precio.toFixed(2)}
                </Text>

            </View>

        </View>
    );
}
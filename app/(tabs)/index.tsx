import { styles } from "@/styles/globalStyles";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import MapComponent from "../../components/MapComponent";

export default function Index() {
  const [distance, setDistance] = useState(0);
  const [watcher, setWatcher] = useState<Location.LocationSubscription | null>(null);
  const [tarifaBase, setTarifaBase] = useState("5000");
  const [precioKm, setPrecioKm] = useState("2000");
  const [route, setRoute] = useState<Location.LocationObjectCoords[]>([]);
  const lastLocationRef = useRef<Location.LocationObjectCoords | null>(null);

  const router = useRouter();

  const calculaPrecio = () => {
    const precio = (distance / 1000) * Number(precioKm);
    return Math.max(precio, Number(tarifaBase));
  };

  const precio = calculaPrecio();

  function calcularDistancia(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371e3;

    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) *
      Math.cos(φ2) *
      Math.sin(Δλ / 2) *
      Math.sin(Δλ / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  const resetTracking = () => {
    setRoute([]);
    lastLocationRef.current = null;
    watcher?.remove();
    setDistance(0);
    setWatcher(null);
  };

  const startTracking = async () => {
    if (watcher) return;

    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permiso de ubicación denegado");
      return;
    }

    const sub = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 2000,
        distanceInterval: 5,
      },
      (loc) => {
        const coords = loc.coords;

        setRoute((prev) => [...prev, coords]);

        if (lastLocationRef.current) {
          const d = calcularDistancia(
            lastLocationRef.current.latitude,
            lastLocationRef.current.longitude,
            coords.latitude,
            coords.longitude
          );

          setDistance((prev) => prev + d);
        }

        lastLocationRef.current = coords;
      }
    );

    setWatcher(sub);
  };

  const stopTracking = () => {
    watcher?.remove();
    setWatcher(null);
  };

  return (
    <View style={styles.container}>
      <View style={{ flex: 1, width: "100%" }}>
        <MapComponent
          route={route}
          showUserLocation={true}
        />
      </View>
      <View style={styles.contentTwo}>
        <Text style={styles.title}>Calcular recorrido</Text>
        <View style={styles.viewinput}>
          <View>
            <Text style={styles.label}>Tarifa base</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={tarifaBase}
              onChangeText={setTarifaBase}
            />
          </View>

          <View>
            <Text style={styles.label}>Precio por km</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={precioKm}
              onChangeText={setPrecioKm}
            />
          </View>
        </View>

        <View style={styles.buttons}>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={startTracking}
          >
            <Text style={styles.buttonText}>Start</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={stopTracking}
          >
            <Text style={styles.buttonText}>Stop</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={resetTracking}
          >
            <Text style={styles.buttonText}>Reset</Text>
          </Pressable>
        </View>

        <View style={styles.viewInfo}>
          <Text style={styles.info}>
            Metros: {distance.toFixed(2)} |
          </Text>

          <Text style={styles.info}>
            Kilómetros: {(distance / 1000).toFixed(3)}
          </Text>
        </View>

        <Text style={styles.price}>
          Precio: ${precio.toFixed(2)}
        </Text>


      </View>

    </View>
  );
}


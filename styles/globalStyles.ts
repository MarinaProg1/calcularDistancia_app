import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#f5f7f1",
    },
    contentTwo: {
        margin: 20,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 30,
        color: "#312e2e",
    },

    info: {
        fontSize: 14,
        color: "#312e2e",
        marginTop: 10,
    },

    viewInfo: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 10
    },

    label: {
        color: "#312e2e",
        marginBottom: 5,
    },

    price: {
        fontSize: 22,
        fontWeight: "bold",
        borderColor: "#09ca12",
        borderWidth: 2,
        borderRadius: 30,
        marginTop: 20,
        padding: 8,
        color: "#09ca12",
    },

    buttons: {
        width: "90%",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
        gap: 20,
    },

    button: {
        backgroundColor: "#3078CF",
        width: "30%",
        borderRadius: 30,
        paddingVertical: 10,
        paddingHorizontal: 10,

        alignItems: "center",
        justifyContent: "center",
    },

    buttonPressed: {
        backgroundColor: "#1d1c5a",
        transform: [{ scale: 0.95 }],
    },

    buttonText: {
        color: "white",
        fontWeight: "bold",
    },

    viewinput: {
        width: "90%",
        flexDirection: "row",
        justifyContent: "space-between",
    },

    input: {
        width: 150,
        borderRadius: 30,
        padding: 8,
        marginBottom: 10,
        backgroundColor: "#d4e2de",
    },
    inputTwo: {
        width: "90%",
        borderRadius: 30,
        padding: 8,
        marginBottom: 10,
        backgroundColor: "#d4e2de",
    },

})
import { Dimensions, StyleSheet } from "react-native";

//["#631eb2","#6337a7","#ba33de","#8649be","#bf8fe7","#F3EAFB"];

//const adjust = 0.1 * Dimensions.get('window').width;
const fontAdjust = 1.4 * Dimensions.get('window').fontScale;

export const styles = StyleSheet.create({
    main: {
        backgroundColor: "#F3EAFB",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    board: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        padding: 20,
        gap: 22,
    },
    title: {
        fontSize: 30 * fontAdjust,
        fontWeight: "700",
        color: "#631EB2",
        textAlign: "center",
    },
    subtitle: {
        fontSize: 22 * fontAdjust,
        fontWeight: "700",
        color: "#6337A7",
        textAlign: "center",
    },
    button: {
        fontSize: 40 * fontAdjust,
        padding: 10,
        color: "#FFFFFF",
        fontWeight: 'bold',
    },
    counter: {
        backgroundColor: "#BF8FE7",
        padding: 12,
        flexDirection: "row",
        borderRadius: 10,
    },
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F8F3FC",
    },
    menuButton: {
        backgroundColor: "#631EB2",
        padding: 15,
        borderRadius: 10,
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: 16 * fontAdjust,
        fontWeight: "600",
    },
    image: {
        width: 200,
        height: 200,
    },
    input: {
        borderWidth: 1.5, borderColor: "#ba33de", borderRadius: 8,
        paddingHorizontal: 12, paddingVertical: 10, fontSize: 16 * fontAdjust, color: "#bf8fe7",
    },
    focused: { borderColor: "#631eb2" },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.35)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    menu: {
        width: '85%',
        maxWidth: 320,
        backgroundColor: "#F3EAFB",
        borderRadius: 16,
        paddingVertical: 8,
        elevation: 10,
        shadowColor: '#000',//"#631eb2"
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 20,
        gap: 14,
    },
    optionText: {
        fontSize: 16,
        fontWeight: '500',
    },
    error: {
        fontSize: 12 * fontAdjust,
        color: '#B2009D',
        fontStyle: 'italic',
    },
})
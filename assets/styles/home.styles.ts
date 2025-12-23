import { StyleSheet } from "react-native";

const createHomeStyles = () => {
    const styles = StyleSheet.create({
        homeScreenContainer: {
            padding: 10,
            display: 'flex',
            flexDirection: 'column',
            gap: 100,
            // height: '100%',  
        },


        numberInputContainer: {
            display: 'flex',
            width: '100%',
            height: 100,
            borderRadius: 5,
            overflow: 'hidden',
            backgroundColor: '#123456',
        },
        numberInput: {
            padding: 10,
            height: "100%",
            fontSize: 25,
            fontWeight: '500',
            borderWidth: 0,
            backgroundColor: 'transparent',
            color: '#fff',
            marginBottom: 20
        },
        resultValueInputContainer: {   
            width: '100%',
            height: 50,
            backgroundColor: '#ff9500',
            marginTop: 5,
            borderRadius: 5
        },


        keyboardContainer: {    
            height: "100%",
            backgroundColor: 'red',
            borderRadius: 5,
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
        },
        key: {
            backgroundColor: "#123456",
            padding: 10,
            textAlign: 'center',
            color: '#fff',
            fontSize: 20,
            borderWidth: 2,
            borderColor: "#fff",
        },
        keyText: {
            color: '#fff',
            fontSize: 30,
            fontWeight: '600',
            textAlign: 'center'
        },
        topKeysContainer: {
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        bottomKeysContainer: {
            display: 'flex',
            flexDirection: 'row',
            gap: 10,
        },
        bottomLeftKeysContainer: {
            display: 'flex', 
            flexDirection: 'column',
        },
        bottomRightKeysContainer: {
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'red',
        },
        bottomLeftKeyGroupContainer: {
            display: 'flex',
            flexDirection: 'row',
            width: '100%',
            flex: 3
        }
    })

    return styles;
}

export default createHomeStyles;
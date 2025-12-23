import { StyleSheet } from "react-native"

const createHistoryStyles = () => {
  const styles = StyleSheet.create({
    header: {
      padding: 10,
      backgroundColor: '#ff9500',
      borderRadius: 5,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    screenTitle: {
      fontSize: 25,
      fontWeight: 'bold',
      color: '#ffffff',
    },
    body: {
      backgroundColor: '#123456',
      height: 769,
      marginTop: 5,
      borderRadius: 5,
      display: 'flex',
      padding: 5
    },
    bodyStats: {
      backgroundColor: '#f4f4f4',
      padding: 10,
      borderRadius: 10,
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 20,
      marginBottom: 10
    },
    historyListContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      padding: 5
    },
    historyItem: {
      backgroundColor: '#f4f4f4',
      borderRadius: 5,
      padding: 15,
      marginBottom: 10,
    },
    expression: {
      fontSize: 23,
      fontWeight: 'bold'
    },
    result: {
      fontSize: 20
    }
  })

  return styles;
}

export default createHistoryStyles;
import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const Flatcard = () => {
  return (
    <View>
      <Text style={styles.heading}>
        Flat Cards
      </Text>
      <View style={styles.container}>
        <View style={styles.container}>
          <View style={[styles.card, styles.cardOne]}>
            <Text>Red</Text>
          </View>
          <View style={[styles.card, styles.cardTwo]}>
            <Text>Green</Text>
          </View>
          <View style={[styles.card, styles.cardThree]}>
            <Text>Blue</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 8
  },
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  card: {
    flex: 1,
    justifyContent: "center",
    alignItems: 'center',
    width: 100,
    height: 100,
    borderRadius: 4,
    margin: 8,
    fontWeight: "bold",
    fontSize:20,
  },
  cardOne: {
    backgroundColor: '#ce0808'
  },
  cardTwo: {
    backgroundColor: '#17a438'
  },
  cardThree: {
    backgroundColor: '#1f3aaf'
  }
})

export default Flatcard
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function ElevatedCards() {
    return (
        <View>
            <Text style={styles.heading}>Elevated Cards</Text>
            <ScrollView horizontal={true} >
                <View style={[styles.card, styles.cardElevated]} >
                   <Text>Tap One</Text>
                </View>
                 <View style={[styles.card, styles.cardElevated]} >
                   <Text>Tap Two</Text>
                </View>
                 <View style={[styles.card, styles.cardElevated]} >
                   <Text>Tap Three</Text>
                </View>
                 <View style={[styles.card, styles.cardElevated]} >
                   <Text>Tap Four</Text>
                </View>
                  <View style={[styles.card, styles.cardElevated]} >
                   <Text>Tap Five</Text>
                </View>
               
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        padding: 8
    },
    card:{
        justifyContent: "center",
        alignItems: 'center',
        width: 100,
        height: 100,
        borderRadius: 4,
        margin: 8,
        fontWeight: "bold",
        fontSize:20,
    },
    cardElevated: {
        backgroundColor: '#b81286',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    }
})
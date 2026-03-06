import { View, Text, StyleSheet, Image } from 'react-native'
import React from 'react'

const FancyCards = () => {
    return (
        <View>
            <Text style={styles.heading}>Fancy Cards</Text>
            <View style={[styles.card, styles.cardElevated]} >
                <Image
                    source={{ uri: "https://i.ibb.co.com/chk7gyqB/image.jpg" }}
                    style={styles.cardImage}
                />
                <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>John Wick</Text>
                    <Text style={styles.cardLabel}>An action hero</Text>
                    <Text style={styles.cardDes}>John Wick is a fictional character and the protagonist of the franchise.</Text>
                    <Text style={styles.cardFooter}>© 2023 Fancy Cards. All rights reserved.</Text>

                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        margin: 8
    },
    card: {},
    cardElevated: {
        backgroundColor: '#ffffff',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        borderRadius: 8,
        margin: 8,
        paddingBottom: 20,
    },
    cardImage: {    
        height: 210,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },

    cardBody: {
        flex: 1,
        flexGrow: 1,
        padding:8,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    cardLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#ba1515',
        marginBottom: 4,
    },
    cardDes: {
        fontSize: 14,
        color: '#333',
        marginBottom: 4,
    },
    cardFooter: {
        fontSize: 12,
        textAlign: 'center',
        color: '#191818',
        marginTop: 12,
    },
})

export default FancyCards
import { Image, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function ActionCard() {
    function openwebsite(websiteLink: string) {
        Linking.openURL(websiteLink)
    }
    return (
        <View>
            <Text style={styles.topHeading}>Blog Card</Text>
            <View>
                <View style={[styles.card, styles.cardElevated]}>
                    <View style={styles.headingContainer}>
                        <Text style={styles.headingTitle}>Naruto with a cute smily face!</Text>
                    </View>
                    <Image
                        source={{ uri: 'https://i.ibb.co.com/4g7ZWmYk/naruto-uzumaki-5120x2880-22818.jpg' }}
                        style={styles.cardImage}
                    />
                    <View style={styles.bodyContainer}>
                        <Text numberOfLines={2}>Naruto Uzumaki is a fictional character from the manga and anime series Naruto, created by Masashi Kishimoto.  </Text>
                    </View>
                    <View style={styles.footerContainer}>
                        <TouchableOpacity style={styles.readMoreButton}>
                            <Text onPress={() => openwebsite('https://khayers-lenscape.vercel.app/')}>Read More</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.readMoreButton}>
                            <Text onPress={() => openwebsite('https://khayers-lenscape.vercel.app/')}>Follow Us</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    topHeading: {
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
        padding: 8,
    },
    headingTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 4,
    },
    headingContainer: {
        padding: 8,
    },
    cardImage: {
        height: 240,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    bodyContainer: {
        padding: 8,
    },
    footerContainer: {
        padding: 8,
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    readMoreButton: {
        backgroundColor: '#007bff',
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 4,
    },


})
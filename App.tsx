import React from 'react'
import { View, Text, SafeAreaView, ScrollView } from 'react-native'
import Flatcard from './Components/Flatcard'
import ElevatedCards from './Components/ElevatedCards'
import FancyCards from './Components/FancyCards'
import ActionCard from './Components/ActionCard'

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        <Flatcard />
        <ElevatedCards/>
        <FancyCards/>
        <ActionCard/>
      </ScrollView>
    </SafeAreaView>
  )
}

export default App
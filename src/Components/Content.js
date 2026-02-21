import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Content = () => {

  function handleChange(){

    const names = ['Earn Money','Grow Money','Learn'];

    const int = Math.floor(Math.random()*3);

    return names[int];
}

  return (
    <View>
      <Text style={styles.content}>Lets {handleChange()}</Text>
    </View>
  )
}

export default Content

const styles = StyleSheet.create({
content:{
backgroundColor:'blue'
}
})
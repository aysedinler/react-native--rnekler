
import React, { useState } from 'react'
import { View, Text, Button, FlatList, Switch } from 'react-native'

const data = [
  { id: 0, name: "aysecafe", isFavorite: true },
  { id: 1, name: "pınarcafe", isFavorite: false },
  { id: 2, name: "fatihcafe", isFavorite: false },
  { id: 3, name: "fahocafe", isFavorite: true },
  { id: 4, name: "simaycafe", isFavorite: false },
  { id: 5, name: "ırmakcafe", isFavorite: false },

]

function App() {
  const [cafeList, setCafeList] = useState(data)
  const [showOnlyFavorites,setshowOnlyFavorites] = useState(false)

  function onFavoritesChange(isFavoriteSelected){
setshowOnlyFavorites(isFavoriteSelected)
isFavoriteSelected ?
setCafeList(cafeList.filter(cafe=>cafe.isFavorite))
:
setCafeList(data)
  }

  return (
    <View>
      <View style={{margin:10}}> 
        <Text>Show only favorites</Text>
      </View>
      <Switch  value={showOnlyFavorites} onValueChange={onFavoritesChange} />
      <FlatList data={cafeList} renderItem={({item}) =><Text style={{fontSize: 25}}>{item.name}</Text>}/>
    </View>
  )
}

export default App


import React from "react"
import {View,Text,Image,Button} from "react-native"

export default function FoodCard({food,addToCart}){

return(
<View style={{margin:10}}>

<Image
source={{uri:food.strMealThumb}}
style={{height:120}}
/>

<Text>{food.strMeal}</Text>

<Button
title="Add to Cart"
onPress={()=>addToCart(food)}
/>

</View>
)
}
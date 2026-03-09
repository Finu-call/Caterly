import React,{useEffect,useState,useContext} from "react"
import {View,FlatList} from "react-native"
import {getFoods} from "../services/foodAPI"
import FoodCard from "../components/FoodCard"
import {CartContext} from "../context/CartContext"

export default function HomeScreen(){

const[foods,setFoods]=useState([])
const{addToCart} = useContext(CartContext)

useEffect(()=>{
loadFoods()
},[])

const loadFoods = async()=>{
const data = await getFoods()
setFoods(data)
}

return(
<View>
<FlatList
data={foods}
keyExtractor={(item)=>item.idMeal}
renderItem={({item})=>(
<FoodCard food={item} addToCart={addToCart}/>
)}
/>
</View>
)
}
import React,{useContext} from "react"
import {View,Text,FlatList,Button} from "react-native"
import {CartContext} from "../context/CartContext"
import {addDoc,collection} from "firebase/firestore"
import {db} from "../firebase"

export default function CartScreen(){

const{cart}=useContext(CartContext)

const placeOrder = async()=>{

await addDoc(collection(db,"orders"),{
items:cart,
status:"pending",
createdAt:new Date()
})

alert("Order placed!")
}

return(
<View>

<FlatList
data={cart}
keyExtractor={(item)=>item.idMeal}
renderItem={({item})=>(
<Text>{item.strMeal}</Text>
)}
/>

<Button title="Place Order" onPress={placeOrder}/>

</View>
)
}
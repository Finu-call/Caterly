import React,{useEffect,useState} from "react"
import {View,FlatList,Text} from "react-native"
import {collection,getDocs} from "firebase/firestore"
import {db} from "../firebase"

export default function JobsScreen(){

const[jobs,setJobs]=useState([])

useEffect(()=>{
loadJobs()
},[])

const loadJobs = async()=>{

const query = await getDocs(collection(db,"jobs"))

const list=[]

query.forEach(doc=>{
list.push({...doc.data(),id:doc.id})
})

setJobs(list)

}

return(
<View>

<FlatList
data={jobs}
keyExtractor={(item)=>item.id}
renderItem={({item})=>(
<Text>{item.title} - {item.pay}</Text>
)}
/>

</View>
)
}
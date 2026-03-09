import React from "react"
import {View,Button} from "react-native"
import {addDoc,collection} from "firebase/firestore"
import {db} from "../firebase"

export default function AdminScreen(){

const addJob = async()=>{

await addDoc(collection(db,"jobs"),{
title:"Wedding Catering Chef",
pay:"$200/day",
location:"California",
description:"Need chef"
})

alert("Job added")

}

return(
<View>
<Button title="Add Job" onPress={addJob}/>
</View>
)
}
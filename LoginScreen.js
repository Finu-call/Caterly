import React,{useState} from "react"
import {View,TextInput,Button,Text} from "react-native"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "../firebase"

export default function LoginScreen({navigation}){

const[email,setEmail]=useState("")
const[password,setPassword]=useState("")
const[error,setError]=useState("")

const login = async()=>{

try{
await signInWithEmailAndPassword(auth,email,password)
navigation.replace("Main")
}catch(e){
setError(e.message)
}
}

return(
<View style={{padding:20}}>

<TextInput
placeholder="Email"
value={email}
onChangeText={setEmail}
/>

<TextInput
placeholder="Password"
secureTextEntry
value={password}
onChangeText={setPassword}
/>

<Button title="Login" onPress={login}/>

<Text>{error}</Text>

</View>
)
}
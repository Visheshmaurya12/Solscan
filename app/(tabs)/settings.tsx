import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import {SafeAreaView} from "react-native-safe-area-context";

export default function Settings(){
    return(
        <SafeAreaView>
            <Text>Settings</Text>
            <TouchableOpacity onPress={()=>{
                console.log("My Order Pressed");
            }}
            style={
                {
                    marginTop:20,
                    padding:10,
                    backgroundColor:"#1a1a2e",
                    borderRadius:10,
                }
            }
            >
                <Text>My Orders</Text>
                

            </TouchableOpacity>
        </SafeAreaView>
    )
}
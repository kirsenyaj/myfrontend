import {View, Text, Button} from 'react-native';
import styles from '../styles';
import {useState} from 'react';
import { TextInput } from 'react-native-web';
 
export default function RegisterPage({navigation}){
const[formData, setFormData] = useState({
    first_name:"",
    last_name:"",
    email:"",
    password:"",
    gender:"",
});    

const handleChange =(field, value) => {
    setFormData({...formData, [field]:value});
};
    return(
        <View style={styles.container}>
            <Text>User Registration</Text>

            <TextInput
            placeholder='First name'
            value={formData.first_name}
            onChangeText={(text)=> handleChange("first_name", text)}/>

            <TextInput
            placeholder='Last name'
            value={formData.last_name}
            onChangeText={(text)=> handleChange("last_name", text)}/>

            <TextInput
            placeholder='Email'
            value={formData.email}
            onChangeText={(text)=> handleChange("email", text)}/>

            <TextInput
            placeholder='Password'
            value={formData.password}
            onChangeText={(text)=> handleChange("password", text)}/>

            <TextInput
            placeholder='Gender'
            value={formData.gender}
            onChangeText={(text)=> handleChange("gender", text)}/>

            <Button
            title="Review and Submit"
            onPress={()=> navigation.navigate("Review", {formData})}/>
        </View>
    )
}
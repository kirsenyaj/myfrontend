import {View, Text, Button, Alert} from 'react-native';


export default function ReviewPage({route, navigation}){
    const{formData} = route.params

    const handleSubmit = async () => {
        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/registration/api/register/",
                formData
            );
            Alert.alert("Success", "User registered successfully");
            navigation.getBack();

        }catch (error) {
            Alert.alert("Error", JSON.stringify(error.response?.data || "Something went wrong"))

        }
    };
    return(
        <View>
            <Text>Review Information</Text>

            <Text>Firstname: {formData.first_name}</Text>
            <Text>Lastname: {formData.last_name}</Text>
            <Text>Email: {formData.email}</Text>
            <Text>Password: {formData.password}</Text>
            <Text>Gender: {formData.gender}</Text>

            <Button title="Go back to edit" onPress = {() => navigation.goBack()}/>
            <Button title="Submit" onPress={handleSubmit}/>
        </View>
    )
}
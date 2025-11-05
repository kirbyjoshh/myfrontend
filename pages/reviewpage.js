//reviewpage.js

import React from 'react';
import { View, Text, Button, Alert } from 'react-native';
import styles from '../styles.js';
import axios from 'axios';

export default function ReviewPage({ navigation, route }) {
    const { formData } = route.params;

    const handleSubmit = async () => {
        try {
            const response = await axios.post('http://127.0.0.1:8000/registration/api/register/', formData);
            Alert.alert('Success', 'User registered successfully');
            navigation.goBack(); 
        } catch (error) {
            console.error('Error', JSON.stringify(error.response?.data || "Something went wrong"));
            Alert.alert('Error', 'There was an issue with registration. Check the console for details.');
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Review Information</Text>

            <View style={styles.userCard}>
                <Text style={styles.userInfo}>
                    <Text style={styles.userLabel}>Firstname: </Text> 
                    {formData.first_name}
                </Text>
                <Text style={styles.userInfo}>
                    <Text style={styles.userLabel}>Lastname: </Text>
                    {formData.last_name}
                </Text>
                <Text style={styles.userInfo}>
                    <Text style={styles.userLabel}>Email: </Text>
                    {formData.email}
                </Text>
                <Text style={styles.userInfo}>
                    <Text style={styles.userLabel}>Password: </Text>
                    {"*".repeat(formData.password.length)} 
                </Text>
                <Text style={styles.userInfo}>
                    <Text style={styles.userLabel}>Gender: </Text>
                    {formData.gender}
                </Text>
            </View>

            <View style={{ marginTop: 20 }}>
                <Button 
                    title="Go back to edit"
                    color=" rgb(6, 32, 73)" 
                    onPress={() => navigation.goBack()}
                />
            </View>

            <View style={{ marginTop: 10 }}>
                <Button
                    title="Submit Registration"
                    color=" rgb(6, 32, 73)" 
                    onPress={handleSubmit}
                />
            </View>
        </View>
    );
}
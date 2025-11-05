import {View, Text, FlatList, Button} from "react-native";
import axios from "axios";
import {useState, useEffect} from "react";
import styles from "../styles";

export default function UserListPage({ navigation }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/registration/api/users/")
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleEdit = (user) => {
    navigation.navigate("EditUser", { user });
  };

  const handleDelete = (id) => {
    axios.delete(`http://127.0.0.1:8000/registration/api/users/${id}/`)
    .then(() => {
        setUsers(users.filter((user) => user.id !== id));
    })
    .catch((err) => {
        console.log(err);
    });
  };

  return (
    <View style={styles.container}> 
      <Text style={styles.title}>Registered Users</Text> 
      <FlatList
        data={users}
        style={styles.flatListContainer}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.userCard}> 
            <Text style={styles.userInfo}>
              <Text style={styles.userLabel}>First Name: </Text> 
              {item.first_name}
            </Text>
            <Text style={styles.userInfo}> 
              <Text style={styles.userLabel}>Last Name: </Text> 
              {item.last_name}
            </Text>
            <Text style={styles.userInfo}> 
              <Text style={styles.userLabel}>Email: </Text> 
              {item.email}
            </Text>
            <Text style={styles.userInfo}> 
              <Text style={styles.userLabel}>Password: </Text>
              {item.password}
            </Text>
            <Text style={styles.userInfo}> 
              <Text style={styles.userLabel}>Gender: </Text>
              {item.gender}
            </Text>
            <View>
              <Button 
                title="Edit"
                color={"#666666ff"} 
                onPress={() => handleEdit(item)} 
              />
              <Button 
                title="Delete"
                color={"red"} 
                onPress={() => handleDelete(item.id)} 
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}
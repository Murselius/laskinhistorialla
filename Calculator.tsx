import { Button, View, Text, SafeAreaView, TextInput } from "react-native";
import { RootStackScreenProps } from "./types";
import { useState } from "react";
import { styles } from "./styles";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

export default function Calculator({ navigation }: RootStackScreenProps<'Calculator'>) {

      const [input1, setInput1] = useState('');
      const [input2, setInput2] = useState('');
      const [result, setResult] = useState('Result: ');
      const [historia, setHistoria] = useState([{id: '0', title: 'History'}]);
    
      const handleAddition = () => {
        const result = Number(input1) + Number(input2);
        setResult(`Result: ${result}`);
        const uusiMerkinta = {
          //asetetaan id:ksi nykyhetki koska se on varmasti uniikki
          id: Date.now().toString(),
          title: `${input1} + ${input2} = ${result}`
        };
    
        setHistoria(prevHistoria => [...prevHistoria, uusiMerkinta]);
      }
    
      const handleSubtraction = () => {
        const result = Number(input1) - Number(input2);
        setResult(`Result: ${result}`);
        const uusiMerkinta = {
          //asetetaan id:ksi nykyhetki koska se on varmasti uniikki
          id: Date.now().toString(),
          title: `${input1} - ${input2} = ${result}`
        };
    
        setHistoria(prevHistoria => [...prevHistoria, uusiMerkinta]);
    }

  return (
      <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="auto" />
          <Text style={{fontWeight: 'bold'}}>{result}</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={input1}
            onChangeText={setInput1}
            />
            <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={input2}
            onChangeText={setInput2}
            />
            <View style={styles.inner}>
              <Button title="+" onPress={handleAddition} />
              <Button title="-" onPress={handleSubtraction} />
                    <Button
                    title="History"
                    onPress={() => navigation.navigate('History', {historia})} // Navigate to the Settings screen
                />
            </View>
                  </SafeAreaView>
        </SafeAreaProvider>

  );
}
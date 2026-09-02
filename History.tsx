import { Button, View, Text, SafeAreaView, FlatList } from "react-native";
import { RootStackScreenProps } from "./types";
import { styles } from "./styles";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function History({ navigation, route }: RootStackScreenProps<'History'>) {

    const { historia } = route.params;

  return (
     <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="auto" />
        <FlatList
              data={historia}
              renderItem={({ item }) => (
                <View style={styles.item}>
                  <Text style={styles.itemText}>{item.title}</Text>
                </View>
              )}
              keyExtractor={item => item.id}
            />
          </SafeAreaView>
    </SafeAreaProvider>
  );
}
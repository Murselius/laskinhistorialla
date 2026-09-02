import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  inner: {
    flexDirection: 'row',
    gap: 30,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 30,
  },

  input: {
    fontWeight: 'bold',
    borderWidth: 1,
    width: 200,
    height: 50,
  },

  item: {
    gap: 10,
    alignItems: 'center',
  },

  itemText: {
    fontSize: 16,
  },
});
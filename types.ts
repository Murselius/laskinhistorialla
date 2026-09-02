import { NativeStackScreenProps } from "@react-navigation/native-stack";

export type RootStackParamList = {
  Calculator: undefined;
  History: { historia: { id: string; title: string; }[] };
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
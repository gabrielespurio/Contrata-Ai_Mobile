import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ApplicationsScreen from "@/screens/ApplicationsScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type ApplicationsStackParamList = {
  Applications: undefined;
};

const Stack = createNativeStackNavigator<ApplicationsStackParamList>();

export default function ApplicationsStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Applications"
        component={ApplicationsScreen}
        options={{
          headerTitle: "Minhas Candidaturas",
        }}
      />
    </Stack.Navigator>
  );
}

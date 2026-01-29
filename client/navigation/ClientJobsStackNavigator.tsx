import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ClientJobsScreen from "@/screens/ClientJobsScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type ClientJobsStackParamList = {
  ClientJobs: undefined;
};

const Stack = createNativeStackNavigator<ClientJobsStackParamList>();

export default function ClientJobsStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="ClientJobs"
        component={ClientJobsScreen}
        options={{
          headerTitle: () => <HeaderTitle title="Contrata AI" />,
        }}
      />
    </Stack.Navigator>
  );
}

import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack >
    <Stack.Screen 
      name="index"
      options={{
        title:"Home",
        headerTitleAlign:"center",
      }}
    />
    <Stack.Screen 
      name="details"
      options={{
        title:"Details",
        headerBackButtonDisplayMode:"minimal",
        headerTitleAlign:"center",
        presentation:"formSheet",
        sheetAllowedDetents:[0.3,0.5,0.9],
        sheetGrabberVisible:true,
      }}
    />

  </Stack>;
}

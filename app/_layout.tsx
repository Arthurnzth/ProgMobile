import { Stack } from "expo-router";
import { MD3LightTheme, PaperProvider } from "react-native-paper";

const tema = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#144480",
    secondary: "#021123",
    background: "#021123",
    surface: "#144480",
    onPrimary: "#4c6bcf"

  }
}

export default function RootLayout() {
  return (
  <PaperProvider theme={tema}>
    <Stack /> 
  </PaperProvider> 
  );
}

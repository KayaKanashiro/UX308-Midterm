import { Text, View } from "react-native";
import { earthquake } from "../earthquake.js";

export function Earthquake({ intensity }) {
  let result = earthquake(intensity);
  return (
    <View>
      <Text>
        earthquake(intensity={intensity}) returned "{result}"
      </Text>
    </View>
  );
}

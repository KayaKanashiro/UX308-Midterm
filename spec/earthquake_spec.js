import { Text, View } from "react-native";
import { earthquakeDamage } from "../src/earthquake.js";

export function EarthquakeDamage({ intensity }) {
  let result = earthquakeDamage(intensity);

  return (
    <View>
      <Text>
        earthquakeDamage(intensity={intensity}) returned "{result}"
      </Text>
    </View>
  );
}

import { Text, View } from "react-native";
import { gymMembership } from "../gymMembership.js";

export function GymMembership({ cost, friends }) {
  let total = gymMembership(cost, friends);

  return (
    <View>
      <Text>
        gymMembership(cost={cost}, friends={friends}) returned ${total.toFixed(2)}
      </Text>
    </View>
  );
}

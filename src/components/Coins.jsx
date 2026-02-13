import { Text, View,} from 'react-native';

import { coins } from "../Coins.js";

export function Coins({nickels, dimes, quarters, loonies, toonies }) {

    let total = coins(nickels, dimes, quarters, loonies, toonies);
    return (
        <View>
            <Text> coins({nickels}, {dimes}, {quarters}, {loonies}, {toonies}) returned {total}</Text>
        </View>
    );
}
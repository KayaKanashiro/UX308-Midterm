import { Text, View,} from 'react-native';

import { f2c } from "../f2c.js";

export function F2C({fahrenheit}) {
let c = f2c(fahrenheit)

return(
        <View>
            <Text>c({fahrenheit}) returned { c }</Text>
        </View>
    );
}

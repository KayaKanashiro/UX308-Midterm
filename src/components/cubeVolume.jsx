import { Text, View,} from 'react-native';

import { cubeVolume } from "../cubeVolume.js";

export function CubeVolume ({heightMeters}){
    let volume = cubeVolume(heightMeters)

    return(
        <View>
            <Text>volume({heightMeters}) returned { volume }</Text>
        </View>
    );
}

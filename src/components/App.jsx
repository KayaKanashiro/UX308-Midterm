import {Hello} from './Hello.jsx';
import { SnowRemoval } from './SnowRemoval.jsx';
import { Coins } from './Coins.jsx';
import { F2C } from './f2c.jsx';
import { CubeVolume } from './cubeVolume.jsx';
import { GymMembership } from './gymMembership.jsx';
import { Earthquake } from "./earthquake.jsx";

import { 
  View,
} from 'react-native';


export default function App() {
  return (
    <View>
      <Hello name="Rich" />
      <Hello />
      <Hello name="Biff" />
      <SnowRemoval cm={3} />
      <Coins nickels= {10} dimes = {10} quarters = {4} loonies = {1} toonies = {1} />
      <F2C fahrenheit = {70} />
      <CubeVolume heightMeters = {6} />
      <GymMembership cost={100} friends={3} />
      <Earthquake intensity={5.2} />
    </View>
  );
}
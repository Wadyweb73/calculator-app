// import createHomeStyles from '@/assets/styles/home.styles';
// import { Ionicons } from '@expo/vector-icons';
// import React from 'react';
// import { Text, TouchableOpacity, View } from 'react-native';

//   const CalculatorKeyboard = () => {
//     const styles = createHomeStyles();

//     const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

//     return (
//       <View style={styles.keyboardContainer}>
//         <View style={styles.topKeysContainer}>
//           <TouchableOpacity style={[styles.key, {
//             width: '25%'
//           }]}>
//             <Text style={styles.keyText}>C</Text>
//           </TouchableOpacity>

//           <TouchableOpacity  style={[styles.key, {
//             width: '25%'
//           }]}>
//             <Text style={styles.keyText}>÷</Text>
//           </TouchableOpacity>

//           <TouchableOpacity  style={[styles.key, {
//             width: '25%'
//           }]}>
//             <Text style={styles.keyText}>X</Text>
//           </TouchableOpacity>

//           <TouchableOpacity  style={[styles.key, {
//             width: '25%'
//           }]}>
//             <Ionicons name='backspace' color={'red'} size={30}/>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.bottomKeysContainer}>
//           <View style={styles.bottomLeftKeysContainer}>

//             <View style={styles.bottomLeftKeyGroupContainer}>
//               <View style={styles.key}> 
//                 <TouchableOpacity style={{
//                   padding: 10,
//                   display: 'flex'.
//                 }}>
//                   <View>
//                     <TouchableOpacity>
//                       <Text style={styles.keyText}>1</Text>
//                     </TouchableOpacity>
//                   </View>
//                 </TouchableOpacity>
//               </View>
//               <View style={styles.key}> 
//                 <TouchableOpacity>
//                   <View>
//                     <TouchableOpacity>
//                       <Text style={styles.keyText}>2</Text>
//                     </TouchableOpacity>
//                   </View>
//                 </TouchableOpacity>
//               </View>
//               <View style={styles.key}> 
//                 <TouchableOpacity>
//                   <View>
//                     <TouchableOpacity>
//                       <Text style={styles.keyText}>3</Text>
//                     </TouchableOpacity>
//                   </View>
//                 </TouchableOpacity>
//               </View>
//             </View>

//           </View>
 
//           <View style={styles.bottomRightKeysContainer}>
//               <TouchableOpacity style={styles.key}>
//                 <Text style={styles.keyText}>-</Text>
//               </TouchableOpacity>

//               <TouchableOpacity style={styles.key}>
//                 <Text style={styles.keyText}>+</Text>
//               </TouchableOpacity>

//               <TouchableOpacity style={styles.key}>
//                 <Text style={styles.keyText}>=</Text>
//               </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     );
//   }

//   export default CalculatorKeyboard;


import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

type Props = {
  onKeyPress: (key: string) => void;
  onBackspacePress: () => void;
};

const CalculatorKeyboard = ({ onKeyPress, onBackspacePress } : Props) => {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '%', '.', '√', 'log', 'π', 'sin', 'cos', 'tan'];

  return (
    <View
      style={{
        flex: 1,
        paddingTop: 12,
        justifyContent: 'flex-end',
      }}
    >
      {/* TOP KEYS */}
      <View
        style={{
          flexDirection: 'row',
          marginBottom: 5,
        }}
      >
        {['C', '÷', '*'].map((key) => (
          <TouchableOpacity 
            key={key}
            style={{
              flex: 1,
              height: 60,
              margin: 4,
              borderRadius: 12,
              backgroundColor: '#2a2a2a',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => onKeyPress(key)}
          >
            <Text style={{ color: '#fff', fontSize: 22 }}>{key}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={{
            flex: 1,
            height: 60,
            margin: 4,
            borderRadius: 12,
            backgroundColor: '#2a2a2a',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => onBackspacePress()}
        >
          <Ionicons name="backspace" size={26} color="red" />
        </TouchableOpacity>
      </View>

      {/* BOTTOM KEYS */}
      <View
        style={{
          flexDirection: 'row',
          height: 580
        }}
      >
        {/* LEFT NUMBERS */}
        <View
          style={{
            flex: 3,
            flexDirection: 'row',
            flexWrap: 'wrap',
          }}
        >
          {keys.map((key) => (
            <TouchableOpacity
              key={key}
              style={{
                width: '33.33%',
                height: 96.5,
                padding: 4,
              }}
              onPress={() => {
                onKeyPress(key)
              }
            }
            >
              <View
                style={{
                  flex: 1,
                  borderRadius: 14,
                  backgroundColor: '#1f1f1f',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: '#fff', fontSize: 22 }}>{key}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* RIGHT OPERATORS */}
        <View
          style={{
            flex: 1,
          }}
        >
          {['-', '+', '='].map((key, index) => (
            <TouchableOpacity
              key={key}
              style={{
                flex: 1,
                margin: 4,
                borderRadius: 14,
                backgroundColor: (key === '=') ? '#ff9500' : '#123456',
                justifyContent: 'center',
                alignItems: 'center',
              }}
              onPress={() => onKeyPress(key)}
            >
              <Text
                style={{
                  color: '#fff',
                  fontSize: 26,
                  fontWeight: 'bold',
                }}
              >
                {key}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

export default CalculatorKeyboard;

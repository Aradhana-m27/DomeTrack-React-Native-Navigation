import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

export default function HomeScreen({ navigation }) {
  const popScale = useRef(new Animated.Value(0.6)).current;
  const popOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(popScale, {
        toValue: 1,
        friction: 5,
        tension: 120,
        useNativeDriver: true,
      }),
      Animated.timing(popOpacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();
  }, [popOpacity, popScale]);

  const goToBasics = () => {
    navigation.navigate('Basics', { topic: 'Field Guide Basics' });
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPress={goToBasics}
        style={({ pressed }) => [
          styles.hitArea,
          pressed && styles.pressed,
        ]}
      >
        <Animated.View
          style={[
            styles.stage,
            {
              opacity: popOpacity,
              transform: [{ scale: popScale }],
            },
          ]}
        >
          <View style={styles.cloud}>
            <Text style={styles.cloudText}>{"I'm here to guide!"}</Text>
            <Text style={styles.cloudCta}>Tap to open Basics ›</Text>
          </View>

          <Svg width={156} height={134} viewBox="0 0 156 134">
            <Circle cx={78} cy={8} r={5} fill="#E6ECFF" />
            <Circle cx={78} cy={20} r={3.5} fill="#E6ECFF" />

            <Rect x={76} y={26} width={4} height={14} rx={2} fill="#8BC5FF" />
            <Circle cx={78} cy={25} r={7} fill="#F2C97D" />

            <Rect
              x={38}
              y={38}
              width={80}
              height={70}
              rx={32}
              fill="#8BC5FF"
              stroke="#E6ECFF"
              strokeWidth={3}
            />

            <Ellipse cx={61} cy={68} rx={6} ry={7.5} fill="#0D1326" />
            <Ellipse cx={95} cy={68} rx={6} ry={7.5} fill="#0D1326" />
            <Circle cx={63} cy={65} r={2} fill="#E6ECFF" />
            <Circle cx={97} cy={65} r={2} fill="#E6ECFF" />

            <Ellipse cx={50} cy={79} rx={7} ry={4} fill="#FF8AA5" opacity={0.85} />
            <Ellipse cx={106} cy={79} rx={7} ry={4} fill="#FF8AA5" opacity={0.85} />

            <Path
              d="M 68 81 Q 78 91 88 81"
              stroke="#0D1326"
              strokeWidth={3.2}
              strokeLinecap="round"
              fill="none"
            />

            <Rect x={51} y={108} width={20} height={11} rx={5.5} fill="#F2C97D" />
            <Rect x={85} y={108} width={20} height={11} rx={5.5} fill="#F2C97D" />
          </Svg>

          <Text style={styles.label}>NOVA · DOME GUIDE</Text>
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D1326',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  hitArea: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    transform: [{ scale: 0.97 }],
  },
  stage: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 28,
    paddingHorizontal: 24,
    borderRadius: 24,
    backgroundColor: '#17213E',
    borderWidth: 1.5,
    borderColor: '#F2C97D',
    width: '100%',
    maxWidth: 340,
  },
  cloud: {
    backgroundColor: '#E6ECFF',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F2C97D',
  },
  cloudText: {
    color: '#0D1326',
    fontSize: 17,
    fontWeight: '900',
  },
  cloudCta: {
    color: '#3A4A75',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  label: {
    color: '#F2C97D',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.4,
  },
});
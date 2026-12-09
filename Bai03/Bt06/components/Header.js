import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import Svg, {
  Rect,
  Circle,
  Path,
  G,
  Text as SvgText
} from 'react-native-svg';

export default function Header({ notes }) {
  const important = notes.filter(
    item => item.important
  ).length;

  return (
    <View>
      <View style={styles.banner}>
        <Svg width="100%" height="190" viewBox="0 0 340 170">

          <Rect
            width="340"
            height="170"
            fill="#171719"
          />

          {Array.from({ length: 100 }, (_, i) => (
            <Circle
              key={i}
              cx={(i * 73 + 19) % 340}
              cy={(i * 47 + 9) % 170}
              r={i % 6 === 0 ? 2 : 0.7}
              fill="#999999"
              opacity={0.25}
            />
          ))}

          <Path
            d="M0 100 L340 20 M0 125 L340 65"
            stroke="#69527d"
            strokeWidth="22"
            opacity={0.3}
          />

          <G rotation="-7" origin="170,80">

            <SvgText
              x="165"
              y="70"
              fontSize="47"
              fontWeight="900"
              fontStyle="italic"
              textAnchor="middle"
              fill="#090909"
              stroke="#090909"
              strokeWidth="8"
            >
              GRAFFITI
            </SvgText>

            <SvgText
              x="165"
              y="70"
              fontSize="47"
              fontWeight="900"
              fontStyle="italic"
              textAnchor="middle"
              fill="#b7a3ce"
            >
              GRAFFITI
            </SvgText>

            <SvgText
              x="180"
              y="112"
              fontSize="40"
              fontWeight="900"
              fontStyle="italic"
              textAnchor="middle"
              fill="#a3b18a"
            >
              NOTES!
            </SvgText>

            <Path
              d="M60 120 L280 115 L90 130 L245 130"
              stroke="#b7a3ce"
              strokeWidth="3"
              fill="none"
            />

            <Path
              d="M70 67 V92 M120 68 V80 M250 68 V95"
              stroke="#b7a3ce"
              strokeWidth="3"
              strokeLinecap="round"
            />

          </G>

          <Path
            d="M280 20 L286 7 L294 20 L307 10 L302 34 L282 34 Z"
            fill="none"
            stroke="#a3b18a"
            strokeWidth="2"
          />

          <SvgText
            x="170"
            y="155"
            textAnchor="middle"
            fontSize="11"
            fontWeight="bold"
            fill="#bdbdc2"
          >
            NGUYỄN LÊ DUY ANH
          </SvgText>

        </Svg>
      </View>

      <View style={styles.stats}>

        <View style={styles.stat}>
          <Text style={styles.number}>
            {String(notes.length).padStart(2, '0')}
          </Text>
          <Text style={styles.label}>GHI CHÚ</Text>
        </View>

        <View style={styles.stat}>
          <Text style={[
            styles.number,
            { color: '#a3b18a' }
          ]}>
            {String(important).padStart(2, '0')}
          </Text>

          <Text style={styles.label}>
            QUAN TRỌNG
          </Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.number}>OFF</Text>
          <Text style={styles.label}>LOCAL SAVE</Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#171719',
    borderWidth: 1,
    borderColor: '#39393c',
    borderRadius: 8,
    overflow: 'hidden'
  },

  stats: {
    flexDirection: 'row',
    gap: 9,
    marginVertical: 16
  },

  stat: {
    flex: 1,
    padding: 12,
    borderRadius: 5,
    backgroundColor: '#222225',
    borderWidth: 1,
    borderColor: '#39393c'
  },

  number: {
    fontSize: 28,
    fontWeight: '900',
    fontStyle: 'italic',
    color: '#b7a3ce'
  },

  label: {
    fontSize: 10,
    color: '#a0a0a5',
    fontWeight: '700',
    marginTop: 6
  }
});
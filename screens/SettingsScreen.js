import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

const OPTIC_PROFILES = ['Naked Eye', 'Binoculars', 'Telescope'];
const DISPLAY_MODES = [
  { id: 'standard', label: 'Standard', accent: '#8BC5FF', bg: '#17213E' },
  { id: 'red', label: 'Red-Light', accent: '#FF7B7B', bg: '#2A1218' },
  { id: 'gold', label: 'Warm Gold', accent: '#F2C97D', bg: '#221C10' },
];

export default function SettingsScreen() {
  const [darkContrast, setDarkContrast] = useState(true);
  const [transitAlerts, setTransitAlerts] = useState(true);
  const [dewWarning, setDewWarning] = useState(false);
  const [soundChime, setSoundChime] = useState(true);
  const [profile, setProfile] = useState('Binoculars');
  const [displayMode, setDisplayMode] = useState('standard');

  const activeMode =
    DISPLAY_MODES.find((m) => m.id === displayMode) || DISPLAY_MODES[0];

  const activeCount = [
    darkContrast,
    transitAlerts,
    dewWarning,
    soundChime,
  ].filter(Boolean).length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Live Optics Preview Card */}
      <View
        style={[
          styles.previewCard,
          { backgroundColor: activeMode.bg, borderColor: activeMode.accent },
        ]}
      >
        <Text style={[styles.kicker, { color: activeMode.accent }]}>
          OPTICS CALIBRATION · {profile.toUpperCase()}
        </Text>
        <Text style={styles.previewTitle}>{activeMode.label} Mode Active</Text>
        <Text style={styles.previewDesc}>
          {activeCount} of 4 observatory safeguards enabled for tonight's session.
        </Text>
      </View>

      {/* Display Mode Selector */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Screen Tone</Text>
        <View style={styles.rowWrap}>
          {DISPLAY_MODES.map((mode) => {
            const selected = mode.id === displayMode;
            return (
              <Pressable
                key={mode.id}
                onPress={() => setDisplayMode(mode.id)}
                style={[
                  styles.chip,
                  selected && {
                    backgroundColor: 'rgba(242, 201, 125, 0.14)',
                    borderColor: mode.accent,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    selected && { color: mode.accent },
                  ]}
                >
                  {mode.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Gear Profile */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Active Gear</Text>
        <View style={styles.rowWrap}>
          {OPTIC_PROFILES.map((item) => {
            const selected = item === profile;
            return (
              <Pressable
                key={item}
                onPress={() => setProfile(item)}
                style={[styles.chip, selected && styles.chipActiveBlue]}
              >
                <Text
                  style={[styles.chipText, selected && styles.chipTextLight]}
                >
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Interactive Switches */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Observatory Toggles</Text>

        <SettingRow
          label="Dark-Adapted Contrast"
          sub="Dims bright borders to protect night vision"
          value={darkContrast}
          onValueChange={setDarkContrast}
        />
        <View style={styles.divider} />
        <SettingRow
          label="Transit Reminders"
          sub="Alert 15 minutes before peak visibility"
          value={transitAlerts}
          onValueChange={setTransitAlerts}
        />
        <View style={styles.divider} />
        <SettingRow
          label="Dew-Heater Warning"
          sub="Notify when humidity climbs near lens fogging"
          value={dewWarning}
          onValueChange={setDewWarning}
        />
        <View style={styles.divider} />
        <SettingRow
          label="Session Check-In Chime"
          sub="Soft audio cue when logging an observation"
          value={soundChime}
          onValueChange={setSoundChime}
        />
      </View>
    </ScrollView>
  );
}

function SettingRow({ label, sub, value, onValueChange }) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingTextWrap}>
        <Text style={styles.settingLabel}>{label}</Text>
        <Text style={styles.settingSub}>{sub}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#0D1326', true: '#F2C97D' }}
        thumbColor={value ? '#0D1326' : '#A7B5D9'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1326' },
  content: { padding: 16, gap: 14, paddingBottom: 32 },
  previewCard: {
    borderRadius: 20,
    padding: 18,
    borderWidth: 1.5,
    gap: 4,
  },
  kicker: { fontSize: 11, fontWeight: '900', letterSpacing: 1.2 },
  previewTitle: { color: '#E6ECFF', fontSize: 20, fontWeight: '900' },
  previewDesc: { color: '#A7B5D9', fontSize: 13, lineHeight: 18 },
  card: {
    backgroundColor: '#17213E',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 197, 255, 0.18)',
    gap: 12,
  },
  sectionTitle: { color: '#E6ECFF', fontSize: 15, fontWeight: '800' },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#0D1326',
    borderWidth: 1,
    borderColor: 'rgba(167, 181, 217, 0.25)',
  },
  chipActiveBlue: {
    backgroundColor: 'rgba(139, 197, 255, 0.18)',
    borderColor: '#8BC5FF',
  },
  chipText: { color: '#A7B5D9', fontSize: 12, fontWeight: '800' },
  chipTextLight: { color: '#E6ECFF' },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 4,
  },
  settingTextWrap: { flex: 1 },
  settingLabel: { color: '#E6ECFF', fontSize: 14, fontWeight: '700' },
  settingSub: { color: '#A7B5D9', fontSize: 12, marginTop: 1 },
  divider: {
    height: 1,
    backgroundColor: 'rgba(167, 181, 217, 0.12)',
  },
});
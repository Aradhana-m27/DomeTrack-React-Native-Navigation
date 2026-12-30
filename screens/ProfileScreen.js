import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const CONDITIONS = ['Clear Sky', 'Crescent Watch', 'Deep Field', 'Meteor Alert'];
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const MILESTONES = [
  { nights: 1, title: 'First Light', perk: 'Logged your opening night' },
  { nights: 3, title: 'Star Gazer', perk: '3-night steady cadence' },
  { nights: 7, title: 'Deep-Sky Keeper', perk: 'Full week under the dome' },
  { nights: 14, title: 'Observatory Fellow', perk: 'Two-week dedication seal' },
];

function getRank(streak) {
  let current = MILESTONES[0];
  for (const m of MILESTONES) {
    if (streak >= m.nights) current = m;
  }
  const next = MILESTONES.find((m) => m.nights > streak) || null;
  return { current, next };
}

export default function ProfileScreen() {
  const [streak, setStreak] = useState(6);
  const [bestStreak, setBestStreak] = useState(9);
  const [totalSessions, setTotalSessions] = useState(24);
  const [loggedToday, setLoggedToday] = useState(false);
  const [condition, setCondition] = useState('Clear Sky');
  const [weekLog, setWeekLog] = useState([true, true, false, true, true, true, false]);
  const [celebration, setCelebration] = useState(null);

  const { current: rank, next: nextRank } = useMemo(() => getRank(streak), [streak]);

  const progressPct = useMemo(() => {
    if (!nextRank) return 100;
    const prevThreshold = rank.nights;
    const span = Math.max(1, nextRank.nights - prevThreshold);
    return Math.min(100, Math.round(((streak - prevThreshold) / span) * 100));
  }, [streak, rank, nextRank]);

  function handleShowUp() {
    const nextStreak = loggedToday ? streak : streak + 1;
    const nextBest = Math.max(bestStreak, nextStreak);
    const nextTotal = loggedToday ? totalSessions : totalSessions + 1;

    setStreak(nextStreak);
    setBestStreak(nextBest);
    setTotalSessions(nextTotal);
    setLoggedToday(true);

    const updatedWeek = [...weekLog];
    updatedWeek[updatedWeek.length - 1] = true;
    setWeekLog(updatedWeek);

    const unlockedMilestone = MILESTONES.find((m) => m.nights === nextStreak);

    setCelebration({
      badge: unlockedMilestone ? 'NEW RANK UNLOCKED' : 'SHOW-UP LOGGED',
      title: unlockedMilestone
        ? `${unlockedMilestone.title} Earned!`
        : `${nextStreak}-Night Streak Alive`,
      subtitle: unlockedMilestone
        ? unlockedMilestone.perk
        : `You showed up under ${condition}. Consistency beats perfection.`,
      streak: nextStreak,
    });
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Identity + Streak Card */}
        <View style={styles.heroCard}>
          <View style={styles.topRow}>
            <View>
              <Text style={styles.kicker}>OBSERVER LOGBOOK</Text>
              <Text style={styles.name}>Aradhana · Dome 04</Text>
            </View>
            <View style={styles.rankPill}>
              <Text style={styles.rankPillText}>{rank.title}</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{streak}d</Text>
              <Text style={styles.statLabel}>Streak</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{bestStreak}d</Text>
              <Text style={styles.statLabel}>Best</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{totalSessions}</Text>
              <Text style={styles.statLabel}>Sessions</Text>
            </View>
          </View>

          {/* Progress to next rank */}
          <View style={styles.progressBlock}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>
                {nextRank
                  ? `${Math.max(0, nextRank.nights - streak)} night(s) to ${nextRank.title}`
                  : 'Top rank reached'}
              </Text>
              <Text style={styles.progressPct}>{progressPct}%</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
            </View>
          </View>

          <Pressable
            style={[styles.ctaButton, loggedToday && styles.ctaButtonDone]}
            onPress={handleShowUp}
          >
            <Text style={styles.ctaText}>
              {loggedToday ? 'Logged Tonight · Celebrate Again' : "Log Tonight's Show-Up"}
            </Text>
          </Pressable>
        </View>

        {/* 7-Night Consistency Strip */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>7-Night Cadence</Text>
          <View style={styles.daysRow}>
            {DAYS.map((day, idx) => {
              const active = weekLog[idx];
              return (
                <View key={`${day}-${idx}`} style={styles.dayCol}>
                  <View style={[styles.dayDot, active && styles.dayDotActive]}>
                    <Text style={[styles.dayCheck, active && styles.dayCheckActive]}>
                      {active ? '✦' : '·'}
                    </Text>
                  </View>
                  <Text style={styles.dayLabel}>{day}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Sky Condition Selector */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Tonight's Sky Condition</Text>
          <View style={styles.chipsWrap}>
            {CONDITIONS.map((item) => {
              const selected = item === condition;
              return (
                <Pressable
                  key={item}
                  onPress={() => setCondition(item)}
                  style={[styles.chip, selected && styles.chipActive]}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextActive]}>
                    {item}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Milestones */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Observer Badges</Text>
          {MILESTONES.map((m) => {
            const unlocked = streak >= m.nights;
            return (
              <View
                key={m.title}
                style={[styles.milestoneRow, unlocked && styles.milestoneUnlocked]}
              >
                <View style={styles.milestoneLeft}>
                  <Text style={styles.milestoneIcon}>{unlocked ? '★' : '☆'}</Text>
                  <View>
                    <Text style={styles.milestoneTitle}>{m.title}</Text>
                    <Text style={styles.milestonePerk}>{m.perk}</Text>
                  </View>
                </View>
                <Text style={[styles.milestoneReq, unlocked && styles.milestoneReqActive]}>
                  {unlocked ? 'EARNED' : `${m.nights}d`}
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Proud Show-Up Pop-Up Modal */}
      <Modal
        visible={Boolean(celebration)}
        transparent
        animationType="fade"
        onRequestClose={() => setCelebration(null)}
      >
        <View style={styles.backdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalBadge}>{celebration?.badge}</Text>
            <Text style={styles.modalTitle}>{celebration?.title}</Text>
            <Text style={styles.modalSubtitle}>{celebration?.subtitle}</Text>

            <View style={styles.modalStreakBox}>
              <Text style={styles.modalStreakNum}>{celebration?.streak ?? 0}</Text>
              <Text style={styles.modalStreakCaption}>DAYS IN A ROW</Text>
            </View>

            <Pressable style={styles.modalBtn} onPress={() => setCelebration(null)}>
              <Text style={styles.modalBtnText}>Keep Observing</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1326' },
  content: { padding: 16, gap: 14, paddingBottom: 32 },
  heroCard: {
    backgroundColor: '#17213E',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(242, 201, 125, 0.35)',
    gap: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  kicker: {
    color: '#8BC5FF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  name: { color: '#E6ECFF', fontSize: 20, fontWeight: '800', marginTop: 2 },
  rankPill: {
    backgroundColor: 'rgba(242, 201, 125, 0.16)',
    borderColor: '#F2C97D',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  rankPillText: { color: '#F2C97D', fontSize: 11, fontWeight: '800' },
  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: {
    flex: 1,
    backgroundColor: '#0D1326',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(139, 197, 255, 0.18)',
  },
  statValue: { color: '#F2C97D', fontSize: 20, fontWeight: '900' },
  statLabel: { color: '#A7B5D9', fontSize: 12, marginTop: 2 },
  progressBlock: { gap: 6 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  progressLabel: { color: '#A7B5D9', fontSize: 12, fontWeight: '600' },
  progressPct: { color: '#8BC5FF', fontSize: 12, fontWeight: '800' },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: '#0D1326',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#F2C97D',
  },
  ctaButton: {
    backgroundColor: '#F2C97D',
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
  },
  ctaButtonDone: { backgroundColor: '#8BC5FF' },
  ctaText: { color: '#0D1326', fontSize: 14, fontWeight: '900' },
  card: {
    backgroundColor: '#17213E',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 197, 255, 0.18)',
    gap: 12,
  },
  sectionTitle: { color: '#E6ECFF', fontSize: 15, fontWeight: '800' },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between' },
  dayCol: { alignItems: 'center', gap: 6 },
  dayDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#0D1326',
    borderWidth: 1,
    borderColor: 'rgba(167, 181, 217, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayDotActive: {
    backgroundColor: 'rgba(242, 201, 125, 0.2)',
    borderColor: '#F2C97D',
  },
  dayCheck: { color: '#A7B5D9', fontSize: 16, fontWeight: '700' },
  dayCheckActive: { color: '#F2C97D' },
  dayLabel: { color: '#A7B5D9', fontSize: 11, fontWeight: '700' },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#0D1326',
    borderWidth: 1,
    borderColor: 'rgba(167, 181, 217, 0.25)',
  },
  chipActive: {
    backgroundColor: 'rgba(139, 197, 255, 0.18)',
    borderColor: '#8BC5FF',
  },
  chipText: { color: '#A7B5D9', fontSize: 12, fontWeight: '700' },
  chipTextActive: { color: '#E6ECFF' },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#0D1326',
    borderWidth: 1,
    borderColor: 'rgba(167, 181, 217, 0.16)',
  },
  milestoneUnlocked: { borderColor: 'rgba(242, 201, 125, 0.45)' },
  milestoneLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  milestoneIcon: { color: '#F2C97D', fontSize: 18 },
  milestoneTitle: { color: '#E6ECFF', fontSize: 14, fontWeight: '800' },
  milestonePerk: { color: '#A7B5D9', fontSize: 12, marginTop: 1 },
  milestoneReq: { color: '#A7B5D9', fontSize: 11, fontWeight: '800' },
  milestoneReqActive: { color: '#F2C97D' },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(5, 8, 18, 0.78)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: '#17213E',
    borderRadius: 22,
    padding: 22,
    borderWidth: 1.5,
    borderColor: '#F2C97D',
    alignItems: 'center',
    gap: 10,
  },
  modalBadge: {
    color: '#8BC5FF',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.4,
  },
  modalTitle: {
    color: '#E6ECFF',
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
  },
  modalSubtitle: {
    color: '#A7B5D9',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  modalStreakBox: {
    marginVertical: 6,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: '#0D1326',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(242, 201, 125, 0.35)',
  },
  modalStreakNum: { color: '#F2C97D', fontSize: 32, fontWeight: '900' },
  modalStreakCaption: {
    color: '#A7B5D9',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  modalBtn: {
    marginTop: 4,
    width: '100%',
    backgroundColor: '#F2C97D',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  modalBtnText: { color: '#0D1326', fontSize: 14, fontWeight: '900' },
});
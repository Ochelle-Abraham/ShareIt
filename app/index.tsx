import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  SafeAreaView,
} from "react-native";

type PathItem = {
  title: string;
  subtitle: string;
  tag: "EASY" | "HARD" | "BRUTAL";
  locked?: boolean;
};

const PATH: PathItem[] = [
  { title: "Review Sprint", subtitle: "12 due • typing recall", tag: "HARD" },
  { title: "New Words", subtitle: "8 words • frequency-based", tag: "EASY" },
  { title: "Context Drill", subtitle: "cloze from sentences", tag: "HARD" },
  { title: "Usage Drill", subtitle: "write a sentence • feedback", tag: "BRUTAL", locked: true },
  { title: "Listening", subtitle: "shadow 10 phrases", tag: "HARD", locked: true },
  { title: "Speaking", subtitle: "read aloud • transcript check", tag: "BRUTAL", locked: true },
];

export default function HomeScreen() {
  const streak = 11;
  const xpToday = 120;
  const due = 12;
  const newWords = 8;
  const accuracy = 87;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View style={styles.avatar} />
          <View style={styles.topCenter}>
            <Text style={styles.appTitle}>VocabForge</Text>
            <Text style={styles.levelText}>Level 6 • B2 Track</Text>
          </View>
          <View style={styles.topRight}>
            <Text style={styles.topStat}>🔥 {streak}</Text>
            <Text style={styles.topStat}>⚡ {xpToday}</Text>
          </View>
        </View>

        {/* Continue Card */}
        <Pressable style={styles.continueCard} onPress={() => {}}>
          <Text style={styles.continueTitle}>Continue</Text>
          <Text style={styles.continueMain}>Review Sprint</Text>
          <Text style={styles.continueSub}>Typing recall • {due} words • ~6 min</Text>
          <View style={styles.progressRow}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: "45%" }]} />
            </View>
            <Text style={styles.progressText}>45%</Text>
          </View>
        </Pressable>

        {/* Daily Tiles */}
        <View style={styles.tileRow}>
          <Tile label="Due" value={`${due}`} hint="SRS reviews" />
          <Tile label="New" value={`${newWords}`} hint="Today’s quota" />
          <Tile label="Accuracy" value={`${accuracy}%`} hint="7-day avg" />
        </View>

        {/* Intensity */}
        <View style={styles.intensityCard}>
          <Text style={styles.sectionTitle}>Intensity</Text>
          <View style={styles.intensityRow}>
            <IntensityPill text="Chill" active={false} />
            <IntensityPill text="Focus" active={true} />
            <IntensityPill text="Brutal" active={false} />
          </View>
          <Text style={styles.intensityHint}>
            Focus mode = typed answers + timed rounds + extra reviews for mistakes.
          </Text>
        </View>

        {/* Path */}
        <Text style={[styles.sectionTitle, { marginTop: 18 }]}>Path</Text>
        <View style={styles.pathWrap}>
          {PATH.map((item, idx) => (
            <PathNode key={`${item.title}-${idx}`} item={item} index={idx} onPress={() => {}} />
          ))}
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 24 }} />
      </ScrollView>

      {/* Bottom Nav (simple placeholder) */}
      <View style={styles.bottomNav}>
        <NavItem label="Home" active />
        <NavItem label="Practice" />
        <NavItem label="Dictionary" />
        <NavItem label="Profile" />
      </View>
    </SafeAreaView>
  );
}

function Tile({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <View style={styles.tile}>
      <Text style={styles.tileLabel}>{label}</Text>
      <Text style={styles.tileValue}>{value}</Text>
      <Text style={styles.tileHint}>{hint}</Text>
    </View>
  );
}

function IntensityPill({ text, active }: { text: string; active: boolean }) {
  return (
    <View style={[styles.pill, active ? styles.pillActive : styles.pillInactive]}>
      <Text style={[styles.pillText, active ? styles.pillTextActive : styles.pillTextInactive]}>
        {text}
      </Text>
    </View>
  );
}

function PathNode({
  item,
  index,
  onPress,
}: {
  item: PathItem;
  index: number;
  onPress: () => void;
}) {
  const locked = !!item.locked;
  return (
    <View style={styles.pathRow}>
      {/* connector */}
      <View style={styles.connectorCol}>
        <View style={styles.dot} />
        {index < PATH.length - 1 && <View style={styles.connectorLine} />}
      </View>

      {/* card */}
      <Pressable
        style={[styles.pathCard, locked && styles.pathCardLocked]}
        onPress={onPress}
        disabled={locked}
      >
        <View style={styles.pathHeader}>
          <Text style={styles.pathTitle}>{locked ? "🔒 " : ""}{item.title}</Text>
          <View style={[styles.tag, tagStyle(item.tag)]}>
            <Text style={styles.tagText}>{item.tag}</Text>
          </View>
        </View>
        <Text style={styles.pathSubtitle}>{item.subtitle}</Text>
      </Pressable>
    </View>
  );
}

function tagStyle(tag: PathItem["tag"]) {
  switch (tag) {
    case "EASY":
      return { opacity: 0.85 };
    case "HARD":
      return { opacity: 0.95 };
    case "BRUTAL":
      return { opacity: 1 };
    default:
      return {};
  }
}

function NavItem({ label, active }: { label: string; active?: boolean }) {
  return (
    <View style={styles.navItem}>
      <Text style={[styles.navText, active && styles.navTextActive]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0B0F14" },
  container: { padding: 16, paddingBottom: 88 },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: "#1F2A37",
  },
  topCenter: { flex: 1 },
  appTitle: { color: "#E5E7EB", fontSize: 18, fontWeight: "800" },
  levelText: { color: "#9CA3AF", marginTop: 2, fontSize: 12 },
  topRight: { alignItems: "flex-end" },
  topStat: { color: "#E5E7EB", fontSize: 12, fontWeight: "700" },

  continueCard: {
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#1F2937",
  },
  continueTitle: { color: "#9CA3AF", fontWeight: "700", fontSize: 12 },
  continueMain: { color: "#E5E7EB", fontWeight: "900", fontSize: 20, marginTop: 4 },
  continueSub: { color: "#9CA3AF", marginTop: 6, fontSize: 13 },
  progressRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 12 },
  progressTrack: {
    flex: 1,
    height: 10,
    borderRadius: 999,
    backgroundColor: "#0B0F14",
    borderWidth: 1,
    borderColor: "#1F2937",
    overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: 999, backgroundColor: "#22C55E" },
  progressText: { color: "#9CA3AF", fontWeight: "700", fontSize: 12 },

  tileRow: { flexDirection: "row", gap: 10, marginTop: 12 },
  tile: {
    flex: 1,
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: "#1F2937",
  },
  tileLabel: { color: "#9CA3AF", fontWeight: "700", fontSize: 12 },
  tileValue: { color: "#E5E7EB", fontWeight: "900", fontSize: 18, marginTop: 6 },
  tileHint: { color: "#6B7280", fontSize: 11, marginTop: 2 },

  intensityCard: {
    marginTop: 14,
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: "#1F2937",
  },
  sectionTitle: { color: "#E5E7EB", fontWeight: "900", fontSize: 14, marginBottom: 10 },
  intensityRow: { flexDirection: "row", gap: 8 },
  pill: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1 },
  pillActive: { backgroundColor: "#1F2937", borderColor: "#374151" },
  pillInactive: { backgroundColor: "transparent", borderColor: "#1F2937" },
  pillText: { fontWeight: "800", fontSize: 12 },
  pillTextActive: { color: "#E5E7EB" },
  pillTextInactive: { color: "#9CA3AF" },
  intensityHint: { color: "#6B7280", fontSize: 12, marginTop: 10, lineHeight: 16 },

  pathWrap: { gap: 10 },
  pathRow: { flexDirection: "row", gap: 10 },
  connectorCol: { width: 22, alignItems: "center" },
  dot: { width: 14, height: 14, borderRadius: 999, backgroundColor: "#22C55E", marginTop: 16 },
  connectorLine: { width: 2, flex: 1, backgroundColor: "#1F2937", marginTop: 6 },

  pathCard: {
    flex: 1,
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#1F2937",
  },
  pathCardLocked: { opacity: 0.6 },
  pathHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  pathTitle: { color: "#E5E7EB", fontWeight: "900", fontSize: 14, flex: 1 },
  pathSubtitle: { color: "#9CA3AF", marginTop: 6, fontSize: 12 },

  tag: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, backgroundColor: "#0B0F14", borderWidth: 1, borderColor: "#1F2937" },
  tagText: { color: "#E5E7EB", fontWeight: "900", fontSize: 10 },

  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: "#0B0F14",
    borderTopWidth: 1,
    borderTopColor: "#1F2937",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  navItem: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 10 },
  navText: { color: "#9CA3AF", fontWeight: "800", fontSize: 12 },
  navTextActive: { color: "#E5E7EB" },
});

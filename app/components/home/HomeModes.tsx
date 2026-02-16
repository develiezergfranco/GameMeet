import { ScrollView, StyleSheet, Image, View, Text, Pressable } from 'react-native';

interface HomeModesProps {
  style?: any;
  selectedMode?: string | null;
  onSelectMode?: (mode: string) => void;
  selectable?: boolean;
}

export function HomeModes({
  style,
  selectedMode,
  onSelectMode,
  selectable = false,
}: HomeModesProps) {
  return (
    <View style={[styles.wrapper, style]}>
      <ScrollView horizontal contentContainerStyle={styles.modeContainer} showsHorizontalScrollIndicator={false}>
        <Pressable
          onPress={() => {
            if (selectable) {
              onSelectMode?.("ranked");
            }
          }}
          style={[
            styles.modeContent,
            selectable && selectedMode === "ranked"
              ? styles.modeSelected
              : null
          ]}        >

          {selectable && selectedMode === "ranked" && (
            <View style={styles.cornerIndicator} />
          )}
          <Image
            style={styles.modeContentImage}
            source={require("@/assets/modes/ranked.png")}
          />
          <Text style={styles.modeContentText}>Ranqueada</Text>
        </Pressable>

        <Pressable
          onPress={() => {
            if (selectable) {
              onSelectMode?.("duel");
            }
          }}
          style={[
            styles.modeContent,
            selectable && selectedMode === "duel"
              ? styles.modeSelected
              : null
          ]}        >

          {selectable && selectedMode === "duel" && (
            <View style={styles.cornerIndicator} />
          )}
          <Image
            style={styles.modeContentImage}
            source={require("@/assets/modes/duelo.png")}
          />
          <Text style={styles.modeContentText}>Duelo 1x1</Text>
        </Pressable>

        <Pressable
          onPress={() => {
            if (selectable) {
              onSelectMode?.("fun");
            }
          }}
          style={[
            styles.modeContent,
            selectable && selectedMode === "fun"
              ? styles.modeSelected
              : null
          ]}        >
          {selectable && selectedMode === "fun" && (
            <View style={styles.cornerIndicator} />
          )}
          <Image
            style={styles.modeContentImage}
            source={require("@/assets/modes/diversao.png")}
          />
          <Text style={styles.modeContentText}>Diversão</Text>
        </Pressable>

        <Pressable
          onPress={() => {
            if (selectable) {
              onSelectMode?.("aram");
            }
          }}
          style={[
            styles.modeContent,
            selectable && selectedMode === "aram"
              ? styles.modeSelected
              : null
          ]}        >

          {selectable && selectedMode === "aram" && (
            <View style={styles.cornerIndicator} />
          )}
          <Image
            style={styles.modeContentImage}
            source={require("@/assets/modes/ranked.png")}
          />
          <Text style={styles.modeContentText}>Aram</Text>
        </Pressable>

      </ScrollView>
    </View >
  );
}

const styles = StyleSheet.create({
  modeContainer: {
    gap: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 40,
  },
  modeContent: {
    gap: 16,
    alignItems: 'center',
    justifyContent: 'center',
    width: 104,
    height: 120,
    backgroundColor: '#1D2766',
    borderWidth: 1,
    borderColor: '#243189',
    borderRadius: 8,
    position: 'relative',
  },
  modeContentImage: {
    objectFit: 'contain',
    width: 48,
    height: 48
  },
  modeContentText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#DDE3F0'
  },
  wrapper: {
  },
  modeSelected: {
    borderColor: '#DDE3F0',
  },
  cornerIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 2,
    borderWidth: 1,
    backgroundColor: 'red',
  },

})
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const colorsByType: any = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  fly: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

export default function Details() {
  const { name } = useLocalSearchParams();
  const router = useRouter();
  const [pokemon, setPokemon] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then((res) => res.json())
      .then((data) => {
        setPokemon(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, [name]);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  const mainColor = colorsByType[pokemon.types[0].type.name] || "#000";

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={[styles.header, { backgroundColor: mainColor }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerName}>{pokemon.name.toUpperCase()}</Text>
        <Text style={styles.headerId}>
          #{pokemon.id.toString().padStart(3, "0")}
        </Text>
        <Image
          source={{
            uri: pokemon.sprites.other["official-artwork"].front_default,
          }}
          style={styles.mainImage}
        />
      </View>

      <View style={styles.infoCard}>
        {/* Types */}
        <View style={styles.typeRow}>
          {pokemon.types.map((t: any) => (
            <View
              key={t.type.name}
              style={[
                styles.typeBadge,
                { backgroundColor: colorsByType[t.type.name] },
              ]}
            >
              <Text style={styles.typeText}>{t.type.name}</Text>
            </View>
          ))}
        </View>

        {/* Physical Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{pokemon.weight / 10} kg</Text>
            <Text style={styles.statLabel}>Weight</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{pokemon.height / 10} m</Text>
            <Text style={styles.statLabel}>Height</Text>
          </View>
        </View>

        {/* Base Stats */}
        <Text style={styles.sectionTitle}>Base Stats</Text>
        {pokemon.stats.map((s: any) => (
          <View key={s.stat.name} style={styles.baseStatRow}>
            <Text style={styles.statName}>{s.stat.name.replace("-", " ")}</Text>
            <Text style={styles.statNumber}>{s.base_stat}</Text>
            <View style={styles.barBackground}>
              <View
                style={[
                  styles.barFill,
                  {
                    width: `${(s.base_stat / 200) * 100}%`,
                    backgroundColor: mainColor,
                  },
                ]}
              />
            </View>
          </View>
        ))}

        {/* Abilities */}
        <Text style={styles.sectionTitle}>Abilities</Text>
        <View style={styles.abilityContainer}>
          {pokemon.abilities.map((a: any) => (
            <Text key={a.ability.name} style={styles.abilityBadge}>
              {a.ability.name} {a.is_hidden && "(Hidden)"}
            </Text>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  header: {
    height: 250,
    padding: 20,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    alignItems: "center",
    position: "relative",
  },
  backButton: { position: "absolute", left: 20, top: 40 },
  headerName: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 40,
  },
  headerId: {
    color: "rgba(255,255,255,0.6)",
    fontWeight: "bold",
    fontSize: 18,
  },
  mainImage: { width: 200, height: 200, position: "absolute", bottom: -50 },
  infoCard: {
    marginTop: 60,
    padding: 20,
    backgroundColor: "white",
    borderRadius: 30,
    marginHorizontal: 10,
    marginBottom: 20,
    elevation: 5,
  },
  typeRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginBottom: 20,
  },
  typeBadge: { paddingHorizontal: 20, paddingVertical: 6, borderRadius: 20 },
  typeText: { color: "white", fontWeight: "bold", textTransform: "capitalize" },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 30,
  },
  statItem: { alignItems: "center" },
  statValue: { fontSize: 18, fontWeight: "bold" },
  statLabel: { color: "gray", fontSize: 12 },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  baseStatRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  statName: {
    width: 100,
    fontSize: 12,
    color: "gray",
    textTransform: "uppercase",
  },
  statNumber: { width: 35, fontWeight: "bold" },
  barBackground: {
    flex: 1,
    height: 8,
    backgroundColor: "#eee",
    borderRadius: 4,
  },
  barFill: { height: "100%", borderRadius: 4 },
  abilityContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },
  abilityBadge: {
    backgroundColor: "#f0f0f0",
    padding: 10,
    borderRadius: 10,
    textTransform: "capitalize",
  },
});

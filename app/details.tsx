import { Stack } from "expo-router";
import { useLocalSearchParams  } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View, StyleSheet } from "react-native";

type PokemonDetails = {
  name: string;
  sprites: { front_default: string | null; back_default: string | null };
  types: { slot: number; type: { name: string } }[];
};

export default function Details() {
  const params = useLocalSearchParams();
  const name = params.name as string | undefined;

  const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!name) return;
    setLoading(true);
    fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`)
      .then((res) => res.json())
      .then((data) => setPokemon(data))
      .catch((err) => {
        console.log(err);
        setPokemon(null);
      })
      .finally(() => setLoading(false));
  }, [name]);

  return (
    <>
      <Stack.Screen options={{ title: name || "Details" }} />
      <ScrollView
        contentContainerStyle={{
          gap: 16,
          padding: 16,
          alignItems: "center",
        }}
      >
        {!name ? (
          <Text style={styles.name}>No Pokémon specified</Text>
        ) : loading ? (
          <Text style={styles.name}>Loading...</Text>
        ) : pokemon ? (
          <View style={{ alignItems: "center" }}>
            <Text style={styles.name}>{pokemon.name}</Text>
            <Text style={styles.type}>
              {pokemon.types?.[0]?.type?.name ?? "unknown"}
            </Text>

            <View style={{ flexDirection: "row", gap: 8 }}>
              {pokemon.sprites.front_default ? (
                <Image
                  source={{ uri: pokemon.sprites.front_default }}
                  style={{ width: 180, height: 180 }}
                />
              ) : null}
              {pokemon.sprites.back_default ? (
                <Image
                  source={{ uri: pokemon.sprites.back_default }}
                  style={{ width: 180, height: 180 }}
                />
              ) : null}
            </View>
          </View>
        ) : (
          <Text style={styles.name}>No details found</Text>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  type: {
    fontSize: 22,
    fontWeight: "bold",
    color: "gray",
    textAlign: "center",
  },
});
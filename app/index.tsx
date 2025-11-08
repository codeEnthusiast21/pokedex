import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View,StyleSheet, Pressable } from "react-native";





interface Pokemon{
  name:string;
  image:string;
  imageBack:string;
  type: PokemonType[];
}

interface PokemonType{
  type:{
    name:string;
    url:string;
  }
}

const colorByTpe={
  grass:"green",
  fire:"red",
  water:"blue",
  bug:"lightgreen",
  normal:"lightgray",
  poison:"purple",
  electric:"yellow",
  ground:"brown",
  fairy:"pink",
  fighting:"orange",
  psychic:"violet",
  rock:"darkgray",
  ghost:"indigo",
  ice:"lightblue",
  dragon:"darkblue",
}

export default function Index() {

  const [pokemons,setPokemons]=useState<Pokemon[]>([]);

  useEffect(()=> {
    //fetch pokemons 
    fetchPokemons()


  },[])

  async function fetchPokemons(){
    try{
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=20"
      );
      const data = await response.json();

      const detailPokemon = await Promise.all(
        data.results.map(async(pokemon:any)=>{
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return{
            name:pokemon.name,
            image: details.sprites.front_default,
            imageBack: details.sprites.back_default,
            type:details.types,
          };
        })
      );

      setPokemons(detailPokemon);

    } catch(e){
      console.log(e);

    }
  }


  return (
    <ScrollView
    contentContainerStyle={{
      gap:16,
      padding:16,

    }}
    >
      {pokemons.map((pokemon)=>(
        <Link key = {pokemon.name}
        href={{pathname:"../details",params:{name:pokemon.name}}}
        style ={{
          //@ts-ignore
          backgroundColor: colorByTpe[pokemon.type[0].type.name ]+85,
          borderRadius:16,
          padding:16,
          alignItems:'center',
          gap:8,
        }}
        >
        <View>

          <Text style={styles.name}>{pokemon.name}</Text>
          <Text style={styles.type}>{pokemon.type[0].type.name}</Text>

          <View style ={{flexDirection:'row'}}>
          <Image
            source={{uri:pokemon.image}}
            style={{width:180,height:180}}
          />
          <Image
            source={{uri:pokemon.imageBack}}
            style={{width:180,height:180}}
          />
          </View>

        </View>
        </Link>

      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  name:{
    fontSize:28,
    fontWeight:'bold',
    textAlign:'center',
  },
  type:{
    fontSize:22,
    fontWeight:'bold',
    color:'gray',
    textAlign:'center',

  },
});
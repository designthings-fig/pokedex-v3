import React from 'react'
import { Image, Text, View } from 'react-native'

export default function PokemonDetails({
  pokemon,
  styles,
  loadingPokemonName,
  formatMeta,
  formatPokemonNumber,
  getTypeTheme,
}) {
  if (!pokemon) {
    return (
      <View style={styles.detailCard}>
        {loadingPokemonName && (
          <Text style={styles.detailLoadingPill}>Carregando dados de {loadingPokemonName}</Text>
        )}

        <Text style={styles.detailEmptyTitle}>Ficha detalhada</Text>
        <Text style={styles.detailEmptyText}>
          Toque em um card do carrossel para buscar os dados completos da PokeAPI e preencher este painel.
        </Text>
      </View>
    )
  }

  const typeTheme = getTypeTheme(pokemon.tipoPrincipal)

  return (
    <View style={styles.detailCard}>
      {loadingPokemonName && (
        <Text style={styles.detailLoadingPill}>Atualizando dados de {loadingPokemonName}</Text>
      )}

      <View style={styles.detailTopRow}>
        <View style={[styles.detailImageWrap, { backgroundColor: typeTheme.surface }]}>
          <Image resizeMode="contain" style={styles.pokemonImage} source={{ uri: pokemon.imagem }} />
        </View>

        <View style={styles.detailTitleArea}>
          <Text style={styles.detailNumber}>{formatPokemonNumber(pokemon.id)}</Text>
          <Text style={styles.detailTitle}>{pokemon.nome}</Text>
          <Text style={styles.detailSubtitle}>{pokemon.categoria}</Text>
        </View>
      </View>

      <View style={styles.detailChipRow}>
        <Text style={[styles.tag, { backgroundColor: typeTheme.surface, color: typeTheme.primary }]}>
          {pokemon.tipoPrincipal}
        </Text>
        <Text style={styles.tag}>{pokemon.regiao}</Text>
        <Text style={styles.tag}>{formatMeta(pokemon.habitat)}</Text>
      </View>

      <Text style={styles.detailSectionTitle}>Informacoes gerais</Text>
      <View style={styles.detailInfoGrid}>
        <View style={styles.detailInfoCard}>
          <Text style={styles.detailInfoLabel}>Tipos da API</Text>
          <Text style={styles.detailInfoValue}>{pokemon.tipo}</Text>
        </View>

        <View style={styles.detailInfoCard}>
          <Text style={styles.detailInfoLabel}>Habilidades</Text>
          <Text style={styles.detailInfoValue}>{pokemon.habilidade}</Text>
        </View>

        <View style={styles.detailInfoCard}>
          <Text style={styles.detailInfoLabel}>Altura</Text>
          <Text style={styles.detailInfoValue}>{pokemon.altura}</Text>
        </View>

        <View style={styles.detailInfoCard}>
          <Text style={styles.detailInfoLabel}>Peso</Text>
          <Text style={styles.detailInfoValue}>{pokemon.peso}</Text>
        </View>

        <View style={styles.detailInfoCard}>
          <Text style={styles.detailInfoLabel}>Experiencia base</Text>
          <Text style={styles.detailInfoValue}>{pokemon.experiencia}</Text>
        </View>

        <View style={styles.detailInfoCard}>
          <Text style={styles.detailInfoLabel}>Habitat</Text>
          <Text style={styles.detailInfoValue}>{formatMeta(pokemon.habitat)}</Text>
        </View>
      </View>

      <Text style={styles.detailSectionTitle}>Status base</Text>
      <View style={styles.detailStatsRow}>
        <View style={styles.detailStatCard}>
          <Text style={styles.detailStatNumber}>{pokemon.vida}</Text>
          <Text style={styles.detailStatLabel}>Vida</Text>
        </View>

        <View style={styles.detailStatCard}>
          <Text style={styles.detailStatNumber}>{pokemon.ataque}</Text>
          <Text style={styles.detailStatLabel}>Ataque</Text>
        </View>

        <View style={styles.detailStatCard}>
          <Text style={styles.detailStatNumber}>{pokemon.defesa}</Text>
          <Text style={styles.detailStatLabel}>Defesa</Text>
        </View>
      </View>
    </View>
  )
}
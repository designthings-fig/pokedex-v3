import React from 'react'
import { Image, Pressable, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

export default function PokemonCard({
  item,
  onPress,
  styles,
  cardWidth,
  accentColor,
  accentSurface,
  imageUri,
  isActive,
  formatMeta,
  formatPokemonNumber,
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        { width: cardWidth },
        styles.carouselCard,
        isActive && styles.carouselCardActive,
        pressed && styles.cardPressed,
      ]}
      onPress={onPress}
    >
      <View style={[styles.cardAccent, { backgroundColor: accentColor }]} />

      <View style={styles.cardTopRow}>
        <Text style={styles.cardEyebrow}>Pokemon em destaque</Text>
        <View style={styles.cardIconWrap}>
          <Ionicons name="heart-outline" size={18} color="#101010" />
        </View>
      </View>

      <View style={[styles.cardImageShell, { backgroundColor: accentSurface }]}>
        <Image resizeMode="contain" source={{ uri: imageUri }} style={styles.cardImage} />
      </View>

      <View style={styles.cardTextContent}>
        <Text style={styles.cardNumber}>{formatPokemonNumber(item.id)}</Text>
        <Text style={styles.cardTitle}>{item.nome}</Text>
        <Text style={styles.cardSubtitle}>{item.categoria}</Text>
      </View>

      <View style={styles.tagRow}>
        <Text style={[styles.tag, { backgroundColor: accentSurface, color: accentColor }]}>
          {item.tipoPrincipal}
        </Text>
        <Text style={styles.tag}>{item.regiao}</Text>
        <Text style={styles.tag}>{formatMeta(item.habitat)}</Text>
      </View>

      <View style={styles.cardActionRow}>
        <Text style={styles.cardActionText}>Ver detalhes</Text>
        <View style={styles.cardActionIcon}>
          <Ionicons name="arrow-forward" size={18} color="#101010" />
        </View>
      </View>
    </Pressable>
  )
}
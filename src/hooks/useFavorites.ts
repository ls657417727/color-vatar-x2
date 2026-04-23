import { ref, watch } from 'vue'

import type { AvatarOption } from '@/types'

const STORAGE_KEY = 'vue-color-avatar-favorites'

interface FavoriteItem {
  id: string
  avatarOption: AvatarOption
  timestamp: number
}

const favorites = ref<FavoriteItem[]>([])

function loadFavorites() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      favorites.value = JSON.parse(stored)
    }
  } catch (e) {
    console.error('Failed to load favorites:', e)
    favorites.value = []
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.value))
  } catch (e) {
    console.error('Failed to save favorites:', e)
  }
}

function generateId(avatarOption: AvatarOption): string {
  return JSON.stringify(avatarOption)
    .split('')
    .reduce((acc, char) => {
      acc = (acc << 5) - acc + char.charCodeAt(0)
      return acc & acc
    }, 0)
    .toString(36)
}

export function useFavorites() {
  if (favorites.value.length === 0) {
    loadFavorites()
  }

  watch(
    favorites,
    () => {
      saveFavorites()
    },
    { deep: true }
  )

  function isFavorite(avatarOption: AvatarOption): boolean {
    const id = generateId(avatarOption)
    return favorites.value.some((item) => item.id === id)
  }

  function addFavorite(avatarOption: AvatarOption): boolean {
    const id = generateId(avatarOption)
    if (favorites.value.some((item) => item.id === id)) {
      return false
    }
    favorites.value.unshift({
      id,
      avatarOption: JSON.parse(JSON.stringify(avatarOption)),
      timestamp: Date.now(),
    })
    return true
  }

  function removeFavorite(avatarOption: AvatarOption): boolean {
    const id = generateId(avatarOption)
    const index = favorites.value.findIndex((item) => item.id === id)
    if (index !== -1) {
      favorites.value.splice(index, 1)
      return true
    }
    return false
  }

  function toggleFavorite(avatarOption: AvatarOption): boolean {
    if (isFavorite(avatarOption)) {
      removeFavorite(avatarOption)
      return false
    } else {
      addFavorite(avatarOption)
      return true
    }
  }

  function clearFavorites() {
    favorites.value = []
  }

  function getFavorites() {
    return favorites
  }

  return {
    favorites,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,
    getFavorites,
  }
}

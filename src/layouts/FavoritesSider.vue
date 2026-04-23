<template>
  <aside class="favorites-sider" :class="{ collapsed: isCollapsed }">
    <div class="favorites-header">
      <h3 class="favorites-title">{{ t('text.favoritesTitle') }}</h3>
      <button
        v-if="favorites.length > 0"
        type="button"
        class="clear-btn"
        @click="handleClearFavorites"
      >
        {{ t('action.clearFavorites') }}
      </button>
    </div>

    <div class="favorites-content">
      <template v-if="favorites.length > 0">
        <div
          v-for="(item, index) in favorites"
          :key="item.id"
          class="favorite-item"
        >
          <div class="avatar-container" @click="applyAvatar(item.avatarOption)">
            <VueColorAvatar :option="item.avatarOption" :size="80" />
          </div>
          <button
            type="button"
            class="remove-btn"
            @click="handleRemoveFavorite(item.avatarOption)"
          >
            {{ t('action.removeFavorite') }}
          </button>
        </div>
      </template>
      <template v-else>
        <div class="empty-state">
          {{ t('text.noFavorites') }}
        </div>
      </template>
    </div>

    <div
      class="trigger"
      @click="isCollapsed ? openFavorites() : closeFavorites()"
    >
      <img :src="IconLeft" class="icon-left" alt="arrow" />
    </div>
  </aside>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

import VueColorAvatar from '@/components/VueColorAvatar.vue'
import { useAvatarOption, useFavorites } from '@/hooks'
import type { AvatarOption } from '@/types'
import { recordEvent } from '@/utils/ga'

import IconLeft from '@/assets/icons/icon-back.svg'

const { t } = useI18n()

const { favorites, removeFavorite, clearFavorites } = useFavorites()
const [, setAvatarOption] = useAvatarOption()

const isCollapsed = ref(true)

function openFavorites() {
  isCollapsed.value = false
  recordEvent('open_favorites', {
    event_category: 'action',
  })
}

function closeFavorites() {
  isCollapsed.value = true
}

function handleRemoveFavorite(avatarOption: AvatarOption) {
  removeFavorite(avatarOption)
  recordEvent('remove_favorite', {
    event_category: 'click',
  })
}

function handleClearFavorites() {
  clearFavorites()
  recordEvent('clear_favorites', {
    event_category: 'action',
  })
}

function applyAvatar(avatarOption: AvatarOption) {
  setAvatarOption(JSON.parse(JSON.stringify(avatarOption)))
  recordEvent('apply_favorite', {
    event_category: 'click',
  })
}

defineExpose({
  isCollapsed,
  openFavorites,
  closeFavorites,
})
</script>

<style lang="scss" scoped>
@use 'src/styles/var';

.favorites-sider {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 200;
  width: var.$layout-sider-width;
  height: 100%;
  background-color: var.$color-configurator;
  display: flex;
  flex-direction: column;

  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.2s;
    will-change: transform;
  }

  .icon-left {
    transition: transform 0.2s;
  }

  &.collapsed {
    transform: translateX(-100%);

    .icon-left {
      transform: rotateY(-180deg);
    }
  }

  .trigger {
    position: absolute;
    top: 50%;
    right: 1px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.2rem;
    height: 4rem;
    background-color: var.$color-configurator;
    border-radius: 0 0.4rem 0.4rem 0;
    transform: translate(100%, -50%);
    cursor: pointer;
    transition: width 0.2s, background-color 0.2s;

    &:hover {
      width: 1.5rem;
      background-color: lighten(var.$color-configurator, 5);
    }
  }
}

.favorites-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-bottom: 1px solid lighten(var.$color-dark, 10);

  .favorites-title {
    font-size: 1.1rem;
    font-weight: bold;
    color: var.$color-text;
    margin: 0;
  }

  .clear-btn {
    padding: 0.3rem 0.8rem;
    font-size: 0.8rem;
    color: var.$color-text;
    background-color: var.$color-gray;
    border: none;
    border-radius: 0.4rem;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
      background-color: lighten(var.$color-gray, 5);
    }
  }
}

.favorites-content {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;

  .empty-state {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: var.$color-text;
    opacity: 0.6;
    text-align: center;
    padding: 2rem;
  }

  .favorite-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.8rem;
    margin-bottom: 0.8rem;
    background-color: var.$color-gray;
    border-radius: 0.6rem;
    transition: background-color 0.2s;

    &:hover {
      background-color: lighten(var.$color-gray, 5);
    }

    .avatar-container {
      cursor: pointer;
      transition: transform 0.2s;

      &:hover {
        transform: scale(1.05);
      }
    }

    .remove-btn {
      padding: 0.4rem 0.8rem;
      font-size: 0.85rem;
      color: var.$color-text;
      background-color: transparent;
      border: 1px solid lighten(var.$color-dark, 10);
      border-radius: 0.4rem;
      cursor: pointer;
      transition: background-color 0.2s, color 0.2s;

      &:hover {
        background-color: hsl(0, 60%, 50%);
        color: #fff;
        border-color: hsl(0, 60%, 50%);
      }
    }
  }
}
</style>

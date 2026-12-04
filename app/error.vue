<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>

<template>
  <NuxtLayout>
    <div class="page">
      <ContentContainer :highlighted="true">
        <ContentWrapper :desktop-wrapper="true">
          <h2 class="content-subtitle">
            {{ error.status }}
          </h2>
          <h2 class="content-subtitle">
            {{ $t('pages.error.message') }}
          </h2>
          <NuxtLink
            :to="$localePath('contact')"
            class="action-button"
          >
            {{ $t('pages.error.back') }}
          </NuxtLink>
        </ContentWrapper>
      </ContentContainer>
    </div>
  </NuxtLayout>
</template>

<style scoped></style>

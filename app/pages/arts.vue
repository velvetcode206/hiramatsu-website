<script setup lang="ts">
const { t, locale } = useI18n()
const dataStore = useDataStore()
const { IMAGES } = storeToRefs(dataStore)

useSeoMeta({ title: t('pages.arts.title') })

const kenjutsuImages = IMAGES.value.filter(image => image.location === IMAGE_LOCATIONS.ARTS_KENJUTSU)

const bojutsuImages = IMAGES.value.filter(image => image.location === IMAGE_LOCATIONS.ARTS_BOJUTSU)

const doryuImages = IMAGES.value.filter(image => image.location === IMAGE_LOCATIONS.ARTS_DORYU)

const kenjutsuCoverImage = IMAGES.value.find(image => image.location === IMAGE_LOCATIONS.ARTS_KENJUTSU_COVER)

const bojutsuCoverImage = IMAGES.value.find(image => image.location === IMAGE_LOCATIONS.ARTS_BOJUTSU_COVER)

const doryuCoverImage = IMAGES.value.find(image => image.location === IMAGE_LOCATIONS.ARTS_DORYU_COVER)
</script>

<template>
  <div class="page">
    <ContentContainer :highlighted="true">
      <ContentWrapper :desktop-wrapper="true">
        <h1 class="content-title">
          {{ $t('pages.arts.expanded-title') }}
        </h1>
        <p class="content-body">
          {{ $t('pages.arts.description') }}
        </p>
      </ContentWrapper>
    </ContentContainer>
    <ContentContainer>
      <ContentWrapper :desktop-wrapper="true">
        <h1 class="content-title">
          {{ $t('arts.kenjutsu.name') }}
        </h1>
        <h2 class="content-subtitle">
          {{ $t('pages.arts.kenjutsu.title') }}
        </h2>
      </ContentWrapper>
      <NuxtImg
        v-if="kenjutsuCoverImage"
        :src="kenjutsuCoverImage.src"
        :alt="kenjutsuCoverImage.alt?.[locale]"
        :title="kenjutsuCoverImage.alt?.[locale]"
        sizes="sm:100vw lg:1280px"
        class="w-full min-h-[512px] object-cover object-center"
      />
      <ContentWrapper :desktop-wrapper="true">
        <p class="content-body">
          {{ $t('pages.arts.kenjutsu.description') }}
        </p>
      </ContentWrapper>
      <div class="grid grid-cols-1 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]" :style="{ '--cols': kenjutsuImages.length }">
        <NuxtImg
          v-for="item in kenjutsuImages"
          :key="item.id"
          :src="item.src"
          :alt="item.alt?.[locale]"
          :title="item.alt?.[locale]"
          sizes="sm:100vw lg:1280px"
          class="w-full h-full object-cover"
        />
      </div>
      <ContentWrapper :desktop-wrapper="true">
        <h2 class="content-subtitle">
          {{ $t('pages.arts.benefits-subtitle') }}
        </h2>
        <p class="content-body">
          {{ $t('pages.arts.kenjutsu.benefits') }}
        </p>
      </ContentWrapper>
    </ContentContainer>
    <ContentContainer :highlighted="true">
      <ContentWrapper :desktop-wrapper="true">
        <h1 class="content-title">
          {{ $t('arts.bojutsu.name') }}
        </h1>
        <h2 class="content-subtitle">
          {{ $t('pages.arts.bojutsu.title') }}
        </h2>
      </ContentWrapper>
      <NuxtImg
        v-if="bojutsuCoverImage"
        :src="bojutsuCoverImage.src"
        :alt="bojutsuCoverImage.alt?.[locale]"
        :title="bojutsuCoverImage.alt?.[locale]"
        sizes="sm:100vw lg:1280px"
        class="w-full min-h-[512px] object-cover object-center"
      />
      <ContentWrapper :desktop-wrapper="true">
        <p class="content-body">
          {{ $t('pages.arts.bojutsu.description') }}
        </p>
      </ContentWrapper>
      <div class="grid grid-cols-1 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]" :style="{ '--cols': bojutsuImages.length }">
        <NuxtImg
          v-for="item in bojutsuImages"
          :key="item.id"
          :src="item.src"
          :alt="item.alt?.[locale]"
          :title="item.alt?.[locale]"
          sizes="sm:100vw lg:1280px"
          class="w-full h-full object-cover"
        />
      </div>
      <ContentWrapper :desktop-wrapper="true">
        <h2 class="content-subtitle">
          {{ $t('pages.arts.benefits-subtitle') }}
        </h2>
        <p class="content-body">
          {{ $t('pages.arts.bojutsu.benefits') }}
        </p>
      </ContentWrapper>
    </ContentContainer>
    <ContentContainer class="container-content">
      <ContentWrapper :desktop-wrapper="true">
        <h1 class="content-title">
          {{ $t('arts.doryu.name') }}
        </h1>
        <h2 class="content-subtitle">
          {{ $t('pages.arts.doryu.title') }}
        </h2>
      </ContentWrapper>
      <NuxtImg
        v-if="doryuCoverImage"
        :src="doryuCoverImage.src"
        :alt="doryuCoverImage.alt?.[locale]"
        :title="doryuCoverImage.alt?.[locale]"
        sizes="sm:100vw lg:1280px"
        class="w-full min-h-[512px] object-cover object-center"
      />
      <ContentWrapper :desktop-wrapper="true">
        <p class="content-body">
          {{ $t('pages.arts.doryu.description') }}
        </p>
        <h2 class="content-subtitle">
          {{ $t('pages.arts.doryu.yin-meditation.title') }}
        </h2>
        <p class="content-body">
          {{ $t('pages.arts.doryu.yin-meditation.description') }}
        </p>
        <h2 class="content-subtitle">
          {{ $t('pages.arts.doryu.yang-meditation.title') }}
        </h2>
        <p class="content-body">
          {{ $t('pages.arts.doryu.yang-meditation.description') }}
        </p>
      </ContentWrapper>
      <div class="grid grid-cols-1 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]" :style="{ '--cols': doryuImages.length }">
        <NuxtImg
          v-for="item in doryuImages"
          :key="item.id"
          :src="item.src"
          :alt="item.alt?.[locale]"
          :title="item.alt?.[locale]"
          sizes="sm:100vw lg:1280px"
          class="w-full h-full object-cover"
        />
      </div>
      <ContentWrapper :desktop-wrapper="true">
        <h2 class="content-subtitle">
          {{ $t('pages.arts.benefits-subtitle') }}
        </h2>
        <p class="content-body">
          {{ $t('pages.arts.doryu.benefits') }}
        </p>
      </ContentWrapper>
    </ContentContainer>
  </div>
</template>

<style scoped></style>

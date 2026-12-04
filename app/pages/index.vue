<script setup lang="ts">
const { t, locale } = useI18n()
const dataStore = useDataStore()
const { IMAGES } = storeToRefs(dataStore)

useSeoMeta({ title: t('pages.home.title') })

const heroImage = IMAGES.value.find(image => image.location === IMAGE_LOCATIONS.HOME_HERO)

const paintingImage = IMAGES.value.find(image => image.location === IMAGE_LOCATIONS.HOME_PAINTING)

const schoolImages = IMAGES.value.filter(image => image.location === IMAGE_LOCATIONS.HOME_SCHOOL)
</script>

<template>
  <div class="page">
    <ContentContainer :highlighted="true">
      <ContentWrapper :desktop-wrapper="true">
        <h1 class="content-title">
          {{ $t('pages.home.hero-title') }}
        </h1>
        <p class="content-body">
          {{ $t('pages.home.hero-body') }}
        </p>
      </ContentWrapper>
      <NuxtImg
        v-if="heroImage"
        :src="heroImage.src"
        :alt="heroImage.alt?.[locale]"
        :title="heroImage.alt?.[locale]"
        width="1920"
        height="800"
        sizes="sm:100vw lg:1280px"
        class="w-full min-h-[512px] object-cover object-center"
        preload
      />
      <ContentWrapper :desktop-wrapper="true">
        <h1 class="content-title">
          {{ $t('pages.home.school-title') }}
        </h1>
        <p class="content-body">
          {{ $t('pages.home.school-body') }}
        </p>
      </ContentWrapper>
    </ContentContainer>
    <ContentContainer class="z-0 relative shadow-inner">
      <span class="wrapper-desktop text-3xl z-10 px-6 py-12 text-center font-bold lg:p-24 lg:text-5xl lg:leading-tight">
        {{ $t('pages.home.quote') }}
      </span>
      <NuxtImg
        v-if="paintingImage"
        :src="paintingImage.src"
        :alt="paintingImage.alt?.[locale]"
        :title="paintingImage.alt?.[locale]"
        width="1080"
        height="675"
        sizes="sm:100vw lg:1280px"
        class="absolute top-0 w-full h-full object-cover opacity-40"
      />
    </ContentContainer>
    <ContentContainer>
      <ContentWrapper :desktop-wrapper="true">
        <h1 class="content-title">
          {{ $t('pages.home.principles-title') }}
        </h1>
        <p class="content-body">
          {{ $t('pages.home.principles-body') }}
        </p>
      </ContentWrapper>
      <div class="grid lg:grid-cols-3">
        <NuxtImg
          v-for="image in schoolImages"
          :key="image.src"
          :src="image.src"
          :alt="image.alt?.[locale]"
          :title="image.alt?.[locale]"
          width="512"
          height="512"
          sizes="sm:100vw lg:1280px"
          class="w-full h-[512px] object-cover"
        />
      </div>
      <ContentWrapper :desktop-wrapper="true">
        <h1 class="content-title">
          {{ $t('pages.home.emotional-title') }}
        </h1>
        <p class="content-body">
          {{ $t('pages.home.emotional-body') }}
        </p>
      </ContentWrapper>
    </ContentContainer>
    <ContentContainer :highlighted="true">
      <ContentWrapper :desktop-wrapper="true">
        <h1 class="content-title">
          {{ $t('pages.home.cta-title') }}
        </h1>
        <p class="content-body">
          {{ $t('pages.home.cta-body') }}
        </p>
        <NuxtLink
          :to="$localePath('contact')"
          class="action-button"
        >
          {{ $t('pages.home.cta-button') }}
        </NuxtLink>
      </ContentWrapper>
    </ContentContainer>
  </div>
</template>

<style scoped></style>

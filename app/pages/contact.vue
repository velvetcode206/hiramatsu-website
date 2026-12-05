<script setup lang="ts">
const { t, locale } = useI18n()
const dataStore = useDataStore()
const {
  SENSEIS,
  DOJOS,
} = storeToRefs(dataStore)

useSeoMeta({ title: t('pages.contact.title') })

const shihan = Object.values(SENSEIS.value).find(
  sensei => sensei.isShihan,
)
</script>

<template>
  <div class="page">
    <div class="container-content bg-white">
      <div class="wrapper-content wrapper-desktop">
        <h1>{{ $t('pages.contact.title') }}</h1>
        <p>
          {{ $t('pages.contact.description') }}
        </p>
        <div v-if="shihan" class="flex flex-col gap-1 lg:gap-2">
          <span class="sensei-name">
            {{ $t('general.sensei', { name: shihan.name }) }}
          </span>
          <span v-for="phone in shihan.contacts?.phones" :key="phone" class="contact">
            {{ phone }}
          </span>
          <span v-for="email in shihan.contacts?.emails" :key="email" class="contact">
            {{ email }}
          </span>
          <!-- <span v-if="shihan.contacts?.socials?.facebook" class="contact">
            <NuxtLink :to="`https://www.instagram.com/${shihan.contacts?.socials?.facebook}`" target="_blank" class="text-accent font-semibold">
              {{ shihan.contacts?.socials?.facebook }}
            </NuxtLink>
          </span> -->
          <span v-if="shihan.contacts?.socials?.instagram" class="contact">
            <Icon name="custom:socials-instagram" class="text-2xl" />
            <NuxtLink :to="`https://www.instagram.com/${shihan.contacts?.socials?.instagram}`" target="_blank" class="text-accent font-semibold">
              {{ shihan.contacts?.socials?.instagram }}
            </NuxtLink>
          </span>
          <!-- <span v-if="shihan.contacts?.socials?.tiktok" class="contact">
            <Icon name="custom:socials-tiktok" class="text-2xl" />
            <NuxtLink :to="`https://www.instagram.com/${shihan.contacts?.socials?.tiktok}`" target="_blank" class="text-accent font-semibold">
              {{ shihan.contacts?.socials?.tiktok }}
            </NuxtLink>
          </span> -->
        </div>
      </div>
    </div>
    <div v-for="dojo in DOJOS" :key="dojo.id" class="container-content odd:bg-white">
      <div class="wrapper-content wrapper-desktop">
        <div class="grid gap-4 lg:grid-cols-2 lg:gap-8">
          <div class="flex flex-col gap-2 lg:gap-4">
            <div class="flex flex-col gap-1 lg:gap-2">
              <span class="dojo-title">
                {{ $t(`general.dojo`, {
                  type: dojo.main ? $t('dojo-type.main') : $t('dojo-type.branch'),
                  name: dojo.name,
                }) }}
              </span>
              <span class="dojo-address">{{ dojo.address }}</span>
              <span class="dojo-address italic">{{ dojo.details?.[locale] }}</span>
            </div>
            <div v-for="sensei in dojo._senseis" :key="sensei.id" class="flex flex-col gap-1 lg:gap-2">
              <span class="sensei-name">
                {{ $t('general.sensei', { name: sensei.name }) }}
              </span>
              <span v-for="phone in sensei.contacts?.phones" :key="phone" class="contact">
                {{ phone }}
              </span>
              <span v-for="email in sensei.contacts?.emails" :key="email" class="contact">
                {{ email }}
              </span>
              <!-- <span v-if="sensei.contacts?.socials?.facebook" class="contact">
                <Icon name="custom:socials-facebook" class="text-2xl" />
                <NuxtLink :to="`https://www.instagram.com/${sensei.contacts?.socials?.facebook}`" target="_blank" class="text-accent font-semibold">
                  {{ sensei.contacts?.socials?.facebook }}
                </NuxtLink>
              </span> -->
              <span v-if="sensei.contacts?.socials?.instagram" class="contact">
                <Icon name="custom:socials-instagram" class="text-2xl" />
                <NuxtLink :to="`https://www.instagram.com/${sensei.contacts?.socials?.instagram}`" target="_blank" class="text-accent font-semibold">
                  {{ sensei.contacts?.socials?.instagram }}
                </NuxtLink>
              </span>
              <!-- <span v-if="sensei.contacts?.socials?.tiktok" class="contact">
                <Icon name="custom:socials-tiktok" class="text-2xl" />
                <NuxtLink :to="`https://www.instagram.com/${sensei.contacts?.socials?.tiktok}`" target="_blank" class="text-accent font-semibold">
                  {{ sensei.contacts?.socials?.tiktok }}
                </NuxtLink>
              </span> -->
            </div>
          </div>
          <iframe
            :src="dojo.mapSrcStreet"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            class="w-full h-64 lg:h-[400px] border rounded-sm shadow-sm"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dojo-title {
  @apply text-2xl font-medium lg:text-4xl;
}

.dojo-address {
  @apply text-lg lg:text-xl;
}

.sensei-name {
  @apply text-xl font-medium lg:text-2xl;
}

.contact {
  @apply flex items-center gap-1 lg:gap-2 text-lg lg:text-xl;
}
</style>

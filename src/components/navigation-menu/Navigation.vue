<script setup lang="ts">
import { defineComponent, onBeforeUnmount, onMounted } from 'vue'

import NavigationMenu from './NavigationMenu.vue'
import NavigationMenuLink from './NavigationMenuLink.vue'

import { navMenuLinks } from './NavigationMenuLink'
import { TransitionRoot } from '@headlessui/vue'

defineComponent({
  name: 'Navigation'
})

function updateSiteHeader() {
  const siteHeader = document.querySelector<HTMLElement>('[data-site-header]')

  siteHeader?.classList.toggle('is-scrolled', window.scrollY > 8)
  siteHeader?.classList.toggle(
    'is-menu-open',
    Boolean(document.querySelector<HTMLDetailsElement>('.site-mobile-menu')?.open)
  )
}

onMounted(() => {
  updateSiteHeader()
  window.addEventListener('scroll', updateSiteHeader, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateSiteHeader)
})
</script>

<template>
  <TransitionRoot
    appear
    :show="true"
    enter="transition-opacity duration-500"
    enter-from="opacity-0"
    enter-to="opacity-100"
    class="relative z-50 space-y-3"
  >
    <header class="flex justify-center m-4">
      <nav
        class="site-nav max-w-xl my-2 px-3 py-2 bg-[#192831] dark:bg-[#192831] flex flex-1 items-center justify-center gap-2 fixed top-4 left-1/2 -translate-x-1/2 z-50 rounded-full shadow-lg"
        aria-label="Global"
      >
        <div class="site-nav-links flex items-center justify-center gap-2">
          <template v-for="navMenuLink in navMenuLinks()" :key="navMenuLink.url">
            <NavigationMenu>
              <NavigationMenuLink :data="navMenuLink" />
            </NavigationMenu>
          </template>
        </div>
        <details class="site-mobile-menu" @toggle="updateSiteHeader">
          <summary class="site-mobile-toggle" aria-label="Navigation menu">
            <span class="sr-only">Toggle navigation menu</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              aria-hidden="true"
              class="site-menu-icon"
            >
              <path class="site-menu-bars" d="M4 6h16M4 12h16M4 18h16" />
              <path class="site-menu-close" d="m6 6 12 12M18 6 6 18" />
            </svg>
          </summary>
          <div class="site-mobile-panel">
            <template v-for="navMenuLink in navMenuLinks()" :key="navMenuLink.url">
              <NavigationMenu>
                <NavigationMenuLink :data="navMenuLink" />
              </NavigationMenu>
            </template>
          </div>
        </details>
      </nav>
    </header>
  </TransitionRoot>
</template>

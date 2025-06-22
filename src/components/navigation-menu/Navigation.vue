<script setup lang="ts">
import { defineComponent } from 'vue'

import NavigationMenu from './NavigationMenu.vue'
import NavigationMenuLink from './NavigationMenuLink.vue'

import { navMenuLinks } from './NavigationMenuLink'
import { TransitionRoot } from '@headlessui/vue'

defineComponent({
  name: 'Navigation'
})
</script>

<template>
  <TransitionRoot
    appear
    :show="true"
    enter="transition-opacity duration-500"
    enter-from="opacity-0"
    enter-to="opacity-100"
    class="space-y-3"
  >
    <header class="flex justify-center m-4">
      <nav
        class="max-w-xl my-2 py-2 bg-[#192831] dark:bg-[#192831] flex flex-1 items-center justify-center absolute z-10 rounded-full shadow-lg"
        aria-label="Global"
      >
        <template v-for="navMenuLink in navMenuLinks()">
          <NavigationMenu>
            <NavigationMenuLink :data="navMenuLink" />
          </NavigationMenu>
        </template>
      </nav>
    </header>
  </TransitionRoot>
</template>

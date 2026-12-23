<script setup lang="ts">
import { defineComponent, onMounted, ref } from 'vue'

import { MoonIcon, SunIcon } from '@/components/icon'
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'

defineComponent({
  name: 'ToggleTheme'
})

let isThemeLight = ref<boolean>(false)

onMounted(() => {
  const html = document.querySelector('html')

  const isLightOrAuto =
    localStorage.getItem('theme') === 'light' ||
    (localStorage.getItem('theme') === 'auto' &&
      !window.matchMedia('(prefers-color-scheme: dark)').matches)

  const isDarkOrAuto =
    localStorage.getItem('theme') === 'dark' ||
    (localStorage.getItem('theme') === 'auto' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)

  setHtmlClass(html, isLightOrAuto, isDarkOrAuto)
})

function setHtmlClass(
  html: HTMLHtmlElement | null,
  isLightOrAuto: boolean,
  isDarkOrAuto: boolean
) {
  if (html && isLightOrAuto && html.classList.contains('dark')) {
    html.classList.remove('dark')
    html.classList.add('light')
    isThemeLight.value = true
  }

  if (html && isDarkOrAuto && html.classList.contains('light')) {
    html.classList.remove('light')
    html.classList.add('dark')
    isThemeLight.value = false
  }
}

function setTheme(theme: string) {
  localStorage.setItem('theme', theme)
  const html = document.querySelector('html')
  const isLightOrAuto = theme === 'light' || theme === 'auto'
  const isDarkOrAuto = theme === 'dark' || theme === 'auto'

  setHtmlClass(html, isLightOrAuto, isDarkOrAuto)
}
</script>

<template>
  <div class="site-theme-toggle fixed top-6 right-9 z-50 mt-1">
    <Menu as="div" class="relative inline-block text-left">
      <div>
        <MenuButton
          class="inline-flex w-full justify-center hover:bg-neutral-300 dark:hover:bg-[#192831] rounded-full p-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
        >
          <MoonIcon v-if="isThemeLight" class="text-gray-800" />
          <SunIcon v-else class="text-white" />
        </MenuButton>
      </div>

      <transition
        enter-active-class="transition duration-100 ease-out"
        enter-from-class="transform scale-95 opacity-0"
        enter-to-class="transform scale-100 opacity-100"
        leave-active-class="transition duration-75 ease-in"
        leave-from-class="transform scale-100 opacity-100"
        leave-to-class="transform scale-95 opacity-0"
      >
        <MenuItems
          class="absolute right-0 mt-2 w-40 origin-top-right divide-y divide-gray-100 rounded-md bg-[#192831] shadow-lg ring-1 ring-black/5 focus:outline-none"
        >
          <div class="px-1 py-1">
            <MenuItem v-slot="{ active }">
              <button
                @click="setTheme('dark')"
                :class="[
                  active
                    ? 'dark:text-neutral-300 text-white'
                    : 'text-neutral-400',
                  'w-full flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm'
                ]"
              >
                Default (Dark)
              </button>
            </MenuItem>
            <MenuItem v-slot="{ active }">
              <button
                @click="setTheme('light')"
                :class="[
                  active
                    ? 'dark:text-neutral-300 text-white'
                    : 'text-neutral-400',
                  'w-full flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm'
                ]"
              >
                Light
              </button>
            </MenuItem>
            <MenuItem v-slot="{ active }">
              <button
                @click="setTheme('auto')"
                :class="[
                  active
                    ? 'dark:text-neutral-300 text-white'
                    : 'text-neutral-400',
                  'w-full flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm'
                ]"
              >
                Auto (System)
              </button>
            </MenuItem>
          </div>
        </MenuItems>
      </transition>
    </Menu>
  </div>
</template>

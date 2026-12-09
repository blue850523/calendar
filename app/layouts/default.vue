<template>
  <div class="flex flex-col max-w-7xl h-dvh mx-auto overflow-x-hidden">
    <div class="flex-1 flex justify-center min-h-0 max-h-full">
      <AppSidebar class="hidden md:flex" />

      <!-- 只滾動中間部分 -->
      <main class="flex-1 flex flex-col">
        <slot />
      </main>

      <AppNavbar class="md:hidden" />
    </div>
  </div>
</template>
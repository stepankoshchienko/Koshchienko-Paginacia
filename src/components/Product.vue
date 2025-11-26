<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

// Эмуляция сервера
const allProducts = ref([])

function generateAllProducts() {
  const items = []
  for (let i = 1; i <= 150; i++) {
    items.push({
      id: i,
      title: `Товар ${i}`,
      price: 50 + i * 10,
    })
  }
  allProducts.value = items
}

// Параметры из URL
const page = ref(Number(route.query.page) || 1)
const search = ref(route.query.search || '')
const limit = 10

// Следим за изменениями фильтра и страницы
watch(search, () => {
  page.value = 1
  updateUrl()
})

watch(page, updateUrl)

function updateUrl() {
  router.push({
    query: {
      page: page.value,
      search: search.value || undefined,
    },
  })
}

// Логика отображения
const filteredProducts = computed(() =>
  allProducts.value.filter((p) =>
    p.title.toLowerCase().includes(search.value.toLowerCase())
  )
)

const totalPages = computed(() =>
  Math.ceil(filteredProducts.value.length / limit)
)

const paginatedProducts = computed(() => {
  const start = (page.value - 1) * limit
  return filteredProducts.value.slice(start, start + limit)
})

function goToPage(n) {
  if (n >= 1 && n <= totalPages.value) {
    page.value = n
  }
}

onMounted(generateAllProducts)
</script>

<template>
  <div>
    <h1>Товары</h1>

    <!-- Поле поиска -->
    <input v-model="search" type="text" placeholder="Поиск" />

    <!-- Список товаров -->
    <ul>
      <li v-for="p in paginatedProducts" :key="p.id">
        {{ p.id }} — {{ p.title }} — {{ p.price }} ₽
      </li>
    </ul>

    <!-- Пагинация -->
    <div>
      <button @click="goToPage(page - 1)" :disabled="page <= 1">
        Назад
      </button>

      <button
        v-for="n in totalPages"
        :key="n"
        @click="goToPage(n)"
        :disabled="n === page"
      >
        {{ n }}
      </button>

      <button @click="goToPage(page + 1)" :disabled="page >= totalPages">
        Вперёд
      </button>
    </div>
  </div>
</template>

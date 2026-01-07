<script setup lang="ts">
import PokemonInfo from "./components/PokemonInfo.vue";
import ShoppingCart from "./components/ShoppingCart.vue";
import { useProducts } from "./composable/useProducts";

const { products, handleDecrementQuantity, handleIncrementQuantity } =
  useProducts();
</script>

<template>
  <div class="container">
    <h2>Mi carrito de compras</h2>

    <div class="grid" v-if="products.length > 0">
      <ShoppingCart
        v-for="product in products"
        :key="product.id"
        :name="product.name"
        :quantity="product.quantity"
        :image="product.image"
        @increment="() => handleIncrementQuantity(product.id)"
        @decrement="() => handleDecrementQuantity(product.id)"
      />
    </div>

    <div v-else class="empty-cart">
      <p>Tu carrito está vacío</p>
    </div>
  </div>

  <PokemonInfo />
</template>

<style scoped>
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 40px 20px;
}

h2 {
  margin-bottom: 32px;
  font-size: 32px;
  font-weight: 700;
  text-align: center;
  color: #1f2937;
  letter-spacing: -0.5px;
}

/* GRID */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 20px;
}

.empty-cart {
  text-align: center;
  padding: 60px 20px;
  color: #6b7280;
  font-size: 18px;
}
</style>

<script setup lang="ts">
defineProps<{
  name: string;
  quantity: number;
  image: string;
}>();

defineEmits<{
  (event: "increment"): void;
  (event: "decrement"): void;
}>();
</script>

<template>
  <div class="card">
    <div class="image-container">
      <img :src="image" :alt="name" />
    </div>

    <div class="info">
      <h3 class="product-name">{{ name }}</h3>
    </div>

    <div class="quantity-controls">
      <button
        @click="$emit('decrement')"
        class="qty-btn"
        :disabled="quantity <= 0"
        aria-label="Disminuir cantidad"
      >
        -
      </button>

      <span class="quantity" aria-label="Cantidad actual">
        {{ quantity }}
      </span>

      <button
        @click="$emit('increment')"
        class="qty-btn increment"
        aria-label="Aumentar cantidad"
      >
        +
      </button>
    </div>
  </div>
</template>

<style scoped>
.card {
  display: grid;
  grid-template-columns: 90px 1fr auto;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  border: 1px solid #f3f4f6;
  transition: all 0.3s ease;
  height: 100%;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  border-color: #e0e7ff;
}

.image-container {
  width: 90px;
  height: 90px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
  flex-shrink: 0;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.card:hover img {
  transform: scale(1.08);
}

.info {
  min-width: 0; /* Permite truncar texto largo */
}

.product-name {
  font-size: 17px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f8fafc;
  padding: 8px 12px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.qty-btn {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: none;
  background: #3b82f6;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  font-weight: bold;
}

.qty-btn:hover:not(:disabled) {
  background: #2563eb;
  transform: scale(1.05);
}

.qty-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.qty-btn:disabled {
  background: #94a3b8;
  cursor: not-allowed;
  opacity: 0.7;
}

.increment {
  background: #10b981;
}

.increment:hover:not(:disabled) {
  background: #059669;
}

.quantity {
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;
  min-width: 40px;
  text-align: center;
}
</style>

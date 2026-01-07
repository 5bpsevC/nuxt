import { ref } from "vue";

export const useProducts = () => {
  const products = ref([

    {
      id: crypto.randomUUID(),
      name: "Smart TV",
      quantity: 5,
      image: "https://m.media-amazon.com/images/I/81Zt42ioCgL._AC_UL320_.jpg",
    },
   
    {
      id: crypto.randomUUID(),
      name: "Auriculares Bluetooth",
      quantity: 15,
      image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_UL320_.jpg",
    },
  
    {
      id: crypto.randomUUID(),
      name: "Teclado mecánico",
      quantity: 6,
      image: "https://m.media-amazon.com/images/I/71kr3WAj1FL._AC_UL320_.jpg",
    },
    {
      id: crypto.randomUUID(),
      name: "Mouse inalámbrico",
      quantity: 20,
      image: "https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_UL320_.jpg",
    },
 
  
  ]);

  function handleIncrementQuantity(productId: string) {
    const product = products.value.find((product) => product.id === productId);
    if (!product) return;
    product.quantity++;
  }

  function handleDecrementQuantity(productId: string) {
    const product = products.value.find((product) => product.id === productId);
    if (!product) return;
    if (product.quantity === 0) return;
    product.quantity--;
  }

  return {
    // props
    products,

    // Methods
    handleDecrementQuantity,
    handleIncrementQuantity,
  };
};

// import Products from "@/components/Products.vue";
// import { defineStore } from "pinia";

// export const ProductStore = defineStore('products',{
//     state: () => ({
//         Products: [],
//     }),
//     actions:{
//         async FetchProd()
//         {
//             const response = await fetch('https://dummyjson.com/products');
//             const res = await response.json()
//             console.log('data',res.products);
//             const data = res.products;
//             this.products = res.products;
//         },
//         deleteProduct(id) {
//             console.log("ofchere",id);
//             this.products = this.products.filter(p => p.id !== id)
//         }
//     },
// })

import { defineStore } from "pinia";

export const ProductStore = defineStore('products', {
  state: () => ({
    products: [],
  }),

  actions: {
    async FetchProd() {
      const response = await fetch('https://dummyjson.com/products');
      const res = await response.json();
      this.products = res.products;
    },

    deleteProduct(id) {
      this.products = this.products.filter(p => p.id !== id);
    },

    updateProduct(id, updatedData) {
      console.log("id",id);
      console.log("updatedData",updatedData);

      const product = this.products.find(p => p.id === id);

      if (product) {
        Object.assign(product, updatedData);
      }
    }
  }
});

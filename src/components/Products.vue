<!-- <script setup>
import { ProductStore } from '@/stores/products';

const storedData = ProductStore()
export default{
    data()
    {
        return{
            data : [],
            products: []
        }
    },
    methods:{
        async FetchProd()
        {
            const response = await fetch('https://dummyjson.com/products');
            const res = await response.json()
            console.log('data',res.products);
             this.data = res.products;
             this.products = res.products;
        }
    }
}
</script>
<style>
    .fetch-btn{
        height: 40px;
        width: 129px;
    }
    .prod-img{
        height: 100px;
        width: 100px;
    }
    .desc-col{
          width: 300px;
            word-wrap: break-word;
            white-space: normal;
                }
</style>
<template>
    
    <button @click="storedData.FetchProd()" class="fetch-btn">Fetch Products</button>
    <h1>{{ storedData.name }}</h1>
<br>
</br>
<br>
</br>
    <table class="table table-striped">
        <thead>
            <tr>
                <th>Id</th>
                <th>Title</th>
                <th>Description</th>
                <th>Category</th>
                <th>Price</th>
                <th>Reviews</th>
                <th>Images</th>
                <th>Actions</th>

            </tr>
        </thead>
        <tbody>
            <tr v-for="prod in storedData.products" >
                <td>{{ prod.id }}</td>
                <td>{{ prod.title }}</td>
                <td class="desc-col">{{ prod.description }}</td>
                <td>{{ prod.category }}</td>
                <td>{{ prod.price }}</td>
                <!-- <td>{{ prod.reviews }}</td> -->
                <!-- <td>
                    <!-- <p v-for="review in prod.reviews">
                    {{ review.comment }}
                    </p> -->
                    <!-- <ul v-for="review in prod.reviews">
                        <li>
                            {{ review.comment }}
                        </li>
                    </ul>
                </td> 


                <td>{{ prod.images }}</td>
                <td><img :src="prod.images[0]" class="prod-img"></img></td>
                <td>
                    <a href="">Edit</a>
                        <button @click="storedData.deleteProduct(prod.id)">Delete</button>
        
                </td>


            </tr>
        </tbody>
    </table>
</template> -->


<script setup>
import { ref } from 'vue'
import { ProductStore } from '@/stores/products';

const storedData = ProductStore()

// which row is being edited
const editId = ref(null)

// temporary edit form
const editForm = ref({
  title: '',
  price: '',
  category: ''
})

// start editing
const startEdit = (prod) => {
  editId.value = prod.id
  editForm.value = {
    title: prod.title,
    price: prod.price,
    category: prod.category
  }
}

// save edited data
const saveEdit = (id) => {
  storedData.updateProduct(id, editForm.value)
  editId.value = null
}
</script>

<template>
  <button @click="storedData.FetchProd()" class="fetch-btn">
    Fetch Products
  </button>

  <br /><br />

  <table class="table table-striped">
    <thead>
      <tr>
        <th>Id</th>
        <th>Title</th>
        <th>Description</th>
        <th>Category</th>
        <th>Price</th>
        <th>Reviews</th>
        <th>Images</th>
        <th>Actions</th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="prod in storedData.products" :key="prod.id">
        <td>{{ prod.id }}</td>

        <!-- TITLE -->
        <td>
          <span v-if="editId !== prod.id">{{ prod.title }}</span>
          <input
            v-else
            v-model="editForm.title"
            class="form-control"
          />
        </td>

        <!-- DESCRIPTION -->
        <td class="desc-col">{{ prod.description }}</td>

        <!-- CATEGORY -->
        <td>
          <span v-if="editId !== prod.id">{{ prod.category }}</span>
          <input
            v-else
            v-model="editForm.category"
            class="form-control"
          />
        </td>

        <!-- PRICE -->
        <td>
          <span v-if="editId !== prod.id">{{ prod.price }}</span>
          <input
            v-else
            type="number"
            v-model="editForm.price"
            class="form-control"
          />
        </td>

        <!-- REVIEWS -->
        <td>
          <ul>
            <li v-for="review in prod.reviews" :key="review.comment">
              {{ review.comment }}
            </li>
          </ul>
        </td>

        <!-- IMAGE -->
        <td>
          <img :src="prod.images[0]" class="prod-img" />
        </td>

        <!-- ACTIONS -->
        <td>
          <button
            v-if="editId !== prod.id"
            @click="startEdit(prod)"
          >
            Edit
          </button>

          <button
            v-else
            @click="saveEdit(prod.id)"
          >
            Save
          </button>

          <button @click="storedData.deleteProduct(prod.id)">
            Delete
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style>
.fetch-btn {
  height: 40px;
  width: 129px;
}

.prod-img {
  height: 100px;
  width: 100px;
}

.desc-col {
  width: 300px;
  word-wrap: break-word;
  white-space: normal;
}
</style>

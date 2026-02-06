<script>
import { RouterLink, RouterView } from 'vue-router'
export default{
    data()
    {
        return{
            img : ''
        }
    },
    methods:{
        async FetchDog()
        {
            const response = await fetch('https://dog.ceo/api/breeds/image/random');
            const data = await response.json();
            this.img =  data.message;
        }
    }
}
</script>
<style>
    .dog-img{
        height: 100px;
        width: 100px;
    }

    
</style>
<template>
     <nav>
        <RouterLink to="/products">Products</RouterLink>
        <RouterView />
        </nav>

    <button @click="FetchDog()">Fetch Dog's Image</button>
    <br> <br>
    <img v-if="img" :src="img" class="dog-img"></img>

</template>
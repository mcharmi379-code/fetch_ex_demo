<script> 
export default{
    data(){
        return{
            
        }
    },
    emits:['my-event'],
    methods:{
        HandleClick(){
            this.$emit('my-event',"passing msg to parent")
        }
    }
}
</script>
  
<template>
    <button @click="HandleClick()">click me</button>
</template>

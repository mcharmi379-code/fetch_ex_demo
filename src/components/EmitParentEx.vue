<script>
import EmitChildEx from './EmitChildEx.vue';

export default{
    data()
    {
        return{

        }
    },
    components:{
        EmitChildEx
    },
    methods:{
        HandleEvent(payload)
        {
            console.log("payload",payload)
        }
    }
}
</script>
<template>
    <EmitChildEx @my-event="HandleEvent"/>
</template>


import { defineStore } from "pinia";

export const UserStore = defineStore('users',{
    state : () => ({
        users : []
    }),
    actions:{
        async fetchUser()
       {
            console.log("called")
            const response = await fetch('https://dummyjson.com/users');
            console.log("response",response)
            const data = await response.json()
            this.users = data.users 
            console.log("usersss",this.users)
       }
    }
})
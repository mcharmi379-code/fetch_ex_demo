<script setup>
import { UserStore } from '@/stores/users';
    const getusers = UserStore()
    
</script>
<template>
    <button @click="fetchUser()">Fetch Users</button>
    <br> <br>
    <table class="table table-striped">
        <thead>
            <tr>
            <th>FirstName</th>
            <th>LastName</th>
            <th>Age</th>
            <th>Email</th>
            <th>Address</th>
            <th>Image</th>
            <th>Actions</th>

            </tr>
        </thead>
        <tbody>
            <tr v-for="user in users">
                <td>{{ user.firstName }}</td>
                <td>{{ user.lastName }}</td>
                <td>{{ user.age }}</td>
                <td>{{ user.email }}</td>
                <td><div v-for="add in user.address">
                    {{ add }}
                </div></td>
                <td><img :src="user.image"></img></td>
                <td>
                    <button>Edit</button>
                    <button>Delete</button>
                </td>
            </tr>
        </tbody>
    </table>
</template>
<style></style>
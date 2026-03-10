import { createRouter,createWebHashHistory } from "vue-router"; 
// import { useAuthStore } from "../stores/auth.js"
import PostComponent from "../views/Post_login.vue"
import LoginComponent from "../views/Login.vue"
import Product from "../views/stockdashboard.vue"
import AddSales from "@/views/AddSale.vue";
import CreditSale from '../views/CreditSale.vue'
import Procurement from '../views/Procurement.vue'




const router = createRouter({
    history:createWebHashHistory(),
    routes:[
        { path: '/', name: 'Welcome', component: LoginComponent },
        { path: '/login', name: 'Login', component: PostComponent },
        { path: '/products', name: 'Dashboard', component: Product },
        {path:'/sales',name:'AddSales',component:AddSales},
        {path:'/creditsales',name:'CreditSales',component:CreditSale},
        {path:'/procurements',name:'Procurements',component:Procurement}

    ]
})
// router.beforeEach((to, from, next) => {
//   const authStore = useAuthStore()
//   authStore.initialize()

//   if (to.meta.requiresAuth && !authStore.isLoggedIn) {
//     next({ name: 'Welcome' })
//   } else {
//     next()
//   }
// })

export default router
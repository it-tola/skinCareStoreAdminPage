import { createRouter, createWebHistory } from "vue-router"
import { useAuthStore } from "../stores/auth.store"

const router = createRouter( {
	history: createWebHistory(),
	routes: [
		{
			path: "/admin",
			component: () => import( "../components/HelloWorld.vue" ),
			meta: { requiresAuth: true, role: "admin" }
		}
	]
} )

router.beforeEach( async ( to, from, next ) =>
{
	const auth = useAuthStore()

	if ( !auth.isLoggedIn )
	{
		await auth.loadToken()
	}

	if ( to.meta.requiresAuth && !auth.isLoggedIn )
	{
		next( "/login" )
		return
	}

	if ( to.meta.role && auth.role !== to.meta.role )
	{
		next( "/403" )
		return
	}

	next()
} )

export default router
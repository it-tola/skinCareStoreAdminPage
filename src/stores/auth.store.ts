import { defineStore } from "pinia"
import type { User } from "../types/user"

export const useAuthStore = defineStore( "auth", {
	state: () => ( {
		user: null as User | null,
		token: null as string | null
	} ),

	getters: {
		isLoggedIn: ( state ) => !!state.token,
		role: ( state ) => state.user?.role,
		isAdmin: ( state ) => state.user?.role === "admin"
	},

	actions: {
		setAuth ( user: User, token: string )
		{
			this.user = user
			this.token = token

			sessionStorage.setItem( "token", token )
		},

		loadToken ()
		{
			this.token = sessionStorage.getItem( "token" )
		},

		logout ()
		{
			this.user = null
			this.token = null
			sessionStorage.removeItem( "token" )
		}
	}
} )
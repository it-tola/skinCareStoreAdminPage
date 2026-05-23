import { api } from "./api";
import { useAuthStore } from "../stores/auth.store";
import type { AuthResponse } from "../types/auth";
import type { User } from "../types/user";

export async function login ( email: string, password: string )
{
	const data = await api<AuthResponse>( "/auth/login", {
		method: "POST",
		body: JSON.stringify( { email, password } )
	} )

	const auth = useAuthStore()
	auth.setAuth( data.user, data.token )
	return data
}

export async function register ( email: string, password: string )
{
	const data = await api<AuthResponse>( "/auth/register", {
		method: "POST",
		body: JSON.stringify( { email, password } )
	} )
	return data
}

export async function getMe ()
{
	const data = await api<User>( "/auth/me" )
	return data
}
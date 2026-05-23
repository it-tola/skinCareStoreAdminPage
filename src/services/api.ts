import { useAuthStore } from "../stores/auth.store";

const BASE_URL = "http://localhost:8080/api";

export async function api<T> (
	url: string,
	options: RequestInit = {}
): Promise<T>
{
	const auth = useAuthStore()
	await auth.loadToken()

	const headers: Record<string, string> = {
		"Content-Type": "application/json",
		...( options.headers as Record<string, string> )
	}

	if ( auth.token )
	{
		headers.Authorization = `Bearer ${ auth.token }`
	}

	const res = await fetch( BASE_URL + url, {
		...options,
		headers
	} )

	if ( res.status === 401 )
	{
		auth.logout()
		window.location.href = "/login"
		throw new Error( "Unauthorized" )
	}

	return res.json()
}
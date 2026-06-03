import { Form, Link, redirect, type MetaFunction } from 'react-router'
import { getMeta } from '@/utils/misc'
import { HoneypotInputs } from 'remix-utils/honeypot/react'
import { checkHoneypot } from '@/utils/honeypot.server'

export const meta: MetaFunction = ({ matches, location }: any) => {
	return getMeta({
		title: 'Registro',
		description: 'Crea tu cuenta en Codenity Stack.',
		matches,
		pathname: location.pathname,
		noIndex: true,
	})
}

export async function action({ request }: { request: Request }) {
	const formData = await request.formData()
	await checkHoneypot(formData) // lanza 400 si es spam
	// TODO: crear la cuenta real aquí antes de redirigir
	return redirect('/c/dashboard')
}

export default function Register() {
	return (
		<div className="space-y-6">
			<div className="space-y-2 text-center">
				<h1 className="text-3xl font-extrabold tracking-tight text-foreground">Crear cuenta</h1>
				<p className="text-sm text-muted-foreground/80">Empieza a construir tu visión hoy mismo</p>
			</div>

			<Form method="post" className="space-y-4">
				<HoneypotInputs />
				<div className="space-y-2">
					<label
						htmlFor="email"
						className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
					>
						Email
					</label>
					<input
						id="email"
						name="email"
						type="email"
						placeholder="m@example.com"
						className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
					/>
				</div>
				<div className="space-y-2">
					<label
						htmlFor="password"
						className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
					>
						Password
					</label>
					<input
						id="password"
						name="password"
						type="password"
						className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
					/>
				</div>
				<button
					type="submit"
					className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full"
				>
					Create account
				</button>
			</Form>

			<div className="text-center text-sm text-muted-foreground">
				Already have an account?{' '}
				<Link to="/login" className="underline underline-offset-4 hover:text-primary">
					Sign in
				</Link>
			</div>
		</div>
	)
}

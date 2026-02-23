import type { MetaFunction } from 'react-router'

export const meta: MetaFunction = () => {
	return [
		{ title: 'Contabilidad - Codenity' },
		{ name: 'description', content: 'Gestión financiera en Codenity Stack.' },
		{ name: 'robots', content: 'noindex, nofollow' },
	]
}

export default function Accounting() {
	return (
		<div className="p-6">
			<h1 className="text-2xl font-bold">Contabilidad</h1>
			<p className="text-muted-foreground">Módulo de gestión contable y financiera.</p>
		</div>
	)
}

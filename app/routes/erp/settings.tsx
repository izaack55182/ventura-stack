export default function Settings() {
	return (
		<div className="max-w-4xl space-y-8">
			<div>
				<h1 className="text-3xl font-bold tracking-tight">Settings</h1>
				<p className="text-muted-foreground">
					Manage your account settings and preferences.
				</p>
			</div>

			<div className="rounded-lg border border-border p-6 space-y-6">
				<h2 className="text-lg font-semibold">Profile</h2>
				<div className="grid gap-4 md:grid-cols-2">
					<div className="space-y-2">
						<label htmlFor="username" className="text-sm font-medium">
							Username
						</label>
						<input
							id="username"
							type="text"
							className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
							defaultValue="johndoe"
						/>
					</div>
					<div className="space-y-2">
						<label htmlFor="email" className="text-sm font-medium">
							Email
						</label>
						<input
							id="email"
							type="email"
							className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
							defaultValue="john@codenity.com"
						/>
					</div>
				</div>
				<button
					type="submit"
					className="bg-primary text-primary-foreground h-9 px-4 py-2 rounded-md text-sm font-medium"
				>
					Save Changes
				</button>
			</div>

			<div className="rounded-lg border border-border p-6 space-y-6">
				<h2 className="text-lg font-semibold">Appearance</h2>
				<div className="flex items-center justify-between">
					<div className="space-y-0.5">
						<label htmlFor="dark-mode-toggle" className="text-sm font-medium">
							Dark Mode
						</label>
						<div className="text-sm text-muted-foreground">
							Toggle dark mode on or off
						</div>
					</div>
					<button
						id="dark-mode-toggle"
						type="button"
						className="h-6 w-11 rounded-full bg-primary relative"
					>
						<span className="block h-5 w-5 rounded-full bg-background absolute top-0.5 right-0.5"></span>
					</button>
				</div>
			</div>
		</div>
	);
}

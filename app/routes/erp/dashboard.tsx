export default function Dashboard() {
	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
				<p className="text-muted-foreground">
					Overview of your system status and metrics.
				</p>
			</div>

			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
				<div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6">
					<div className="flex flex-row items-center justify-between space-y-0 pb-2">
						<h3 className="tracking-tight text-sm font-medium">
							Total Revenue
						</h3>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2"
							className="h-4 w-4 text-muted-foreground"
						>
							<title>Total Revenue Icon</title>
							<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
						</svg>
					</div>
					<div className="text-2xl font-bold">$45,231.89</div>
					<p className="text-xs text-muted-foreground">
						+20.1% from last month
					</p>
				</div>
				<div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6">
					<div className="flex flex-row items-center justify-between space-y-0 pb-2">
						<h3 className="tracking-tight text-sm font-medium">
							Subscriptions
						</h3>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2"
							className="h-4 w-4 text-muted-foreground"
						>
							<title>Subscriptions Icon</title>
							<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
							<circle cx="9" cy="7" r="4" />
							<path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
						</svg>
					</div>
					<div className="text-2xl font-bold">+2350</div>
					<p className="text-xs text-muted-foreground">
						+180.1% from last month
					</p>
				</div>
				<div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6">
					<div className="flex flex-row items-center justify-between space-y-0 pb-2">
						<h3 className="tracking-tight text-sm font-medium">Active Now</h3>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2"
							className="h-4 w-4 text-muted-foreground"
						>
							<title>Activity Icon</title>
							<polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
						</svg>
					</div>
					<div className="text-2xl font-bold">+573</div>
					<p className="text-xs text-muted-foreground">+201 since last hour</p>
				</div>
			</div>

			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
				<div className="col-span-4 rounded-xl border border-border bg-card text-card-foreground shadow-sm">
					<div className="p-6">
						<h3 className="text-lg font-semibold">Overview</h3>
					</div>
					<div className="px-6 pb-6 h-[300px] flex items-center justify-center text-muted-foreground bg-secondary/20 m-6 rounded-md border border-dashed border-border">
						Chart Placeholder
					</div>
				</div>
				<div className="col-span-3 rounded-xl border border-border bg-card text-card-foreground shadow-sm">
					<div className="p-6">
						<h3 className="text-lg font-semibold">Recent Sales</h3>
						<div className="space-y-4 mt-6">
							{[1, 2, 3, 4, 5].map((i) => (
								<div key={i} className="flex items-center">
									<div className="h-9 w-9 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium text-primary mr-4">
										U{i}
									</div>
									<div className="ml-4 space-y-1">
										<p className="text-sm font-medium leading-none">
											User Name
										</p>
										<p className="text-sm text-muted-foreground">
											email@example.com
										</p>
									</div>
									<div className="ml-auto font-medium">+$1,999.00</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

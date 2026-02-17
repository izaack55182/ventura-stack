export default function Users() {
	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold tracking-tight">Users</h1>
					<p className="text-muted-foreground">
						Manage system users and verify their accounts.
					</p>
				</div>
				<button
					type="button"
					className="bg-primary text-primary-foreground h-10 px-4 py-2 rounded-md text-sm font-medium"
				>
					Add User
				</button>
			</div>

			<div className="rounded-md border border-border">
				<div className="relative w-full overflow-auto">
					<table className="w-full caption-bottom text-sm">
						<thead className="[&_tr]:border-b">
							<tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
								<th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
									Name
								</th>
								<th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
									Email
								</th>
								<th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
									Role
								</th>
								<th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
									Status
								</th>
								<th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">
									Actions
								</th>
							</tr>
						</thead>
						<tbody className="[&_tr:last-child]:border-0">
							{[1, 2, 3, 4, 5].map((i) => (
								<tr
									key={i}
									className="border-b transition-colors hover:bg-muted/50"
								>
									<td className="p-4 align-middle font-medium">User {i}</td>
									<td className="p-4 align-middle">user{i}@example.com</td>
									<td className="p-4 align-middle">Member</td>
									<td className="p-4 align-middle">
										<span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
											Active
										</span>
									</td>
									<td className="p-4 align-middle text-right">
										<button
											type="button"
											className="text-muted-foreground hover:text-foreground"
										>
											Edit
										</button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}

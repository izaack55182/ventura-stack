import { NavLink, Outlet } from "react-router";

export default function ERPLayout() {
	return (
		<div className="flex h-screen overflow-hidden bg-background">
			{/* Sidebar */}
			<aside className="w-64 border-r border-border bg-muted/10 hidden md:flex flex-col">
				<div className="h-14 flex items-center px-6 border-b border-border font-bold text-lg">
					<div className="size-6 bg-primary rounded-md flex items-center justify-center text-primary-foreground text-xs mr-2">
						C
					</div>
					ERP System
				</div>

				<div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
					<div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
						Overview
					</div>
					<NavLink
						to="/erp"
						end
						className={({ isActive }) =>
							`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
								isActive
									? "bg-primary/10 text-primary hover:bg-primary/15"
									: "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
							}`
						}
					>
						Dashboard
					</NavLink>

					<div className="px-3 py-2 mt-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
						Management
					</div>
					<NavLink
						to="/erp/users"
						className={({ isActive }) =>
							`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
								isActive
									? "bg-primary/10 text-primary hover:bg-primary/15"
									: "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
							}`
						}
					>
						Users
					</NavLink>
					<NavLink
						to="/erp/inventory"
						className={({ isActive }) =>
							`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
								isActive
									? "bg-primary/10 text-primary hover:bg-primary/15"
									: "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
							}`
						}
					>
						Inventory
					</NavLink>
					<NavLink
						to="/erp/settings"
						className={({ isActive }) =>
							`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
								isActive
									? "bg-primary/10 text-primary hover:bg-primary/15"
									: "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
							}`
						}
					>
						Settings
					</NavLink>
				</div>

				<div className="p-4 border-t border-border">
					<div className="flex items-center gap-3">
						<div className="h-9 w-9 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium text-primary">
							JD
						</div>
						<div className="flex-1 min-w-0">
							<p className="text-sm font-medium truncate">John Doe</p>
							<p className="text-xs text-muted-foreground truncate">
								john@codenity.com
							</p>
						</div>
					</div>
				</div>
			</aside>

			{/* Main Content */}
			<div className="flex-1 flex flex-col overflow-hidden">
				<header className="h-14 border-b border-border flex items-center justify-between px-6 bg-background/50 backdrop-blur">
					<div className="md:hidden font-bold">ERP System</div>
					<div className="flex-1"></div> {/* Spacer */}
					<div className="flex items-center gap-4">
						<button
							type="button"
							className="text-sm font-medium text-muted-foreground hover:text-foreground"
						>
							Help
						</button>
						<button
							type="button"
							className="text-sm font-medium text-muted-foreground hover:text-foreground"
						>
							Notifications
						</button>
					</div>
				</header>

				<main className="flex-1 overflow-y-auto p-6">
					<Outlet />
				</main>
			</div>
		</div>
	);
}

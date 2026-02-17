import { Outlet } from "react-router";

export default function AuthLayout() {
	return (
		<div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
			<div className="w-full max-w-md bg-background border border-border rounded-xl shadow-sm overflow-hidden">
				<div className="p-6 bg-secondary/30 border-b border-border flex justify-center">
					<div className="flex items-center gap-2 font-bold text-lg">
						<div className="size-6 bg-primary rounded-md flex items-center justify-center text-primary-foreground text-xs">
							C
						</div>
						Codenity
					</div>
				</div>
				<div className="p-8">
					<Outlet />
				</div>
			</div>
		</div>
	);
}

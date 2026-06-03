import { Link } from 'react-router'
import { ColorSchemeSwitch } from '@/components/color-scheme-switch'
import { Container } from '@/components/ui/container'
import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { cn } from '@/utils/misc'
import Logo from './logo'
import { MobileNavigation } from './public-mobile-navigation'

export function Header() {
	return (
		<header className="fixed top-0 w-full z-50 border-b border-border bg-background/80 backdrop-blur-lg">
			<Container size="large" className="px-4">
				<div className="flex h-20 items-center justify-between">
					{/* Logo container */}
					<div className="flex items-center">
						<Logo variant="long" className="w-28 md:w-32" />
					</div>

					{/* Center Navigation (Desktop only) */}
					<div className="hidden md:flex items-center justify-center">
						<NavigationMenu viewport={false} className="rounded-full px-2">
							<NavigationMenuList className="gap-1">
								<NavigationMenuItem>
									<NavigationMenuLink
										asChild
										className={cn(
											navigationMenuTriggerStyle(),
											'h-11 px-4 text-body-xs font-regular'
										)}
									>
										<Link to="/">Inicio</Link>
									</NavigationMenuLink>
								</NavigationMenuItem>

								<NavigationMenuItem>
									<NavigationMenuLink
										asChild
										className={cn(
											navigationMenuTriggerStyle(),
											'h-11 px-4 text-body-xs font-regular'
										)}
									>
										<a href="#developer-experience">Experiencia DX</a>
									</NavigationMenuLink>
								</NavigationMenuItem>

								<NavigationMenuItem>
									<NavigationMenuLink
										asChild
										className={cn(
											navigationMenuTriggerStyle(),
											'h-11 px-4 text-body-xs font-regular'
										)}
									>
										<a href="#use-cases">Casos de Uso</a>
									</NavigationMenuLink>
								</NavigationMenuItem>

								<NavigationMenuItem>
									<NavigationMenuLink
										asChild
										className={cn(
											navigationMenuTriggerStyle(),
											'h-11 px-4 text-body-xs font-regular'
										)}
									>
										<a href="#features">Stack Features</a>
									</NavigationMenuLink>
								</NavigationMenuItem>

								<NavigationMenuItem>
									<NavigationMenuLink
										asChild
										className={cn(
											navigationMenuTriggerStyle(),
											'h-11 px-4 text-body-xs font-regular'
										)}
									>
										<a href="#batteries">Baterías</a>
									</NavigationMenuLink>
								</NavigationMenuItem>

								<NavigationMenuItem>
									<NavigationMenuLink
										asChild
										className={cn(
											navigationMenuTriggerStyle(),
											'h-11 px-4 text-body-xs font-regular'
										)}
									>
										<a href="#architecture">Arquitectura</a>
									</NavigationMenuLink>
								</NavigationMenuItem>
							</NavigationMenuList>
						</NavigationMenu>
					</div>

					{/* Right actions (Theme toggle on desktop, Mobile menu on mobile) */}
					<div className="flex items-center gap-4">
						<div className="hidden md:block">
							<ColorSchemeSwitch />
						</div>
						<div className="md:hidden">
							<MobileNavigation />
						</div>
					</div>
				</div>
			</Container>
		</header>
	)
}

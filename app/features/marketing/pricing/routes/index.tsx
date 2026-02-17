import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Pricing - Codenity Stack" }];
};

export default function Pricing() {
  return (
    <div className="container mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
        <p className="text-xl text-muted-foreground">
          Choose the plan that's right for you
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Free Tier */}
        <div className="border border-border rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-lg font-medium mb-2">Starter</h3>
          <div className="text-4xl font-bold mb-6">
            $0
            <span className="text-lg text-muted-foreground font-normal">
              /mo
            </span>
          </div>
          <ul className="space-y-3 mb-8 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">✓ 1 Project</li>
            <li className="flex items-center gap-2">✓ Basic Analytics</li>
            <li className="flex items-center gap-2">✓ Community Support</li>
          </ul>
          <button
            type="button"
            className="w-full py-2 px-4 border border-input rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            Get Started
          </button>
        </div>

        {/* Pro Tier */}
        <div className="border border-primary ring-1 ring-primary rounded-xl p-8 shadow-md bg-primary/5 relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
            Popular
          </div>
          <h3 className="text-lg font-medium mb-2">Pro</h3>
          <div className="text-4xl font-bold mb-6">
            $29
            <span className="text-lg text-muted-foreground font-normal">
              /mo
            </span>
          </div>
          <ul className="space-y-3 mb-8 text-sm">
            <li className="flex items-center gap-2">✓ Unlimited Projects</li>
            <li className="flex items-center gap-2">✓ Advanced Analytics</li>
            <li className="flex items-center gap-2">✓ Priority Support</li>
          </ul>
          <button
            type="button"
            className="w-full py-2 px-4 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors shadow-sm"
          >
            Upgrade to Pro
          </button>
        </div>

        {/* Enterprise Tier */}
        <div className="border border-border rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-lg font-medium mb-2">Enterprise</h3>
          <div className="text-4xl font-bold mb-6">Custom</div>
          <ul className="space-y-3 mb-8 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">✓ SSO & Security</li>
            <li className="flex items-center gap-2">✓ Dedicated Support</li>
            <li className="flex items-center gap-2">✓ Custom SLAs</li>
          </ul>
          <button
            type="button"
            className="w-full py-2 px-4 border border-input rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            Contact Sales
          </button>
        </div>
      </div>
    </div>
  );
}

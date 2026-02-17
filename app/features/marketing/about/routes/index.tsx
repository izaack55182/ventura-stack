import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "About Us - Codenity Stack" }];
};

export default function About() {
  return (
    <div className="container mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl font-bold mb-4">About Us</h1>
      <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
        We are building the foundation for your next big idea.
      </p>
    </div>
  );
}

import Button from "@/components/ui/Button";
import BiteMark from "@/components/ui/BiteMark";

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col items-center justify-center px-5 text-center">
      <BiteMark className="h-14 w-14 text-caramel" />
      <h1 className="display mt-8 text-6xl md:text-8xl">Crumbs.</h1>
      <p className="mt-5 max-w-sm text-sm leading-relaxed text-cocoa">
        This page has been eaten — or it never came out of the oven. Either
        way, the menu is a much better place to be.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Button href="/menu" arrow>
          Back to the menu
        </Button>
        <Button href="/" variant="ghost">
          Home
        </Button>
      </div>
    </section>
  );
}

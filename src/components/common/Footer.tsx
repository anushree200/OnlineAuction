
// components/Footer.tsx
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-6 md:h-24 md:flex-row md:gap-0">
        
        {/* Left side - Logo or Brand */}
        <div className="text-sm font-semibold">© 2025 My App. All rights reserved.</div>

        {/* Middle - Links */}
        <div className="flex items-center gap-6 text-sm">
          <a href="/about" className="hover:underline">
            About
          </a>
          <a href="/contact" className="hover:underline">
            Contact
          </a>
          <a href="/privacy" className="hover:underline">
            Privacy
          </a>
        </div>

        {/* Right side - Social Icons */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <span className="sr-only">Twitter</span>
              🐦
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <span className="sr-only">GitHub</span>
              💻
            </a>
          </Button>
        </div>
      </div>
      <Separator />
    </footer>
  );
}

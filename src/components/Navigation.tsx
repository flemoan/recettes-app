import Link from "next/link";
import { Button } from "./ui/button";

export function Navigation() {
  return (
    <nav className="border-b">
      <div className="container mx-auto px-4 py-4 flex gap-4">
        <Link href="/">
          <Button variant="ghost">API Externe</Button>
        </Link>
        <Link href="/mes-recettes">
          <Button variant="ghost">Mes Recettes</Button>
        </Link>
      </div>
    </nav>
  );
}

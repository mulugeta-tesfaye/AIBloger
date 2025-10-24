import Link from "next/link";
import { Button } from "./ui/button";
import { LogIn } from "lucide-react";

export default function MainHeader() {
  return (
    <header className="bg-card shadow-md">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-bold font-headline text-primary">
            AIBlogger
          </Link>
        </div>
        <div className="flex items-center">
          <Button asChild>
            <Link href="/admin0985/dashboard">
              <LogIn className="mr-2 h-4 w-4" /> Admin Login
            </Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}

import Link from "next/link";

export default function MainHeader() {
  return (
    <header className="bg-card shadow-md">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-bold font-headline text-primary">
            AIBlogger
          </Link>
        </div>
      </nav>
    </header>
  );
}

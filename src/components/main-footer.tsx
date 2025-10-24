export default function MainFooter() {
  return (
    <footer className="bg-card mt-12 py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} AIBlogger. All rights reserved.</p>
      </div>
    </footer>
  );
}

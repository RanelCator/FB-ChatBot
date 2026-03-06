import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-4 px-6">
      <h1 className="text-3xl font-bold tracking-tight">FB Chatbot Admin</h1>
      <p className="text-muted-foreground">Enterprise-ready TanStack foundation</p>
      <Button asChild>
        <Link to="/login">Go to Login</Link>
      </Button>
    </div>
  );
}

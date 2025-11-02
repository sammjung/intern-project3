export default function ErrorBanner({ message }: { message?: string}) {
  return (
    <div
      role="alert"
      className="mb-6 rounded-md border border-destructive/40 bg-destructive/10 text-destructive px-3 py-2 text-sm"
    >
      {message}
    </div>
  );
}

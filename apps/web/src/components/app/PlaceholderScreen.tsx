// @boundary: server
// Pantalla provisional de M1. Se reemplaza en M2 a M4.
export function PlaceholderScreen({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h1>
    </div>
  );
}

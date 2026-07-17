import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
} from "@tanstack/react-router";
import { useEffect } from "react";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-4xl">Página no encontrada</h1>
        <p className="mt-3 text-sm text-ink-soft">
          Esta página no existe o fue movida.
        </p>
        <div className="mt-8">
          <a href="/" className="btn-wine">Volver al inicio</a>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="max-w-md text-center">
        <h1 className="text-3xl">Algo salió mal</h1>
        <p className="mt-3 text-sm text-ink-soft">
          No pudimos cargar esta página. Podés intentar de nuevo.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-wine"
          >
            Reintentar
          </button>
          <a href="/" className="btn-wine" style={{ background: "transparent", color: "var(--wine)" }}>
            Inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  return <Outlet />;
}

/**
 * Carregamento: skeleton com rótulo e `aria-busy`. Não usa opacidade de
 * "desabilitado" nem spinner isolado — o texto diz o que está acontecendo.
 */
import { Skeleton } from "@/components/ui/skeleton";

export function LoadingState() {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-labelledby="mgh-loading-title"
      className="flex flex-col items-center gap-4 py-8"
    >
      <h2 id="mgh-loading-title" className="mgh-heading-2">
        Carregando estrutura
      </h2>
      <Skeleton className="h-24 w-24" aria-hidden="true" />
      <p className="mgh-copy mgh-copy--muted">
        A estrutura está sendo preparada. Nenhuma resposta foi registrada.
      </p>
    </section>
  );
}

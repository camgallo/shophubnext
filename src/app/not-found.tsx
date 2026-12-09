import Link from "next/link";

import { SparkIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="container-wide flex flex-col items-center py-24 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl border border-brand-100 bg-brand-50 text-brand-700">
        <SparkIcon className="h-6 w-6" />
      </span>
      <p className="eyebrow mt-6">Erro 404</p>
      <h1 className="display-title mt-3 max-w-xl text-[2.1rem] text-ink sm:text-[2.7rem]">
        Essa peça saiu da coleção — ou nunca existiu.
      </h1>
      <p className="mt-4 max-w-md text-[0.9rem] leading-relaxed text-muted">
        A curadoria é curta de propósito. Volte para a coleção completa e encontre as 12 peças
        aprovadas desta edição.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/colecao" className="btn btn-primary">
          Ver a coleção
        </Link>
        <Link href="/" className="btn btn-ghost">
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}

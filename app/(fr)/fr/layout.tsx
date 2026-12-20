import { Footer } from "@/components/footer";
import { FrHeader } from "@/components/fr/fr-header";

export default function FrSiteLayout({ children }: LayoutProps<"/fr">) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="btn-primary fixed left-4 top-4 z-[100] -translate-y-24 transition-transform duration-150 ease-[var(--ease-out)] focus:translate-y-0"
      >
        Aller au contenu
      </a>
      <FrHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer locale="fr" />
    </div>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EnTetePage, Panneau } from "@/components/commun/elements";
import { preferences } from "@/features/plateforme/api-plateforme";
import { PreferencesNotification } from "@/features/plateforme/composants-notifications";
import { traductions } from "@/i18n/serveur";
import { exigerConnexion } from "@/session/serveur";

export default async function PagePreferencesNotification() {
  await exigerConnexion("/notifications/preferences");
  const t = await traductions();
  const p = t.plateforme.preferences;

  let initialPrefs: Awaited<ReturnType<typeof preferences>> = [];
  try {
    initialPrefs = await preferences();
  } catch {
    // ⚠ Endpoint PUT /api/plateforme/notifications/preferences/{modele} non confirmé dans
    // plateforme.yaml — documenté dans plateforme-facades.md uniquement. Si l'API renvoie 404,
    // le composant client affichera l'interface avec les valeurs par défaut (email actif).
  }

  return (
    <div className="space-y-6">
      <EnTetePage
        titre={p.titre}
        description={p.description}
        actions={
          <Link
            href="/notifications"
            className="flex items-center gap-2 rounded-[var(--radius)] border border-line px-3 py-2 text-sm font-medium hover:bg-surface"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Retour
          </Link>
        }
      />
      <Panneau>
        <PreferencesNotification initialPreferences={initialPrefs} />
      </Panneau>
    </div>
  );
}

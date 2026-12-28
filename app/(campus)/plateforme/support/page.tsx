import { redirect } from "next/navigation";
import { EnTetePage, Panneau } from "@/components/commun/elements";
import { demandesAccesSupport } from "@/features/plateforme/api-plateforme";
import { LigneAccesSupport } from "@/features/plateforme/composants-admin";
import { traductions } from "@/i18n/serveur";
import { moi } from "@/session/serveur";

export default async function PageSupport() {
  const utilisateur = await moi();
  if (!utilisateur.rolesPlateforme.includes("ADMINISTRATEUR")) redirect("/campus");

  const t = await traductions();
  const a = t.plateforme.admin;
  const s = a.support;

  let demandes: Awaited<ReturnType<typeof demandesAccesSupport>> = [];
  try {
    demandes = await demandesAccesSupport();
  } catch {
    // ⚠ GET /api/plateforme/support/demandes non confirmé dans plateforme.yaml —
    // documenté dans plateforme-facades.md uniquement.
  }

  return (
    <div className="space-y-6">
      <EnTetePage titre={s.titre} description={s.description} />
      <Panneau as="section">
        {demandes.length === 0 ? (
          <p className="text-sm text-ink-2">Aucune demande d&apos;accès en cours.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs font-semibold uppercase text-ink-2">
                  <th className="pb-2 pr-4">Demandeur</th>
                  <th className="pb-2 pr-4">Institution</th>
                  <th className="pb-2 pr-4">État</th>
                  <th className="pb-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {demandes.map((d) => (
                  <LigneAccesSupport key={d.id} acces={d} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panneau>
    </div>
  );
}

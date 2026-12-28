import { redirect } from "next/navigation";
import { EnTetePage, Panneau, TitrePanneau } from "@/components/commun/elements";
import { suspensions } from "@/features/plateforme/api-plateforme";
import { FormulaireSuspension, LigneSuspension } from "@/features/plateforme/composants-admin";
import { traductions } from "@/i18n/serveur";
import { moi } from "@/session/serveur";

export default async function PageSuspensions() {
  const utilisateur = await moi();
  if (!utilisateur.rolesPlateforme.includes("ADMINISTRATEUR")) redirect("/campus");

  const t = await traductions();
  const a = t.plateforme.admin;

  let listeSuspensions: Awaited<ReturnType<typeof suspensions>>["elements"] = [];
  try {
    const res = await suspensions(false, 0, 50);
    listeSuspensions = res.elements;
  } catch {
    // indisponible
  }

  return (
    <div className="space-y-8">
      <EnTetePage
        titre={a.suspension.titre}
        description={a.titre}
      />

      <Panneau>
        <FormulaireSuspension />
      </Panneau>

      <Panneau as="section">
        <TitrePanneau>{a.suspension.titre} — liste</TitrePanneau>
        {listeSuspensions.length === 0 ? (
          <p className="text-sm text-ink-2">Aucune suspension enregistrée.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs font-semibold uppercase text-ink-2">
                  <th className="pb-2 pr-4">Utilisateur</th>
                  <th className="pb-2 pr-4">Motif</th>
                  <th className="pb-2 pr-4">Depuis</th>
                  <th className="pb-2 pr-4">État</th>
                  <th className="pb-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {listeSuspensions.map((s) => (
                  <LigneSuspension key={s.id} suspension={s} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panneau>
    </div>
  );
}

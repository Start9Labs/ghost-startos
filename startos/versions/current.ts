import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.84.0:0',
  releaseNotes: {
    en_US:
      'Updated Ghost to 6.84.0. The editor shows who else is editing a post and keeps two people from overwriting each other, exact tag matches appear first in tag search, and a subscription no longer drops after a plan change that needs 3D Secure. Full notes: https://github.com/TryGhost/Ghost/releases/tag/v6.84.0',
    es_ES:
      'Ghost actualizado a 6.84.0. El editor muestra quién más está editando una publicación y evita que dos personas se sobrescriban, las coincidencias exactas de etiquetas aparecen primero en la búsqueda, y una suscripción ya no se pierde tras un cambio de plan que requiere 3D Secure. Notas completas: https://github.com/TryGhost/Ghost/releases/tag/v6.84.0',
    de_DE:
      'Ghost auf 6.84.0 aktualisiert. Der Editor zeigt, wer sonst noch einen Beitrag bearbeitet, und verhindert, dass zwei Personen sich gegenseitig überschreiben; exakte Tag-Treffer erscheinen in der Tag-Suche zuerst, und ein Abonnement geht nach einem Planwechsel mit 3D Secure nicht mehr verloren. Vollständige Hinweise: https://github.com/TryGhost/Ghost/releases/tag/v6.84.0',
    pl_PL:
      'Zaktualizowano Ghost do wersji 6.84.0. Edytor pokazuje, kto jeszcze edytuje wpis, i zapobiega wzajemnemu nadpisywaniu zmian, dokładne dopasowania tagów pojawiają się jako pierwsze w wyszukiwaniu, a subskrypcja nie przepada już po zmianie planu wymagającej 3D Secure. Pełne informacje: https://github.com/TryGhost/Ghost/releases/tag/v6.84.0',
    fr_FR:
      'Ghost mis à jour vers 6.84.0. L’éditeur indique qui d’autre modifie un article et empêche deux personnes d’écraser leurs modifications, les correspondances exactes de tags apparaissent en premier dans la recherche, et un abonnement n’est plus perdu après un changement de formule nécessitant 3D Secure. Notes complètes : https://github.com/TryGhost/Ghost/releases/tag/v6.84.0',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

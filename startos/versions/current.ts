import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.81.2:0',
  releaseNotes: {
    en_US: `Updated Ghost to 6.81.2.

- A scheduled post with an invalid date no longer stops Ghost from starting.
- Fixed theme helpers and API lists returning nothing or erroring for certain filters.

[Full upstream release notes](https://github.com/TryGhost/Ghost/releases/tag/v6.81.2)`,
    es_ES: `Actualiza Ghost a 6.81.2.

- Una publicación programada con una fecha no válida ya no impide que Ghost se inicie.
- Corrige los helpers de temas y las listas de la API que no devolvían nada o fallaban con ciertos filtros.

[Notas completas de la versión original](https://github.com/TryGhost/Ghost/releases/tag/v6.81.2)`,
    de_DE: `Aktualisiert Ghost auf 6.81.2.

- Ein geplanter Beitrag mit ungültigem Datum verhindert nicht mehr den Start von Ghost.
- Behebt Theme-Helfer und API-Listen, die bei bestimmten Filtern nichts zurückgaben oder fehlschlugen.

[Vollständige Upstream-Versionshinweise](https://github.com/TryGhost/Ghost/releases/tag/v6.81.2)`,
    pl_PL: `Aktualizuje Ghost do 6.81.2.

- Zaplanowany wpis z nieprawidłową datą nie blokuje już uruchomienia Ghost.
- Naprawia helpery motywów i listy API, które dla niektórych filtrów nic nie zwracały lub zgłaszały błąd.

[Pełne informacje o wydaniu upstream](https://github.com/TryGhost/Ghost/releases/tag/v6.81.2)`,
    fr_FR: `Met à jour Ghost vers 6.81.2.

- Un article programmé avec une date invalide n'empêche plus Ghost de démarrer.
- Corrige les helpers de thème et les listes de l'API qui ne renvoyaient rien ou échouaient avec certains filtres.

[Notes de version complètes du projet amont](https://github.com/TryGhost/Ghost/releases/tag/v6.81.2)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

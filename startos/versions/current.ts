import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.81.0:0',
  releaseNotes: {
    en_US: `Updated Ghost to 6.81.0.

**Features**

- Refreshed colors in Ghost Admin.

**Fixes**

- Scheduled posts no longer publish after being unscheduled in bulk, and unscheduling in bulk no longer reverts a post that had just published.
- Members no longer keep paid access after their gift ends, and keep their offer discount when re-selecting their current plan.
- Fixed site pages hanging on themes with recursive layouts, and the comments list erroring when Reported is combined with other filters.
- Decimal numbers in member filters are no longer read as whole numbers.

[Full upstream release notes](https://github.com/TryGhost/Ghost/releases/tag/v6.81.0)`,
    es_ES: `Actualiza Ghost a 6.81.0.

**Novedades**

- Colores renovados en Ghost Admin.

**Correcciones**

- Las publicaciones programadas ya no se publican tras desprogramarlas en bloque, y desprogramar en bloque ya no revierte una publicación recién publicada.
- Los miembros ya no conservan el acceso de pago cuando termina su regalo, y conservan su descuento de oferta al volver a seleccionar su plan actual.
- Corrige las páginas del sitio que se bloqueaban con temas de diseños recursivos y la lista de comentarios que fallaba al combinar Reportados con otros filtros.
- Los números decimales en los filtros de miembros ya no se interpretan como números enteros.

[Notas completas de la versión original](https://github.com/TryGhost/Ghost/releases/tag/v6.81.0)`,
    de_DE: `Aktualisiert Ghost auf 6.81.0.

**Neuerungen**

- Überarbeitete Farben in Ghost Admin.

**Fehlerbehebungen**

- Geplante Beiträge werden nach dem gesammelten Aufheben der Planung nicht mehr veröffentlicht, und das gesammelte Aufheben der Planung setzt einen gerade veröffentlichten Beitrag nicht mehr zurück.
- Mitglieder behalten nach Ablauf ihres Geschenks keinen kostenpflichtigen Zugang mehr und behalten ihren Angebotsrabatt, wenn sie ihren aktuellen Tarif erneut auswählen.
- Behebt hängende Website-Seiten bei Themes mit rekursiven Layouts und Fehler in der Kommentarliste, wenn Gemeldet mit anderen Filtern kombiniert wird.
- Dezimalzahlen in Mitgliederfiltern werden nicht mehr als ganze Zahlen gelesen.

[Vollständige Upstream-Versionshinweise](https://github.com/TryGhost/Ghost/releases/tag/v6.81.0)`,
    pl_PL: `Aktualizuje Ghost do 6.81.0.

**Nowości**

- Odświeżone kolory w Ghost Admin.

**Poprawki**

- Zaplanowane wpisy nie są już publikowane po zbiorczym anulowaniu harmonogramu, a zbiorcze anulowanie harmonogramu nie cofa już właśnie opublikowanego wpisu.
- Członkowie nie zachowują już płatnego dostępu po zakończeniu prezentu i zachowują rabat z oferty przy ponownym wyborze bieżącego planu.
- Naprawia zawieszanie się stron witryny w motywach z rekurencyjnymi układami oraz błąd listy komentarzy przy łączeniu filtra Zgłoszone z innymi filtrami.
- Liczby dziesiętne w filtrach członków nie są już odczytywane jako liczby całkowite.

[Pełne informacje o wydaniu upstream](https://github.com/TryGhost/Ghost/releases/tag/v6.81.0)`,
    fr_FR: `Met à jour Ghost vers 6.81.0.

**Nouveautés**

- Couleurs renouvelées dans Ghost Admin.

**Corrections**

- Les articles programmés ne sont plus publiés après une déprogrammation groupée, et la déprogrammation groupée ne rétablit plus un article qui venait d'être publié.
- Les membres ne conservent plus leur accès payant à la fin de leur cadeau et conservent leur remise d'offre en resélectionnant leur formule actuelle.
- Corrige les pages du site qui se bloquaient avec des thèmes à mises en page récursives et la liste des commentaires en erreur lorsque Signalés est combiné à d'autres filtres.
- Les nombres décimaux dans les filtres de membres ne sont plus lus comme des nombres entiers.

[Notes de version complètes du projet amont](https://github.com/TryGhost/Ghost/releases/tag/v6.81.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

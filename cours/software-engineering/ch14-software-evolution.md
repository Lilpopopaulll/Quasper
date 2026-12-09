# Software Engineering — Ch14 · Software Evolution

## 1. Software change et importance de l'évolution

**Le changement est inévitable** :

- De nouvelles exigences émergent quand le logiciel est utilisé.

- L'environnement business change.

- Les erreurs doivent être réparées.

- De nouveaux ordinateurs et équipements sont ajoutés au système.

- La performance ou la fiabilité doivent être améliorées.

Problème clé pour toute organisation : mettre en œuvre et gérer le changement de ses systèmes existants.

- Les organisations investissent massivement dans leurs logiciels : ce sont des **actifs business critiques** ; pour garder leur valeur ils doivent être modifiés et mis à jour.

- La **majorité du budget logiciel** des grandes entreprises est consacrée à changer et faire évoluer l'existant plutôt qu'à développer du nouveau.

**Change is inevitable** : les exigences changent pendant le développement parce que l'environnement change, donc un système livré ne répond pas à ses exigences ! Les systèmes sont fortement couplés (tightly coupled) à leur environnement : installer un système change l'environnement, donc change les exigences. Un système DOIT changer pour rester utile.

## 2. Modèles de développement et d'évolution

**Modèle en spirale** (schéma : 4 quadrants Specification, Implementation, Validation, Operation ; anneaux Release 1, Release 2, Release 3, etc.) :

- Le software engineering est un processus en spirale : requirements, design, implementation et testing se poursuivent **pendant toute la vie** du système.

- On crée la release 1 ; une fois livrée, des changements sont proposés et le développement de la release 2 démarre presque immédiatement.

- Le besoin d'évolution peut apparaître avant le déploiement : des releases ultérieures peuvent être en développement avant que la version courante soit sortie.

**Vue alternative : evolution et servicing** (schéma : Initial development → Evolution → Servicing → Phase-out, avec une boucle sur Evolution et une sur Servicing) :

- Phase | Description

- **Evolution** | Le logiciel est en usage opérationnel et évolue au fur et à mesure que de nouvelles exigences sont proposées et implémentées ; des changements **significatifs** d'architecture et de fonctionnalité sont possibles.

- **Servicing** | Le logiciel reste utile mais seuls des changements **petits et essentiels** (« small tactical changes ») sont faits pour le maintenir opérationnel : bug fixes et adaptations à l'environnement. **Aucune nouvelle fonctionnalité**.

- **Phase-out** | Le logiciel peut encore être utilisé mais **plus aucun changement** n'y est fait.

## 3. Evolution processes

- Les processus d'évolution dépendent de : le **type de logiciel** maintenu, les **processus de développement** utilisés, les **compétences et l'expérience** des personnes impliquées.

- Les **change proposals** sont le moteur de l'évolution ; elles doivent être liées aux composants affectés, ce qui permet d'estimer coût et impact.

- Elles peuvent venir de : exigences existantes non implémentées dans la release, demandes de nouvelles exigences, bug reports des stakeholders, nouvelles idées d'amélioration de l'équipe de développement.

- Identification des changements et évolution forment un **cycle** qui continue pendant toute la vie du système (schéma : Change identification process → Change proposals → Software evolution process → New system → retour).

**Le processus d'évolution** (schéma) : Change requests → Impact analysis → Release planning → Change implementation → System release (et retour vers Change requests). Release planning se ramifie en **Fault repair**, **Platform adaptation**, **System enhancement**.

- Activités fondamentales : change analysis, release planning, system implementation, release aux clients.

- Coût et impact sont évalués (quelle part du système est affectée, quel coût) ; si les changements sont acceptés, une nouvelle release est planifiée ; le release planning considère tous les changements (fault repair, adaptation, nouvelle fonctionnalité).

**Change implementation** (schéma : Proposed changes → Requirements analysis → Requirements updating → Software development) :

- Itération du processus de développement où les révisions sont conçues, implémentées et testées.

- Différence critique : la première étape peut impliquer le **program understanding**, surtout si les développeurs d'origine ne font pas le changement : comprendre la structure du programme, comment il délivre sa fonctionnalité et comment le changement l'affectera.

## 4. Urgent change requests et emergency repair

Les changements urgents peuvent être implémentés **sans passer par toutes les étapes** du processus. Trois raisons :

- Une faute système **grave** doit être réparée pour que l'exploitation normale continue.

- Des changements de l'**environnement** (ex. mise à jour d'OS) ont des effets inattendus qui perturbent l'exploitation.

- Des changements **business** imprévus nécessitent une réponse très rapide : arrivée d'un produit concurrent, de nouveaux concurrents, nouvelle législation affectant le système.

**Emergency repair process** (schéma) : Change requests → Analyze source code → Modify source code → Deliver modified system.

## 5. Agile et évolution, problèmes de handover

- Les méthodes agiles reposent sur le développement incrémental : la transition développement → évolution est **fluide** ; l'évolution est la continuation du développement avec des releases fréquentes.

- Le **regression testing automatisé** est particulièrement précieux lors des changements ; les changements peuvent être exprimés comme des **user stories** supplémentaires.

**Handover problems** :

- Développement agile mais équipe d'évolution non familière de l'agile et préférant le plan-based : elle peut attendre une **documentation détaillée** que l'agile ne produit pas.

- Développement plan-based mais équipe d'évolution préférant l'agile : elle peut devoir repartir de zéro pour les **tests automatisés**, et le code peut ne pas avoir été **refactoré** et simplifié comme attendu en agile.

## 6. Lehman's laws

Lehman et Belady ont proposé des « lois » valables pour tous les systèmes en évolution ; ce sont plutôt des **observations sensées**, applicables aux grands systèmes développés par de grandes organisations.

- Law | Description

- **Continuing change** | Un programme utilisé dans un environnement réel doit changer, sinon il devient progressivement moins utile.

- **Increasing complexity** | En évoluant, sa structure devient plus complexe ; des ressources supplémentaires doivent être consacrées à préserver et simplifier la structure.

- **Large program evolution** | L'évolution est un processus **auto-régulé** : taille, temps entre releases, nombre d'erreurs reportées sont approximativement invariants d'une release à l'autre.

- **Organizational stability** | Sur la vie d'un programme, son taux de développement est approximativement constant et indépendant des ressources allouées.

- **Conservation of familiarity** | Sur la vie d'un système, l'incrément de changement de chaque release est approximativement constant.

- **Continuing growth** | La fonctionnalité offerte doit augmenter en continu pour maintenir la satisfaction des utilisateurs.

- **Declining quality** | La qualité baisse sauf si le système est modifié pour refléter les changements de son environnement opérationnel.

**Lecture des lois** (les slides en commentent cinq) :

- 1re loi : la maintenance est un processus inévitable ; l'environnement change, de nouvelles exigences émergent, le système doit être modifié.

- 2e loi : en changeant, la structure se dégrade ; la seule façon de l'éviter est d'investir dans la **preventative maintenance**.

- 3e loi (la plus intéressante et la plus contestée) : les grands systèmes ont une dynamique propre établie tôt dans le développement.

- 4e loi : la plupart des grands projets travaillent dans un état « **saturé** » : un changement de ressources ou de staffing a un effet imperceptible sur l'évolution à long terme.

- 5e loi : concerne les incréments de chaque release ; ajouter de la fonctionnalité introduit inévitablement de nouvelles fautes.

## 7. Software maintenance

- Modification d'un programme **après sa mise en service**. Le terme s'emploie surtout pour le logiciel **custom** ; les produits **génériques** « évoluent » pour créer de nouvelles versions.

- La maintenance n'implique normalement **pas de changements majeurs d'architecture**.

- Les changements peuvent corriger de simples erreurs de code, ou des erreurs de design (plus étendus) ; ils s'implémentent en modifiant des composants existants et en ajoutant de nouveaux composants.

### Les 3 types de maintenance

- Type | Description

- **Fault repair** | Corriger les défauts dans la façon dont le système répond à ses exigences. Coût : erreurs de code = relativement peu chères ; erreurs de design = plus chères (réécriture de plusieurs composants) ; erreurs de requirements = les **plus chères** (grand redesign du système).

- **Environmental adaptation** (adapt to a different operating environment) | Nécessaire quand l'environnement change : hardware, système d'exploitation de la plateforme, autre logiciel de support. L'application doit être modifiée pour y faire face.

- **Functionality addition or modification** | Modifier le système pour satisfaire de nouvelles exigences ; l'ampleur des changements est souvent bien supérieure aux autres types.

Répartition de l'effort de maintenance (Figure 9.8) : **Functionality addition or modification 65 %** · Environmental adaptation 18 % · Fault repair 17 %.

## 8. Coûts de maintenance

- Généralement supérieurs aux coûts de développement (**de 2 à 100 fois** selon l'application).

- Affectés par des facteurs techniques **et** non techniques.

- Augmentent à mesure que le logiciel est maintenu : la maintenance corrompt la structure, ce qui rend la maintenance suivante plus difficile.

- Un logiciel vieillissant peut avoir des coûts de support élevés (vieux langages, compilateurs, etc.).

- Figure 9.9 : deux systèmes comparés (barres de coûts de développement et de maintenance en $, 0 à 500) ; pour les deux la maintenance pèse beaucoup, et davantage encore pour le système 2.

**Facteurs de coût** :

- **Team stability** : coûts réduits si les mêmes personnes maintiennent le système pendant un certain temps.

- **Contractual responsibility** : les développeurs peuvent ne pas avoir de responsabilité contractuelle de maintenance, donc aucune incitation à concevoir pour le changement futur.

- **Staff skills** : le personnel de maintenance est souvent inexpérimenté, avec peu de connaissance du domaine.

- **Program age and structure** : en vieillissant, la structure se dégrade et le programme devient plus dur à comprendre et changer.

## 9. Maintenance prediction

- Évaluer quelles parties du système risquent de poser problème et d'avoir des coûts de maintenance élevés.

- L'acceptation d'un changement dépend de la **maintainability** des composants affectés ; implémenter des changements dégrade le système et réduit sa maintainability ; les coûts de maintenance dépendent du nombre de changements, et le coût d'un changement dépend de la maintainability.

- Schéma : trois axes de prédiction. **Predicting maintainability** : quelles parties seront les plus chères à maintenir ? **Predicting system changes** : quelles parties sont les plus susceptibles d'être touchées par des change requests, combien de change requests attendre ? **Predicting maintenance costs** : coût de maintenance sur l'année à venir, coût sur la vie du système.

**Change prediction** : prédire le nombre de changements demande de comprendre les **relations entre un système et son environnement** ; les systèmes tightly coupled exigent des changements à chaque changement d'environnement. Facteurs : nombre et complexité des interfaces du système ; nombre d'exigences intrinsèquement **volatiles** ; les processus business où le système est utilisé.

## 10. System re-engineering

- Beaucoup de systèmes, surtout les **legacy systems**, sont difficiles à comprendre et à changer. Un legacy system est un logiciel et/ou matériel obsolète toujours en usage.

- Re-engineering : restructurer ou réécrire une partie ou la totalité d'un legacy system **sans changer sa fonctionnalité**, pour améliorer structure et compréhensibilité. Applicable quand certains sous-systèmes seulement (pas tous) nécessitent une maintenance fréquente.

- Ajoute de l'effort pour faciliter la maintenance : restructuration et re-documentation ; peut inclure redocumenter, refactorer l'architecture, traduire vers un langage moderne, mettre à jour la structure et les valeurs des données. On évite normalement les changements majeurs d'architecture.

- Avantage | Explication

- **Reduced risk** | Le développement neuf est risqué : problèmes de développement, de staffing, de spécification.

- **Reduced cost** | Le coût du re-engineering est souvent bien inférieur à celui du développement d'un nouveau logiciel.

**Processus de re-engineering** (schéma) : Original program → Source code translation → (Reverse engineering → Program documentation) et (Program structure improvement → Restructured program) → Program modularization → Reengineered program ; Original data + reengineered program → Data reengineering → Reengineered data.

- Activité | Description

- **Source code translation** | Convertir le code vers un nouveau langage.

- **Reverse engineering** | Analyser le programme pour le comprendre et documenter son organisation et sa fonctionnalité ; processus généralement **entièrement automatisé**.

- **Program structure improvement** | Analyser et modifier la structure de contrôle pour la rendre plus lisible ; restructuration **automatique**.

- **Program modularization** | Réorganiser la structure : regrouper les parties liées, supprimer la redondance ; processus **manuel**.

- **Data reengineering** | Changer les données traitées pour refléter les changements du programme : redéfinir les schémas de base et convertir les bases existantes ; nettoyer et restructurer les données.

## 11. Refactoring vs re-engineering

- **Refactoring** = améliorations du programme pour **ralentir la dégradation** due aux changements : modifier le programme pour améliorer sa structure, réduire sa complexité ou le rendre plus compréhensible. C'est de la **preventative maintenance**. On **n'ajoute pas de fonctionnalité** : on se concentre sur l'amélioration.

- Re-engineering | Refactoring

- Intervient **après** qu'un système a été maintenu un certain temps et que les coûts de maintenance augmentent ; on utilise des outils automatisés pour retraiter un legacy system et créer un système plus maintenable. | Processus d'amélioration **continu** pendant tout le développement et l'évolution ; vise à éviter la dégradation de structure et de code qui augmente coûts et difficultés de maintenance.

## 12. Legacy system management

Les organisations dépendant de legacy systems doivent choisir une stratégie :

- **Scrap** complètement le système et modifier les processus business pour qu'il ne soit plus requis ;

- **Continuer à le maintenir** ;

- Le **transformer** par re-engineering pour améliorer sa maintainability ;

- Le **remplacer** par un nouveau système.

Le choix dépend de la **qualité du système** et de sa **valeur business** (Figure 9.13, matrice : axe vertical Business value, axe horizontal System quality).

- Catégorie | Stratégie

- Low quality, low business value | Doivent être **scrapped**.

- Low quality, high business value | Contribution business importante mais coûteux à maintenir : **re-engineer** ou remplacer si un système adapté existe.

- High quality, low business value | Remplacer par du **COTS**, scrapper complètement ou maintenir.

- High quality, high business value | Continuer l'exploitation avec la **maintenance normale**.

## 13. Class discussions (cas pratiques des slides)

App quotidienne (KakaoTalk, banque, eCampus), trois demandes la même semaine : (a) fichiers de plus de 50 MB impossibles à uploader, (b) un nouvel OS mobile sort et l'app plante sur certains téléphones, (c) demande de dark mode. Questions : type de chaque changement (fault repair, platform adaptation, system enhancement) ; lequel traiter en premier si un seul est possible ; l'un d'eux relève-t-il de l'emergency repair process ? Lecture cohérente avec le cours : (a) fault repair, (b) platform adaptation (changement d'environnement aux effets inattendus, candidat à l'urgence), (c) system enhancement. Ce raisonnement est une application du cours, pas une réponse donnée par les slides.
Student portal de 12 ans, développeurs d'origine partis. Course Registration (tous les étudiants l'utilisent, code désordonné, chaque petit changement prend des semaines) ; Grade Entry (utilisé par les professeurs, code propre, fonctionne bien) ; Paper Transcript Requests (presque plus utilisé, code désordonné). Questions : scrap, maintenir ou re-engineer chaque partie ; waitlist = quel type de maintenance, migration vers un nouvel OS = quel type ; comment le refactoring évite-t-il que Course Registration redevienne mauvais. Lecture avec la matrice : Course Registration = low quality / high value → re-engineer ; Grade Entry = high / high → maintenir ; Transcript = low / low → scrap ; waitlist = functionality addition ; nouvel OS = environmental adaptation. Déduit du cours, non donné explicitement par les slides.

## 14. Key points

- Développement et évolution forment un processus intégré et itératif représentable par un modèle en spirale.

- Pour les systèmes custom, les coûts de maintenance dépassent généralement les coûts de développement.

- L'évolution est pilotée par les demandes de changement et inclut change impact analysis, release planning et change implementation.

- Trois types de maintenance : bug fixing, adaptation à un nouvel environnement, implémentation d'exigences nouvelles ou modifiées.

- Le re-engineering restructure et re-documente le logiciel pour le rendre plus facile à comprendre et à changer.

- Le refactoring (changements qui préservent la fonctionnalité) est une forme de preventative maintenance.

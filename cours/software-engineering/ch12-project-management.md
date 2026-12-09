# Software Engineering — Ch12 · Project Management

## 1. Software project management

- S'occupe des activités qui garantissent que le logiciel est livré **à temps**, dans le **calendrier** et conformément aux exigences des organisations qui le développent et l'acquièrent.

- Nécessaire car le développement logiciel est toujours soumis à des **contraintes de budget et de calendrier** fixées par l'organisation qui le développe.

**Success criteria**

- Livrer le logiciel au client au moment convenu.

- Maintenir les coûts globaux dans le budget.

- Livrer un logiciel qui répond aux attentes du client.

- Maintenir une équipe de développement **heureuse et qui fonctionne bien**.

## 2. Software management challenges

- **Le produit est intangible** : un manager de construction navale ou de génie civil voit le produit se construire ; si le calendrier dérape, l'effet est visible (parties de la structure manifestement inachevées). Le logiciel ne se voit ni ne se touche : le manager ne peut pas voir l'avancement en regardant l'artefact.

- **Beaucoup de projets sont « one-off »** : les gros projets diffèrent des précédents ; même un manager expérimenté peut avoir du mal à anticiper les problèmes.

- **Les processus logiciels sont variables et propres à chaque organisation** : on ne peut toujours pas prédire de manière fiable quand un processus mènera à des problèmes de développement.

## 3. Management activities

- Activité | Contenu

- **Project planning** | Planifier, estimer, ordonnancer (scheduling) le développement et affecter les personnes aux tâches ; superviser pour que le travail respecte les standards requis ; suivre l'avancement (à temps et dans le budget).

- **Reporting** | Rendre compte de l'avancement aux clients et aux managers de l'entreprise ; savoir communiquer à tous les niveaux, du détail technique aux synthèses de management.

- **Risk management** | Évaluer les risques pouvant affecter le projet, les surveiller et agir quand des problèmes surviennent.

- **People management** | Choisir les membres de l'équipe et établir des méthodes de travail qui mènent à une équipe performante.

- **Proposal writing** | Première étape possible d'un projet : rédiger une proposition pour obtenir un contrat. Décrit les objectifs et comment le projet sera mené ; inclut en général des estimations de coût et de calendrier et justifie pourquoi le contrat doit aller à cette organisation/équipe. Tâche critique : la survie de nombreuses entreprises dépend d'un nombre suffisant de propositions acceptées.

## 4. Risk management : définitions et catégories

- **Risk management** : identifier les risques et établir des plans pour minimiser leur effet sur le projet.

- Un **risk** est une **probabilité** qu'une circonstance défavorable survienne.

- Un risque peut menacer le projet, le logiciel développé ou l'organisation.

- Catégorie | Affecte

- **Project risks** | le calendrier (schedule) ou les ressources

- **Product risks** | la qualité ou la performance du logiciel développé

- **Business risks** | l'organisation qui développe ou acquiert le logiciel (ex. un concurrent lance un nouveau produit)

**Exemples de risques courants**

- Risk | Affects | Description

- Staff turnover | Project | Du personnel expérimenté quitte le projet avant la fin.

- Management change | Project | Changement de management avec d'autres priorités.

- Hardware unavailability | Project | Le matériel essentiel n'est pas livré à temps.

- Requirements change | Project and product | Plus de changements d'exigences que prévu.

- Specification delays | Project and product | Spécifications d'interfaces essentielles non disponibles à temps.

- Size underestimate | Project and product | La taille du système a été sous-estimée.

- Tool underperformance | Product | Les outils de support ne performent pas comme prévu.

- Technology change | Business | La technologie sous-jacente est supplantée par une nouvelle.

- Product competition | Business | Un produit concurrent est commercialisé avant la fin du système.

## 5. The risk management process (4 étapes)

- **Risk identification** : identifier les risques projet, produit et business.

- **Risk analysis** : évaluer la probabilité (likelihood) et les conséquences.

- **Risk planning** : établir des plans pour éviter ou minimiser les effets.

- **Risk monitoring** : surveiller les risques tout au long du projet.

Le schéma du processus montre ces étapes en boucle : chaque étape produit une liste (risk list, prioritised risk list, risk avoidance and contingency plans, risk assessment), et le monitoring alimente à nouveau l'identification (complément : schéma de Sommerville).

## 6. Risk identification

- Peut être une **activité d'équipe** ou reposer sur l'**expérience** du project manager.

- Une **checklist** de risques courants peut être utilisée. Types de risques :

- Type | Définition (slides) | Exemples

- **Technology** | Dérivent des technologies logicielles ou matérielles utilisées | La base de données ne traite pas autant de transactions/seconde qu'attendu ; les composants réutilisables contiennent des défauts

- **People** | Associés aux personnes de l'équipe | Impossible de recruter le personnel qualifié ; personnel clé malade aux moments critiques ; formation requise indisponible

- **Organizational** | Dérivent de l'environnement organisationnel | Restructuration : un autre management devient responsable ; problèmes financiers de l'organisation réduisent le budget

- **Tools** | (outils de support) | Le code généré par les outils de génération est inefficace ; les outils ne fonctionnent pas ensemble de façon intégrée

- **Requirements** | Slide : dérivent des outils logiciels et logiciels de support (complément : chez Sommerville, ce sont les risques liés aux changements d'exigences du client) | Changements d'exigences impliquant un gros rework de conception ; les clients ne comprennent pas l'impact des changements

- **Estimation** | Dérivent des estimations de management des ressources nécessaires | Temps de développement sous-estimé ; taux de réparation des défauts sous-estimé ; taille du logiciel sous-estimée

## 7. Risk analysis

- Évaluer la **probabilité** et la **gravité** (seriousness) de chaque risque.

- Probabilité : **very low, low, moderate, high, very high** (5 niveaux).

- Conséquences : **catastrophic, serious, tolerable, insignificant** (4 niveaux).

- Risque | Probability | Effects

- Problèmes financiers de l'organisation → réduction du budget | Low | Catastrophic

- Impossible de recruter le personnel avec les compétences requises | High | Catastrophic

- Personnel clé malade aux moments critiques | Moderate | Serious

- Défauts dans les composants réutilisables à réparer avant réutilisation | Moderate | Serious

- Changements d'exigences nécessitant un gros rework de conception | Moderate | Serious

- Restructuration de l'organisation, nouveau management responsable | High | Serious

- La base de données ne traite pas assez de transactions/seconde | Moderate | Serious

- Temps de développement sous-estimé | High | Serious

- Outils logiciels impossibles à intégrer | High | Tolerable

- Clients ne comprennent pas l'impact des changements d'exigences | Moderate | Tolerable

- Formation requise indisponible | Moderate | Tolerable

- Taux de réparation des défauts sous-estimé | Moderate | Tolerable

- Taille du logiciel sous-estimée | High | Tolerable

- Code généré par les outils de génération inefficace | Moderate | Insignificant

**Class discussion** : équipe d'étudiants qui développe « CareerMatchAI », une web app qui recommande jobs/stages à partir de CV, compétences et intérêts, via du machine learning et des offres de plusieurs sources. Exercice : identifier des **Project risks** (management and execution), **Product risks** (technical and quality), **Business risks** (market and strategic).

## 8. Risk planning

On considère chaque risque et on développe une stratégie pour le gérer. Trois types :

- **Avoidance strategies** : la **probabilité** que le risque survienne est réduite.

- **Minimisation strategies** : l'**impact** du risque sur le projet ou le produit est réduit.

- **Contingency plans** : plans pour faire face au risque **s'il survient**.

- Risque | Strategy

- Organizational financial problems | Préparer un briefing pour la direction montrant que le projet contribue de façon très importante aux buts de l'entreprise et pourquoi des coupes budgétaires ne seraient pas rentables.

- Recruitment problems | Alerter le client des difficultés et du risque de retards ; étudier l'achat de composants (buying-in).

- Staff illness | Réorganiser l'équipe pour plus de chevauchement du travail, afin que chacun comprenne le travail des autres.

- Defective components | Remplacer les composants potentiellement défectueux par des composants achetés de fiabilité connue.

- Requirements changes | Établir des informations de **traceability** pour évaluer l'impact des changements ; maximiser l'**information hiding** dans la conception.

- Organizational restructuring | Briefing pour la direction sur la contribution du projet aux buts de l'entreprise.

- Database performance | Étudier l'achat d'une base de données plus performante.

- Underestimated development time | Étudier l'achat de composants ; étudier l'usage d'un **program generator**.

## 9. Risk monitoring

- Évaluer **régulièrement** chaque risque identifié : devient-il plus ou moins probable ?

- Évaluer aussi si ses **effets** ont changé.

- Chaque risque clé doit être discuté aux **management progress meetings**.

- Risk type | Potential indicators

- Technology | Livraison tardive du matériel ou du logiciel de support ; nombreux problèmes technologiques signalés

- People | Mauvais moral ; mauvaises relations dans l'équipe ; fort staff turnover

- Organizational | Rumeurs (organizational gossip) ; manque d'action de la direction

- Tools | Réticence à utiliser les outils ; plaintes sur les outils GitHub ; demandes de postes plus puissants

- Requirements | Nombreuses demandes de changement ; plaintes des clients

- Estimation | Échec à tenir le calendrier convenu ; défauts signalés non résolus

## 10. Managing people

- Les personnes sont les **actifs les plus importants** d'une organisation.

- Les tâches d'un manager sont essentiellement orientées vers les personnes ; sans compréhension des gens, le management échoue.

- Une mauvaise gestion des personnes contribue fortement à l'échec des projets.

**People management factors (4)**

- **Consistency** : traiter tous les membres de façon comparable, sans favoris ni discrimination.

- **Respect** : respecter les différences de compétences.

- **Inclusion** : impliquer tous les membres et prendre en compte les avis.

- **Honesty** : toujours être honnête sur ce qui va bien ou mal.

## 11. Motivating people

- Rôle important du manager : **motiver**. Motivation = organiser le travail et l'environnement pour encourager un travail efficace.

- Sans motivation : peu d'intérêt, travail lent, plus d'erreurs, pas de contribution aux objectifs plus larges.

- Types de motivation fondés sur : **basic needs** (nourriture, sommeil), **personal needs** (respect, estime de soi), **social needs** (être accepté dans un groupe).

- Le schéma « Human needs hierarchy » (hiérarchie de Maslow, complément) : physiological, safety, social, esteem, self-realization.

**Need satisfaction** : dans les groupes de développement, les besoins physiologiques et de sécurité ne sont pas un problème.

- Need | Actions

- **Social** | Fournir des lieux communs ; permettre la communication informelle (ex. réseaux sociaux)

- **Esteem** | Besoin de se sentir respecté ; reconnaissance des réalisations ; récompenses appropriées

- **Self-realization** | Développement personnel ; formation (training) ; responsabilité

**Individual motivation (Alice et Dorothy)** : Alice, project manager dans une entreprise de systèmes d'alarme, dirige 6 développeurs sur des produits d'assistive technology (messagerie peer-to-peer via télévisions numériques reliées au réseau d'alarme). Dorothy, experte en hardware design, arrive en retard, la qualité de son travail baisse et elle communique moins. Alice en parle informellement à l'équipe puis à Dorothy : celle-ci a perdu l'intérêt car elle ne peut pas développer ses compétences de hardware interfacing (elle travaille comme programmeuse Java), craint de ne pas retrouver de poste en hardware après le projet et minimise les conversations pour ne pas troubler l'équipe. C'est un problème de self-realization.

## 12. Personality types

- La personnalité influence la motivation ; la hiérarchie des besoins est une sur-simplification. On tient compte de 3 types :

- Type | Motivation

- **Task-oriented** | Le travail lui-même ; défi intellectuel du développement logiciel

- **Self-oriented** | Le travail est un moyen d'atteindre des buts individuels (s'enrichir, jouer au tennis, voyager) ; personnes orientées carrière (career-progressive)

- **Interaction-oriented** | La présence et les actions des collègues ; les gens vont travailler parce qu'ils aiment y aller

**Motivation balance** : les motivations individuelles combinent des éléments de chaque classe ; l'équilibre change avec les circonstances personnelles et les événements externes ; les gens sont aussi motivés par l'appartenance à un groupe et à une culture (par les personnes avec qui ils travaillent).

## 13. Teamwork

- La plupart du software engineering est une **activité de groupe** : les calendriers des projets non triviaux empêchent qu'une personne seule les termine.

- Un bon groupe est **cohésif** et a un **team spirit** : motivé par le succès du groupe et par ses propres buts.

- L'**interaction de groupe** est un déterminant clé de la performance.

- La flexibilité de composition est limitée : les managers font au mieux avec les personnes disponibles.

**Group cohesiveness** : dans un groupe cohésif, les membres considèrent le groupe plus important que tout individu. Avantages :

- Des **standards de qualité** de groupe peuvent être développés par les membres.

- Les membres apprennent les uns des autres et connaissent le travail des autres ; les inhibitions dues à l'ignorance diminuent.

- **Knowledge is shared** : la continuité est maintenue si un membre part.

- **Refactoring** et amélioration continue sont encouragés : le groupe corrige collectivement les problèmes, quel que soit l'auteur de la conception ou du programme.

**Team spirit (Alice)** : implique tous les membres dans la spécification et la conception (discussion avec des parents âgés, invités à rencontrer l'équipe) ; déjeuners mensuels informels (infos de l'organisation, résumé du travail de chacun, discussion d'un thème général) ; « away day » tous les quelques mois : 2 jours de « technology updating », chaque membre présente une technologie, hors site, avec beaucoup de temps de discussion et d'interaction sociale.

## 14. Effectiveness of a team et selecting members

L'efficacité d'une équipe dépend de 3 facteurs :

- **The people in the group** : il faut un mélange de personnes (négocier avec les clients, programmer, tester, documenter).

- **The group organization** : organisé pour que chacun contribue au mieux et que les tâches soient accomplies comme prévu.

- **Technical and managerial communications** : bonne communication au sein du groupe et avec les autres stakeholders.

- Le travail du manager/team leader : créer un groupe cohésif avec le bon équilibre de compétences techniques et de personnalités, et l'organiser pour qu'il travaille efficacement.

- **Assembling a team** : pas toujours possible de recruter les personnes idéales : budget insuffisant pour du personnel très payé ; personnel expérimenté indisponible ; l'organisation veut développer les compétences de ses employés sur le projet. Le manager travaille dans ces contraintes, surtout en cas de pénurie.

## 15. Group composition

- Un groupe où tous partagent la même motivation est problématique :

- **Task-oriented** : chacun veut faire sa propre chose ;

- **Self-oriented** : chacun veut être le chef ;

- **Interaction-oriented** : trop de bavardage, pas assez de travail.

- Un groupe efficace a un **équilibre** de tous les types ; difficile car les software engineers sont souvent task-oriented.

- Les personnes interaction-oriented sont très importantes : elles détectent et désamorcent les tensions.

**Group composition (Alice)** : Alice (self-oriented : veut être remarquée et promue) cherche 1 ou 2 interaction-oriented et des task-oriented. Évaluation finale : Alice self-oriented ; Brian task-oriented ; Bob task-oriented ; Carol interaction-oriented ; Dorothy self-oriented ; Ed interaction-oriented ; Fred task-oriented.

## 16. Group organization

L'organisation influence les décisions, les échanges d'information et les interactions avec les stakeholders externes. Questions clés :

- Le project manager doit-il être le technical leader du groupe ?

- Qui participe aux décisions techniques critiques, et comment sont-elles prises ?

- Comment gérer les interactions avec les stakeholders externes et la direction ?

- Comment intégrer des personnes **non co-located** ?

- Comment partager la connaissance dans le groupe ?

- Les petits groupes sont en général organisés **informellement**, sans structure rigide.

- Pour les gros projets : structure **hiérarchique**, avec des groupes responsables de sous-projets.

- **Agile development** repose toujours sur un groupe informel, car une structure formelle inhibe l'échange d'information.

**Informal groups**

- Le groupe agit comme un tout et arrive à un **consensus** sur les décisions qui affectent le système.

- Le group leader est l'**interface externe** du groupe mais n'alloue pas de tâches spécifiques.

- Le travail est discuté collectivement ; les tâches sont allouées selon **aptitude et expérience**.

- Réussit quand tous les membres sont **expérimentés et compétents**.

## 17. Group communications

- Une bonne communication est essentielle : il faut échanger sur le statut du travail, les décisions de conception et les changements de décisions antérieures.

- Elle renforce aussi la cohésion en favorisant la compréhension.

- Facteur | Effet sur la communication

- **Group size** | Plus le groupe est grand, plus il est difficile de communiquer avec les autres membres

- **Group structure** | Meilleure dans les groupes à structure informelle que hiérarchique

- **Group composition** | Meilleure avec des types de personnalité différents et des groupes mixtes plutôt que d'un seul sexe

- **Physical work environment** | Une bonne organisation du lieu de travail encourage la communication

**Class discussion (robot autonome avec ML)** : Aarav (task-oriented, veut des modules à temps, trop de réunions le frustrent), Bella (self-oriented, veut de la reconnaissance), Chris (interaction-oriented, se sent exclu des décisions). Question : comment motiver chacun et préserver l'harmonie et l'avancement ? Pistes cohérentes avec le cours : peu de réunions focalisées et autonomie de tâche pour Aarav ; reconnaissance visible pour Bella ; l'impliquer dans les décisions pour Chris.

## 18. Key points

- Les gens sont motivés par l'interaction avec les autres, la reconnaissance du management et des pairs, et les opportunités de développement personnel.

- Les groupes de développement doivent être **assez petits et cohésifs**. Facteurs clés d'efficacité : les personnes, l'organisation, la communication.

- La communication dépend du statut des membres, de la taille, de la composition par sexe, des personnalités et des canaux disponibles.

# Software Engineering — Ch10 · Software Reuse

## 1. Software reuse : principe

- Dans la plupart des disciplines d'ingénierie, on conçoit les systèmes en **composant des composants existants** déjà utilisés dans d'autres systèmes.

- Le software engineering s'est longtemps concentré sur le développement original ; on reconnaît maintenant que, pour avoir de meilleurs logiciels, plus vite et à moindre coût, il faut un processus de conception fondé sur un **reuse systématique**.

- Il y a eu un **basculement majeur** vers le reuse-based development ces dernières années.

**Reuse-based software engineering : 3 niveaux**

- **Application system reuse** : l'application entière est réutilisée, soit sans modification dans d'autres systèmes (**COTS reuse**), soit en développant des **application families**.

- **Component reuse** : des composants d'une application, des sous-systèmes jusqu'aux objets seuls.

- **Object and function reuse** : composants logiciels qui implémentent un seul objet ou une seule fonction bien définie.

## 2. Benefits of software reuse

- Benefit | Explication

- **Increased dependability** | Le logiciel réutilisé, testé dans des systèmes en fonctionnement, est plus fiable que du neuf : ses fautes de conception et d'implémentation ont été trouvées et corrigées.

- **Reduced process risk** | Le coût d'un logiciel existant est déjà connu, alors que le coût de développement est toujours une question de jugement. Réduit la marge d'erreur de l'estimation des coûts (important pour le project management), surtout pour de gros composants comme des sous-systèmes.

- **Effective use of specialists** | Au lieu de refaire le même travail, les spécialistes d'application développent un logiciel réutilisable qui encapsule leur savoir.

- **Standards compliance** | Certains standards (ex. interface utilisateur) s'implémentent comme composants réutilisables : si les menus sont des composants réutilisables, toutes les applications présentent les mêmes formats de menus. Une interface familière augmente la dependability : moins d'erreurs des utilisateurs.

- **Accelerated development** | Mettre un système sur le marché au plus tôt est souvent plus important que le coût total. Le reuse accélère la production car le temps de développement et de validation peut diminuer.

## 3. Problems with reuse

- Problem | Explication

- **Increased maintenance costs** | Si le code source du système/composant réutilisé n'est pas disponible, la maintenance peut coûter plus cher : les éléments réutilisés deviennent de plus en plus incompatibles avec les changements du système.

- **Lack of tool support** | Certains outils ne supportent pas le développement avec reuse ; difficile voire impossible de les intégrer à une component library ; le processus qu'ils supposent peut ignorer le reuse. Surtout vrai pour les outils d'**embedded systems engineering**, moins pour les outils orientés objet.

- **Not-invented-here syndrome** | Certains ingénieurs préfèrent réécrire les composants, croyant pouvoir mieux faire. En partie une question de confiance, en partie parce qu'écrire du logiciel original paraît plus stimulant que réutiliser celui des autres.

- **Creating, maintaining, and using a component library** | Remplir une component library et s'assurer que les développeurs l'utilisent peut coûter cher. Les processus de développement doivent être adaptés pour que la bibliothèque soit utilisée.

- **Finding, understanding, and adapting reusable components** | Il faut découvrir les composants dans la bibliothèque, les comprendre et parfois les adapter. Les ingénieurs doivent être raisonnablement sûrs de trouver un composant avant d'inclure la recherche dans leur processus normal.

## 4. The reuse landscape

- Le reuse ne se limite pas aux composants système : il existe de nombreuses approches.

- Le reuse est possible à tous les niveaux, des **fonctions simples** aux **systèmes d'application complets**.

- Le **reuse landscape** couvre l'éventail des techniques de reuse possibles (schéma des slides).

- **Product Line** (slide du cours 2) : créer une collection de systèmes logiciels similaires à partir d'un ensemble partagé d'assets logiciels, avec un moyen de production commun.

**Approaches that support software reuse**

- Approach | Description

- Architectural patterns | Architectures logicielles standard supportant des types courants d'applications, utilisées comme base des applications.

- Design patterns | Abstractions génériques présentes dans plusieurs applications, représentées par des objets abstraits et concrets et leurs interactions.

- Component-based development | Systèmes développés en intégrant des composants (collections d'objets) conformes à des standards de component model.

- Application frameworks | Collections de classes abstraites et concrètes adaptées et étendues pour créer des applications.

- Legacy system wrapping | Les legacy systems sont « enveloppés » (wrapped) : on définit un ensemble d'interfaces et on y accède via ces interfaces.

- Service-oriented systems | Systèmes développés en reliant des services partagés, éventuellement fournis par l'extérieur.

- Software product lines | Un type d'application est généralisé autour d'une architecture commune pour être adapté à différents clients.

- COTS product reuse | Systèmes développés en configurant et en intégrant des systèmes d'application existants.

- ERP systems | Systèmes à grande échelle qui encapsulent fonctionnalités et règles métier génériques, configurés pour une organisation.

- Configurable vertical applications | Systèmes génériques conçus pour être configurés selon les besoins de clients spécifiques.

- Program libraries | Bibliothèques de classes et de fonctions implémentant des abstractions courantes.

- Model-driven engineering | Logiciel représenté par des modèles de domaine et des modèles indépendants de l'implémentation ; le code est généré à partir de ces modèles.

- Program generators | Un générateur embarque la connaissance d'un type d'application et génère des systèmes de ce domaine à partir d'un modèle fourni par l'utilisateur.

- Aspect-oriented software development | Des composants partagés sont « tissés » (woven) dans l'application à différents endroits à la compilation.

## 5. Reuse planning factors

- Le calendrier (**development schedule**) du logiciel.

- La **durée de vie** attendue du logiciel (expected software lifetime).

- Le background, les compétences et l'expérience de l'équipe de développement.

- La **criticité** du logiciel et ses exigences non-fonctionnelles.

- Le domaine d'application (application domain).

- La plateforme d'exécution (execution platform).

## 6. Application frameworks

- Un framework est un outil qui fournit des composants ou solutions prêts à l'emploi, personnalisés pour accélérer le développement. Ex. **Django, Spring Boot, Swing**.

- Entités réutilisables de taille moyenne à grande : **entre le system reuse et le component reuse**.

- C'est une conception de sous-système faite d'un ensemble de **classes abstraites et concrètes** et des interfaces entre elles.

- Le sous-système est implémenté en **ajoutant des composants** pour remplir des parties de la conception et en **instanciant les classes abstraites** du framework.

**Framework classes (3 classes)**

- **System infrastructure frameworks** : développement d'infrastructures système (communications, user interfaces, compilers).

- **Middleware integration frameworks** : standards et classes qui supportent la communication entre composants et l'échange d'information.

- **Enterprise application frameworks** : applications de types spécifiques (télécommunications, systèmes financiers). Ex. Flutter, React (selon les slides).

**Web application frameworks (WAF)**

- Supportent la construction de **sites web dynamiques** comme front-end d'applications web ; disponibles pour tous les langages web courants.

- Exemples : **Spring** (Java), **Django** (Python), **ASP.NET** (C#), **Ruby on Rails** (Ruby).

- WAF feature | Contenu

- Security | Classes pour l'authentification (login) et le contrôle d'accès.

- Dynamic web pages | Classes pour définir des templates de pages et les remplir dynamiquement depuis la base de données.

- Database support | Classes offrant une interface abstraite à différentes bases de données.

- Session management | Classes pour créer et gérer des sessions (ensemble d'interactions d'un utilisateur avec le système).

- User interaction | Support d'**AJAX** (Asynchronous Javascript and XML) : technique pour créer des pages web rapides et dynamiques, plus interactives.

**Extending frameworks**

- Les frameworks sont génériques et fournissent une **skeleton architecture** ; on les étend pour créer une application ou un sous-système plus spécifique.

- Étendre = (1) ajouter des **classes concrètes** qui héritent des opérations des classes abstraites du framework ; (2) ajouter des **méthodes appelées en réponse à des événements** reconnus par le framework.

- **Problème** : la complexité des frameworks ; il faut longtemps pour les utiliser efficacement.

## 7. Software product lines

- Software product lines ou **application families** : applications à fonctionnalité générique, adaptées et configurées pour un contexte précis.

- Ensemble d'applications avec une **architecture commune** et des **composants partagés**, chaque application étant spécialisée selon ses exigences. Ex. une product line pour une famille d'imprimantes (printers).

**Adaptation** peut impliquer :

- configuration de composants et du système ;

- ajout de nouveaux composants ;

- sélection dans une bibliothèque de composants existants ;

- modification de composants pour de nouvelles exigences.

- Product line specialisation | Versions créées pour…

- **Platform** specialization | différentes plateformes

- **Environment** specialization | différents environnements d'exploitation (ex. différents types d'équipement de communication)

- **Functional** specialization | des clients avec des exigences différentes

- **Process** specialization | différents processus métier

**Product line architectures**

- L'architecture doit **séparer les sous-systèmes** et permettre leur modification.

- La famille d'applications appartient à la même organisation. Pour une nouvelle application, le point de départ est souvent le **membre de la famille le plus proche**, pas l'application cœur générique.

**Vehicle dispatching** : exemple d'architecture de **resource management** ; objectif = allouer des ressources (véhicules) pour traiter des incidents. Composants par niveau : **UI** = affichage opérateur et communications ; **I/O management** = authentification, reporting, route planning ; **resource management** = localisation et dispatch des véhicules, statut des véhicules, incident logging ; **database** = équipements, véhicules et cartes (maps).
**Product instance development** (processus en 5 étapes)

- **Elicit stakeholder requirements** : utiliser un membre existant de la famille comme prototype.

- **Choose closest-fit family member** : trouver celui qui répond le mieux aux exigences.

- **Re-negotiate requirements** : adapter les exigences aux capacités du logiciel.

- **Adapt existing system** : développer de nouveaux modules et modifier pour ce membre.

- **Deliver new family member** : documenter les features clés pour le développement de membres futurs.

**Application frameworks vs product lines**

- Application frameworks | Product lines

- Reposent sur des features orientées objet comme le **polymorphism** pour implémenter les extensions | Pas forcément orientées objet (ex. logiciel embarqué d'un téléphone mobile)

- Support **technique** plutôt que spécifique au domaine | Embarquent des informations de **domaine et de plateforme**

-  | Contrôlent souvent des applications pour équipements ; famille d'applications généralement détenue par la même organisation

## 8. COTS product reuse

- **COTS** (commercial-off-the-shelf) : système logiciel qui peut être adapté à différents clients **sans changer le code source**.

- Features génériques, donc utilisables/réutilisables dans différents environnements.

- Adaptation par des **mécanismes de configuration intégrés** qui ajustent la fonctionnalité aux besoins du client. Ex. dans un système de dossiers patients d'hôpital, des formulaires d'entrée et rapports de sortie distincts selon le type de patient.

- Exemple des slides : COTS reuse dans l'iPhone (schéma).

**Benefits of COTS reuse**

- Déploiement plus rapide d'un système fiable.

- On voit les fonctionnalités fournies, donc plus facile de juger l'adéquation.

- Certains risques de développement sont évités (mais l'approche a ses propres risques).

- L'entreprise se concentre sur son **core activity** sans consacrer beaucoup de ressources au développement IT.

- Les mises à jour technologiques peuvent être simplifiées : elles sont la responsabilité du **vendor**, pas du client.

**Problems of COTS reuse**

- Les exigences doivent être adaptées à la fonctionnalité et au mode de fonctionnement du produit COTS.

- Le produit peut reposer sur des hypothèses pratiquement impossibles à changer : le client doit adapter son **business**.

- Choisir le bon COTS est difficile, surtout que beaucoup sont mal documentés.

- Possible manque d'expertise locale pour supporter le développement.

- Le **vendor contrôle le support et l'évolution** du système.

## 9. COTS-solution vs COTS-integrated systems

- **COTS-solution** : application générique d'**un seul vendor**, configurée selon les exigences du client. Ex. système pour dentistes : rendez-vous, dossiers dentaires, rappel des patients. Les COTS-solutions spécifiques à un domaine (ex. document management, fonction métier) fournissent une fonctionnalité utile à de nombreux utilisateurs.

- **COTS-integrated** : intégration de **deux COTS ou plus** (éventuellement de vendors différents). Utile quand aucun COTS unique ne répond à tous les besoins, ou pour intégrer un nouveau COTS à des systèmes déjà utilisés.

- COTS-solution systems | COTS-integrated systems

- Un seul produit fournit la fonctionnalité requise | Plusieurs produits hétérogènes intégrés pour une fonctionnalité sur mesure

- Solution générique, processus standardisés | Solutions flexibles pour les processus du client

- Effort sur la **configuration** | Effort sur l'**intégration**

- Le **vendor** est responsable de la maintenance | Le **system owner** est responsable de la maintenance

- Le vendor fournit la plateforme | Le system owner fournit la plateforme

**COTS system integration problems**

- **Lack of control over functionality and performance** : les COTS peuvent être moins efficaces qu'ils n'en ont l'air.

- **Problems with inter-operability** : hypothèses différentes entre COTS, intégration difficile.

- **No control over system evolution** : les vendors, pas les utilisateurs, contrôlent l'évolution.

- **Support from COTS vendors** : pas forcément de support sur toute la durée de vie du produit.

## 10. ERP systems

- **Enterprise Resource Planning** : exemple de COTS reuse à grande échelle ; système générique supportant des processus métier courants (commandes et facturation/invoicing, manufacturing…).

- Très utilisés dans les grandes entreprises : probablement la forme la plus courante de software reuse.

- Le cœur générique est adapté en **incluant des modules** et en **incorporant la connaissance des processus et règles métier**.

- Le schéma d'architecture ERP inclut un module CRM (**Customer Relationship Management** : outil, stratégie ou processus qui aide à organiser et accéder aux données clients).

**ERP architecture : 4 éléments**

- Un nombre de **modules** supportant différentes fonctions métier.

- Un ensemble défini de **business processes** associés à chaque module.

- Une **common database** qui maintient l'information sur toutes les fonctions métier liées.

- Un ensemble de **business rules** qui s'appliquent à toutes les données de la base.

## 11. Class discussions et exercices (slides)

- **Software reuse et AI** : comment les outils d'IA aident à trouver, comprendre, générer, adapter, tester et réutiliser des composants existants au lieu de tout développer from scratch.

- **University event management system** (inscription, scheduling, notifications) : choisir des sous-systèmes réutilisables en COTS : payment processing, email notification, authentication, scheduling/calendar, analytics.

- **Configuration d'une application desktop** (ex. Microsoft Word, LibreOffice Writer) : lister les options de configuration, expliquer comment elles servent différents utilisateurs, identifier les difficultés de configuration ; la configuration supporte le reuse en laissant une application servir différents usages sans développer de logiciel séparé.

## 12. Key points

- La plupart des nouveaux systèmes d'affaires sont développés en réutilisant savoir et code de systèmes précédents.

- Reuse possible de classes/méthodes de bibliothèques jusqu'aux systèmes d'application complets.

- Avantages : **coûts réduits, développement plus rapide, risques réduits**, dependability accrue ; spécialistes mieux utilisés en se concentrant sur la conception de composants réutilisables.

- Application frameworks : collections d'objets concrets et abstraits conçus pour le reuse par spécialisation et ajout de nouveaux objets ; incorporent souvent de bonnes pratiques via les design patterns.

- Software product lines : applications liées développées à partir d'une base commune, adaptée aux exigences de fonctionnalité, de plateforme cible ou de configuration opérationnelle.

- COTS reuse : systèmes à grande échelle ; peuvent réduire radicalement coûts et délais ; un COTS configuré, ou deux COTS ou plus intégrés.

- ERP : on crée une instance en configurant un système générique avec les processus et règles de l'entreprise.

- Problèmes COTS : manque de contrôle sur fonctionnalité/performance et sur l'évolution, besoin de support des vendors, difficultés d'inter-opérabilité.

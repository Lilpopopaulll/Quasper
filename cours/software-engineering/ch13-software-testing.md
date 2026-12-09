# Software Engineering — Ch13 · Software Testing

## 1. Principes et objectifs du testing

**Principe** : retirer autant de défauts que possible avant les tests, car le potentiel d'amélioration de la qualité par le testing est limité.

- Le testing vise à montrer qu'un programme fait ce pour quoi il est conçu et à découvrir ses défauts avant sa mise en service.

- On **exécute** le programme avec des **données artificielles** ; on vérifie les résultats : erreurs, anomalies, ou informations sur les attributs non-fonctionnels.

- Le testing peut révéler la **présence** d'erreurs, **PAS leur absence**.

- Le testing fait partie du processus plus général de **verification & validation (V&V)**, qui inclut aussi les techniques de validation statiques.

**Deux objectifs** :

- **Démontrer** au développeur et au client que le logiciel respecte ses exigences. Logiciel sur mesure (custom) : au moins **un test par exigence** du document de requirements. Produit générique : des tests pour **toutes les features** + leurs combinaisons incluses dans la release.

- **Découvrir** les situations où le comportement est incorrect, indésirable ou non conforme à la spécification. Le defect testing traque : crashs système, interactions indésirables avec d'autres systèmes, calculs incorrects, corruption de données.

## 2. Validation testing vs defect testing

-  | Validation testing | Defect testing

- Issu de | 1er objectif (démontrer) | 2e objectif (découvrir)

- But | Montrer au développeur et au client que le logiciel respecte ses exigences | Découvrir des fautes où le comportement est incorrect ou non conforme à la spécification

- Cas de test | Reflètent l'usage attendu du système | Conçus pour exposer des défauts ; peuvent être volontairement obscurs, sans refléter l'usage normal

- Test réussi | Le système fonctionne comme prévu | Un test qui fait **échouer** le système et expose donc un défaut

## 3. Test data, test cases, modèle entrée-sortie

- **Test data** : entrées conçues pour tester le système.

- **Test cases** : entrées pour tester le système **et** sorties prévues si le système respecte sa spécification.

**Modèle input-output** (schéma) : un ensemble « Input test data » entre dans le System ; il contient un sous-ensemble Ie = entrées provoquant un comportement anormal. En sortie, « Output test results » contient un sous-ensemble Oe = sorties qui révèlent la présence de défauts.

**Modèle du processus de test** (schéma) : Design test cases → (test cases) → Prepare test data → (test data) → Run program with test data → (test results) → Compare results to test cases → (test reports). Les test cases sont aussi réutilisés à l'étape de comparaison.

## 4. Black box vs white box

-  | Black box | White box

- Connaissance | Aucune connaissance de l'organisation interne | Connaissance de l'organisation interne ; peut avoir un « fault model »

- Principe | On n'accède qu'aux entrées et sorties : on change les entrées et on observe les sorties | Tests ciblant des nœuds internes précis pour vérifier qu'ils fonctionnent comme attendu ; révèlent des erreurs physiques ou logiques

- Base | La **spécification** (schéma : Specification → Program) | Le **programme** lui-même

- Valeurs | Typical, boundary, extreme, invalid | Path, loop, condition, mémoire, performance

- Qui | L'équipe de test | Les développeurs

**Types de white box testing** : Path testing, Loop testing, Condition testing, Testing based on the memory perspective, Test performance of the program.

- **Path testing** : on écrit les flow graphs et on teste tous les chemins indépendants. Le schéma montre un arbre d'appels : Main() → Function A et B ; A → C et D ; D → E et F ; F → H et I ; B → G.

- **Workflow développeur / testeurs** : le développeur fait du white box (teste chaque ligne de code) puis envoie l'application à l'équipe de test, qui fait du black box, vérifie l'application par rapport aux exigences, identifie les bugs et les renvoie au développeur. Le développeur corrige (le bug est supprimé et la feature fonctionne), refait **un tour de white box** et renvoie à l'équipe de test.

Class discussion « Student Grade Management System » : 3 notes entre 0 et 100, total, moyenne = total / 3, grade final. TC1 : 95, 92, 93 → moyenne 93,33, grade A ; TC2 : 85, 82, 83 → 83,33, B ; TC3 : 65, 62, 63 → 63,33, D. Exercice : au moins 6 cas de test avec valeurs typical, boundary (0 et 100), invalid (hors de 0-100) et explication de la méthode. (Le barème exact des grades est sur une image non lisible.)

## 5. Verification vs validation, confiance V&V

- Verification | Validation

- « Are we building the product **right**? » Le logiciel doit être conforme à sa spécification. | « Are we building the **right** product? » Le logiciel doit faire ce que l'utilisateur veut vraiment.

Le but de V&V est d'établir la confiance que le système est « **fit for purpose** ». Le niveau de confiance dépend de :

- **Software purpose** : à quel point le logiciel est critique pour l'organisation.

- **User expectations** : les utilisateurs peuvent avoir de faibles attentes pour certains logiciels.

- **Marketing environment** : arriver tôt sur le marché peut compter plus que trouver les défauts.

## 6. Inspections vs testing

- **Inspections** = analyse de la représentation statique du système pour trouver des problèmes (**static verification**) ; peuvent être complétées par des outils d'analyse de documents et de code.

- **Testing** = exécuter et observer le comportement du produit (**dynamic verification**) : le système est exécuté avec des test data.

- Les inspections s'appliquent à toute représentation du système : requirements specification, software architecture, UML design models, database schemas, program, configuration data, test data. Le testing s'applique au programme et au system prototype (schéma).

- Des personnes examinent la représentation source pour y trouver anomalies et défauts ; pas besoin d'exécuter le système, donc possible **avant l'implémentation** ; efficace pour découvrir des erreurs.

**Avantages des inspections** :

- Pendant les tests, une erreur peut en **masquer** d'autres ; l'inspection étant statique, pas de souci d'interactions entre erreurs.

- Les versions **incomplètes** peuvent être inspectées sans coût supplémentaire (sinon il faut développer des test harnesses spécialisés).

- Elles évaluent aussi des attributs de qualité plus larges : conformité aux standards, portabilité, maintainability.

Inspections et testing sont **complémentaires**, pas opposés ; les deux doivent être utilisés dans le V&V. Les inspections vérifient la conformité à une spécification mais **pas** aux vrais besoins du client, et ne peuvent pas vérifier les caractéristiques non-fonctionnelles (performance, usability...).

## 7. Les trois étapes du testing

- **Development testing** : le système est testé pendant son développement pour trouver bugs et défauts, par l'équipe de développement.

- **Release testing** : une équipe de test séparée teste une version complète avant sa livraison aux utilisateurs.

- **User testing** : des utilisateurs ou utilisateurs potentiels testent le système dans leur propre environnement.

## 8. Development testing (3 niveaux)

- Niveau | Ce qu'on teste | Focus

- **Unit testing** | Unités ou classes individuelles | La fonctionnalité des objets ou méthodes

- **Component testing** | Plusieurs unités intégrées en composants composites | Les **interfaces** du composant

- **System testing** | Certains ou tous les composants intégrés, système testé dans son ensemble | Les **interactions** entre composants

## 9. Unit testing

- Test de composants individuels **en isolation** ; c'est un processus de **defect testing**.

- Une unité peut être : une fonction ou méthode, une classe d'objets avec plusieurs attributs et méthodes, ou un composant composite avec des interfaces définies.

## 10. Component testing et interface testing

- Les composants sont souvent **composites** (plusieurs objets en interaction) ; exemple des slides : le composant « reconfiguration » de la weather station.

- On accède à leurs fonctions via l'**interface** définie du composant : le test doit montrer que l'interface se comporte selon sa spécification. On suppose les unit tests des objets internes déjà faits.

- Schéma : les composants A, B, C sont intégrés en un sous-système ; les test cases sont appliqués à l'interface du composant composite, pas à A, B, C individuellement.

- **Objectif** : détecter les fautes dues à des erreurs d'interface ou à des hypothèses invalides sur les interfaces.

**Types d'interfaces** :

- **Parameter interfaces** : données passées d'une méthode/procédure à une autre.

- **Shared memory interfaces** : un bloc de mémoire partagé entre procédures ou fonctions.

- **Procedural interfaces** : un sous-système encapsule un ensemble de procédures appelées par d'autres sous-systèmes.

- **Message passing interfaces** : des sous-systèmes demandent des services à d'autres sous-systèmes.

Parameter interface : int large (int a, int b) return (a>b?a:b). Comment tester : paramètres valides (la slide écrit « 5, 10 → should return 50 », ce qui est incohérent avec le code qui renvoie le maximum, donc 10) ; types invalides (strings, None) ; valeurs limites (0, nombres négatifs) ; vérifier que l'ordre des paramètres compte et que les erreurs sont gérées.
**Interface errors** :

- **Interface misuse** : le composant appelant se trompe dans l'usage de l'interface (ex. paramètres dans le mauvais ordre).

- **Interface misunderstanding** : l'appelant embarque des hypothèses incorrectes sur le comportement du composant appelé.

- **Timing errors** : appelé et appelant tournent à des vitesses différentes et on accède à des informations périmées.

**Interface testing guidelines** :

- Paramètres d'une procédure appelée aux **extrémités** de leurs plages.

- Toujours tester les paramètres pointeurs avec des **null pointers**.

- Concevoir des tests qui font **échouer** le composant.

- Utiliser le **stress testing** dans les systèmes à message passing.

- Dans les systèmes à shared memory, **varier l'ordre d'activation** des composants.

## 11. System testing et use-case testing

- On intègre les composants pour créer une version du système, puis on teste le système intégré ; le focus est sur les **interactions entre composants**.

- Vérifie que les composants sont compatibles, interagissent correctement et transfèrent les bonnes données au bon moment à travers leurs interfaces ; teste le **emergent behaviour**.

- Des composants réutilisables développés séparément et des systèmes off-the-shelf peuvent être intégrés aux nouveaux composants ; des composants de différents membres ou sous-équipes sont intégrés à ce stade. Le system testing est un processus **collectif** ; dans certaines entreprises, une équipe de test séparée sans designers ni programmeurs.

- **Use-case testing** : les use cases servent de base au system testing ; chaque use case implique plusieurs composants, donc le tester force ces interactions. Les **sequence diagrams** du use case documentent composants et interactions testés, et montrent les entrées requises et les sorties produites.

Sequence chart « Collect weather data » : Weather Information System → SatComms : request(report), acknowledge ; SatComms → WeatherStation : reportWeather(), acknowledge ; WeatherStation → Commslink : get(summary) ; Commslink → WeatherData : summarise() ; puis send(Report), acknowledge ; reply(report), acknowledge. Une requête de report doit avoir un acknowledgment, un report doit être renvoyé ; on crée des données résumées pour vérifier que le report est bien organisé.
Class discussion « University Course Registration System » (modules : Login, Course, Registration, Database, Capacity, Student Dashboard). Cas : 1. Login valide (login + database) ; 2. Mauvais mot de passe (authentification + gestion d'erreur) ; 3. Inscription à un cours disponible (course, registration, capacity, database) ; 4. Cours complet (registration + capacity) ; 5. Cours déjà inscrit (registration + vérification de doublon) ; 6. Voir ses cours (database + dashboard) ; 7. Abandon d'un cours (registration, database, mise à jour de capacity) ; 8. Inscription après abandon (interaction drop, capacity, registration). Exercice : écrire 10 test cases d'interaction entre modules.

## 12. Test-driven development (TDD)

- Approche où on **entrelace** testing et développement du code. Les tests sont écrits **avant** le code et « passer » les tests est le moteur critique du développement.

- Code développé de façon incrémentale avec un test par incrément ; on ne passe pas au suivant tant que le code ne passe pas son test.

- Introduit avec les méthodes agiles comme **Extreme Programming**, mais utilisable aussi dans les processus plan-driven.

**Processus (5 étapes)** :

- Identifier l'incrément de fonctionnalité requis (petit, quelques lignes de code).

- Écrire un test pour cette fonctionnalité, implémenté comme test **automatisé**.

- Lancer le test avec tous les autres tests existants ; au départ le nouveau test **échoue** (fonctionnalité pas encore implémentée).

- Implémenter la fonctionnalité et relancer le test.

- Quand tous les tests passent, passer au bloc de fonctionnalité suivant.

Schéma : Identify new functionality → Write test → Run test → Fail : Implement functionality and refactor → Run test ; Pass : retour à Identify new functionality.

## 13. Regression testing

- Relancer les jeux de tests déjà réussis après des changements, pour vérifier que les changements n'ont pas « cassé » du code qui fonctionnait.

- Coûteux en test **manuel** ; simple et direct en test **automatisé** : tous les tests sont relancés à chaque modification du programme.

- Les tests doivent s'exécuter « avec succès » **avant** que le changement soit committé.

## 14. Release testing (functional testing)

- Test d'une release particulière destinée à être utilisée **hors de l'équipe de développement**.

- **Objectif principal** : convaincre le fournisseur que le système est assez bon pour l'usage : il doit montrer que le système fournit sa fonctionnalité, sa performance et sa dependability spécifiées, et qu'il ne plante pas en usage normal.

- Généralement du **black-box testing** : tests dérivés uniquement de la spécification du système.

-  | System testing (équipe de dev) | Release testing

- Équipe | L'équipe de développement | Une équipe séparée, non impliquée dans le développement

- Objectif | Découvrir des bugs (defect testing) | Vérifier que le système répond aux exigences et est assez bon pour un usage externe (validation testing)

Le release testing est une forme de system testing.

## 15. User testing

- Étape où utilisateurs ou clients donnent avis et conseils sur le test du système. **Essentiel** même après system et release testing complets : l'environnement de travail de l'utilisateur influence fortement la fiabilité, la performance, l'usability et la robustesse, et **ne peut pas être reproduit** dans un environnement de test.

- Type | Description

- **Alpha testing** | Les utilisateurs travaillent avec l'équipe de développement, **sur le site du développeur**. Ils identifient des problèmes peu visibles pour l'équipe de test et donnent des infos sur la pratique pour concevoir des tests plus réalistes. Ils y participent car cela leur donne un accès anticipé aux nouvelles features.

- **Beta testing** | Une release (précoce, parfois inachevée) est mise à disposition des utilisateurs pour qu'ils expérimentent et remontent les problèmes aux développeurs. Surtout pour les **produits utilisés dans de nombreux environnements** (par opposition aux systèmes custom, utilisés dans un environnement défini).

- **Acceptance testing** | Partie inhérente du développement de systèmes **custom**, **après** le release testing. Le client teste formellement le système pour décider de l'accepter ou non et de le déployer dans son environnement. L'acceptation implique que le **paiement** doit être effectué.

## 16. Processus d'acceptance testing (6 étapes)

Schéma : Define acceptance criteria (→ test criteria) → Plan acceptance testing (→ test plan) → Derive acceptance tests (→ tests) → Run acceptance tests (→ test results) → Negotiate test results (→ testing report) → Accept or reject system.

- **Define acceptance criteria** : idéalement tôt, **avant la signature du contrat** ; les critères font partie du contrat et sont convenus entre client et développeur. En pratique difficile si tôt : exigences détaillées pas toujours disponibles, changements significatifs pendant le développement.

- **Plan acceptance testing** : ressources, temps, budget, planning ; couverture requise des exigences et ordre de test des features ; risques pour le processus de test (crashs, performance inadéquate) et leur atténuation.

- **Derive acceptance tests** : tests fonctionnels **et non-fonctionnels** (ex. performance) ; idéalement couverture complète des exigences ; en pratique il est difficile d'avoir des critères totalement objectifs, on peut débattre de savoir si un test prouve qu'un critère est rempli.

- **Run acceptance tests** : idéalement dans l'environnement réel d'usage, mais parfois perturbant et peu pratique, donc on peut monter un environnement de test utilisateur ; difficile à automatiser car cela implique des interactions utilisateur-système.

- **Negotiate test results** : il est très improbable que tous les tests passent ; si c'est le cas, le système est livré ; sinon développeur et client **négocient** pour décider si le système est assez bon pour être utilisé et s'accordent sur la réponse du développeur aux problèmes.

- **Reject/accept system** : réunion développeurs-client ; si pas assez bon, développement supplémentaire puis la phase d'acceptance testing est **répétée**.

## 17. Key points

- Le testing montre seulement la **présence** d'erreurs, jamais qu'il n'en reste aucune.

- Le development testing est la responsabilité de l'équipe de développement ; une équipe **séparée** doit tester avant la release aux clients.

- Essayer de « casser » le logiciel avec l'expérience et des guidelines (types de cas efficaces sur d'autres systèmes).

- Écrire des **tests automatisés** quand c'est possible : intégrés dans un programme relancé à chaque changement.

- **Test-first development** : tests écrits avant le code à tester.

- **Scenario testing** : inventer un scénario d'usage typique et en dériver des cas de test.

- **Acceptance testing** : processus de user testing pour décider si le logiciel est assez bon pour être déployé dans son environnement opérationnel.

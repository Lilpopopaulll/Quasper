# W13a · Subnetting recap & Routing algorithms: link state (Dijkstra)

Récapitulatif subnetting/CIDR, annonce du quiz du 30/11 (syllabus : week 12), puis control plane : routing protocols, graphe de coûts, classification des algorithmes, algorithme de Dijkstra (link state) et sa complexité.

## 1. Annonce : Quiz

Prochain cours (Week 13-2, 30/11/2026) : quiz en ligne, 10 minutes, syllabus = Week 12 (subnetting / CIDR). Format : MCQ, logical, numerical.

## 2. Recap subnetting / CIDR (W12b)

- Le classful pose des problèmes d'administration et de sécurité → l'IETF a introduit CIDR en 1993 ; le subnetting crée des sous-réseaux.

- Découpage de 192.168.1.0/24 en 4 subnets : /26 (62 hôtes utilisables, besoin de 45 → /26).

- 200.1.2.0 : 2 subnets (/25), 4 subnets (/26), 3 subnets (126, 62, 62 hôtes → /25, /26, /26).

Pour un bloc a.b.c.d/x : nombre d'adresses = 232−x ; première adresse = AND avec le masque (32−x bits de droite à 0) ; dernière = 32−x bits de droite à 1 ; hôtes utilisables = 232−x − 2.

205.16.37.39/28 → masque 255.255.255.240 ; première 205.16.37.32 ; dernière 205.16.37.47 ; 16 adresses (14 utilisables). Table : /25 → 126 hôtes, /26 → 62, /27 → 30, /28 → 14, /29 → 6, /30 → 2.

La première adresse = network address (représente l'organisation) ; la dernière = broadcast ; normalement aucune n'est assignée à un appareil.

## 3. Control plane : deux approches

Network-layer functions : forwarding (data plane : déplacer le paquet de l'entrée du routeur vers la bonne sortie) et routing (control plane : déterminer la route de la source à la destination). Deux approches de structuration du control plane :

- Per-router control (traditionnel) : un composant d'algorithme de routage dans chaque routeur, ils interagissent.

- Logically centralized control (SDN) : un remote controller calcule et installe les forwarding tables, via des control agents.

## 4. Routing protocols : objectif

Déterminer de « bons » chemins (routes) des hôtes émetteurs vers l'hôte récepteur à travers un réseau de routeurs. Path = suite de routeurs traversés. « Good » = moindre coût, le plus rapide, le moins congestionné. Le routage est un « top-10 networking challenge ».

## 5. Graph abstraction

Réseau = graphe G = (N, E) : N = ensemble des routeurs {u, v, w, x, y, z}, E = ensemble des liens. c(a,b) = coût du lien direct entre a et b ; c(a,b) = ∞ si ce ne sont pas des voisins directs (ex. c(w,z) = 5, c(u,z) = ∞). Le coût est défini par l'opérateur : toujours 1, inversement lié à la bande passante, ou à la congestion.

Graphe du cours : c(u,v)=2, c(u,x)=1, c(u,w)=5, c(v,x)=2, c(v,w)=3, c(x,w)=3, c(x,y)=1, c(w,y)=1, c(w,z)=5, c(y,z)=2.

## 6. Classification des algorithmes de routage

Critère | Option 1 | Option 2

Information | Global : tous les routeurs connaissent la topologie complète et les coûts → link state | Decentralized : calcul itératif et échange d'infos avec les voisins ; coûts connus seulement vers les voisins attachés → distance vector

Vitesse de changement | Dynamic : les routes changent vite (mises à jour périodiques ou suite à un changement de coût) | Static : les routes changent lentement

## 7. Dijkstra : algorithme link-state

Centralisé : la topologie et les coûts sont connus de tous les nœuds grâce au link state broadcast (tous ont la même information). Calcule les chemins de moindre coût depuis un nœud (source) vers tous les autres, ce qui donne la forwarding table de ce nœud. Itératif : après k itérations, on connaît le chemin de moindre coût vers k destinations.

Notation : c(x,y) coût du lien direct x→y (∞ si non voisins) ; D(v) estimation courante du coût du chemin de moindre coût de la source à v ; p(v) prédécesseur de v sur ce chemin ; N' ensemble des nœuds dont le chemin de moindre coût est définitivement connu.

1 Initialisation : N' = {u} ; pour tout nœud v : si v est adjacent à u, D(v) = c(u,v), sinon D(v) = ∞.
2 Boucle jusqu'à ce que tous les nœuds soient dans N' : trouver w ∉ N' tel que D(w) soit minimal ; ajouter w à N' ; pour tout v adjacent à w et ∉ N' : D(v) = min( D(v), D(w) + c(w,v) ).

Source u (graphe ci-dessus). Étape 0 : N'={u} ; D(v)=2,u ; D(x)=1,u ; D(w)=5,u ; D(y)=∞ ; D(z)=∞. Étape 1 : ajout de x ; D(w)=min(5, 1+3)=4,x ; D(y)=1+1=2,x. Étape 2 : ajout de y (2) ou v (2) ; D(w)=min(4, 2+1)=3,y ; D(z)=2+2=4,y. Étape 3 : v ; étape 4 : w (3) ; étape 5 : z (4). Résultat : v=2 (direct), x=1, y=2 via x, w=3 via y, z=4 via y.
Forwarding table de u : v → (u,v) ; x, y, w, z → (u,x) (tous via x).

On construit l'arbre des chemins de moindre coût en remontant les prédécesseurs. Des ex æquo peuvent exister : on les départage arbitrairement. Un second exemple (u, v, w, x, y, z avec des coûts 3, 4, 5, 7, 8, 9...) suit la même mécanique ; le dernier nœud ajouté (z) coûte 12 via y.

## 8. Complexité

- Algorithme : n nœuds ; à chaque itération on teste tous les nœuds w ∉ N' → n(n+1)/2 comparaisons = O(n²) ; implémentations plus efficaces : O(n log n).

- Messages : chaque routeur doit broadcaster son link state aux n autres routeurs ; un broadcast efficace traverse O(n) liens ; chaque message traverse O(n) liens → complexité globale O(n²).

Dijkstra part d'une seule source et exige la connaissance globale de la topologie (link state). Il ne faut pas le confondre avec le distance vector (Bellman-Ford), décentralisé, vu à la séance suivante. N' est l'ensemble des nœuds « figés », pas des voisins.

## 9. Rappel : network layer dans l'Internet

Hôtes et routeurs : IP (format du datagramme, adressage, conventions), ICMP (erreurs, signaling) ; les path-selection algorithms sont implémentés dans les routing protocols (OSPF, BGP) ou dans un SDN controller et remplissent la forwarding table.

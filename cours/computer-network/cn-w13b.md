# W13b · Routing algorithms: distance vector (Bellman-Ford) (suite de W13a)

Recap de Dijkstra, puis algorithme distance vector : équation de Bellman-Ford, principe itératif, asynchrone et distribué, exemple détaillé sur 9 nœuds, diffusion de l'information dans le réseau.

## 1. Recap : Dijkstra (link state)

Algorithme centralisé (link-state broadcast : tous les nœuds ont la même information) qui calcule les chemins de moindre coût d'une source vers tous les autres. Initialisation : N' = {u}, D(v) = c(u,v) pour les voisins, ∞ sinon. Boucle : choisir w ∉ N' avec D(w) minimal, l'ajouter à N', mettre à jour D(v) = min(D(v), D(w) + c(w,v)) pour les voisins v de w non encore dans N'. Complexité O(n²) ; message complexity O(n²).

Depuis u : v = 2 (direct), x = 1, y = 2 (via x), w = 3 (via y), z = 4 (via y). Forwarding table de u : v → (u,v), tous les autres → (u,x). Second exemple : on construit l'arbre en remontant les prédécesseurs ; les ex æquo se départagent arbitrairement.

## 2. Distance vector : l'équation de Bellman-Ford

Basé sur la programmation dynamique. Soit Dx(y) le coût du chemin de moindre coût de x à y.

Dx(y) = minv { c(x,v) + Dv(y) }
le min est pris sur tous les voisins v de x ; c(x,v) = coût direct du lien x–v ; Dv(y) = estimation faite par v du coût vers y.

Exemple Bellman-Ford : u veut atteindre z. Ses voisins déclarent Dv(z) = 5, Dw(z) = 3, Dx(z) = 3. Alors Du(z) = min{ c(u,v)+Dv(z), c(u,x)+Dx(z), c(u,w)+Dw(z) } = min{ 2+5, 1+3, 5+3 } = 4. Le voisin qui réalise le minimum (x) est le next hop vers z.

## 3. Principe de l'algorithme distance vector

- Idée clé : de temps en temps, chaque nœud envoie à ses voisins sa propre estimation de vecteur de distances (DV).

- Sous des conditions naturelles peu contraignantes, les estimations Dx(y) convergent vers le coût réel dx(y).

- Quand x reçoit une nouvelle estimation DV d'un voisin, il met à jour son DV avec l'équation de Bellman-Ford : Dx(y) ← minv{ c(x,v) + Dv(y) } pour chaque nœud y ∈ N.

L'algorithme est itératif, asynchrone : chaque itération locale est déclenchée par (1) un changement du coût d'un lien local ou (2) un message de mise à jour DV d'un voisin. Il est distribué et auto-terminant : un nœud ne notifie ses voisins que lorsque son DV change ; ceux-ci ne notifient leurs propres voisins que si nécessaire. Pas de notification reçue → aucune action.

Chaque nœud : wait (changement de coût local ou message d'un voisin) → recompute les estimations DV à partir du DV reçu → si le DV vers une destination a changé → notify les voisins.

## 4. Exemple détaillé (9 nœuds a–i)

Graphe : coûts de 1 sur la plupart des liens, sauf a–b = 8. Liens : a–b (8), a–d, b–c, b–e, d–e, d–g, e–f, e–h, f–i, g–h, h–i.

- t = 0 : chaque nœud ne connaît que les coûts vers ses voisins directs (le reste = ∞). Ex. DV de a : Da(a)=0, Da(b)=8, Da(d)=1, tous les autres ∞. Tous les nœuds envoient leur DV local à leurs voisins.

- t = 1 : tous les nœuds reçoivent les DV de leurs voisins, calculent leur nouveau DV local et l'envoient à leurs voisins.

- t = 2, … : on répète jusqu'à convergence.

Calcul de b à t=1 (b reçoit les DV de a, c, e) : Db(a) = min{8, ∞, ∞} = 8 ; Db(c) = 1 ; Db(d) = min{8+1, …, 1+1} = 2 (via e) ; Db(e) = 1 ; Db(f) = 1+1 = 2 ; Db(h) = 1+1 = 2 ; Db(g) = Db(i) = ∞.
Calcul de c à t=1 (c n'a que b comme voisin) : Dc(a) = 1 + 8 = 9 ; Dc(b) = 1 ; Dc(e) = 1 + 1 = 2 ; Dc(d) = 1 + ∞ = ∞ ; les autres ∞.
Question du cours : nouveau DV de e à t=1, avec les DV de b, d, f, h : De(a) = min(1+8, 1+1) = 2 ; De(c) = 2 ; De(g) = 2 ; De(i) = 2 ; De(b) = De(d) = De(f) = De(h) = 1.

## 5. Diffusion de l'information (state information diffusion)

L'état de c à t=0 n'est connu que de c. À t=1 il s'est propagé à b et peut influencer les calculs jusqu'à 1 saut de c ; à t=2, 2 sauts (b, puis a et e) ; à t=3, 3 sauts (b, a, e, + d, f, h) ; à t=4, 4 sauts (+ g, i). La communication et le calcul itératifs diffusent l'information à travers le réseau, un saut par itération.

## 6. Link state vs distance vector

Critère | Link state (Dijkstra) | Distance vector (Bellman-Ford)

Information | globale : topologie et coûts connus de tous | locale : coûts vers les voisins + DV reçus

Calcul | centralisé (par nœud, depuis le link state broadcast) | distribué, itératif, asynchrone

Échanges | broadcast à tous les routeurs (O(n²) messages) | uniquement entre voisins, et seulement si le DV change

Équation | D(v) = min(D(v), D(w)+c(w,v)) | Dx(y) = minv{c(x,v)+Dv(y)}

Complexité | O(n²) par calcul | dépend de la convergence

Dans Bellman-Ford le min porte sur les voisins directs v de x, pas sur tous les nœuds. Un nœud qui ne connaît pas encore une destination la compte à ∞ ; 1 + ∞ = ∞.

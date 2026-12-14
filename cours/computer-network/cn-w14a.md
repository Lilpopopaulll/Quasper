# W14a · Data Link layer: services, framing, error detection (parity, checksum, CRC)

Le data link layer (frames, LLC/MAC, services), les types d'erreurs, puis la détection d'erreurs : parity bit, 2D parity, Internet checksum et CRC avec exemple de division.

## 1. Data link layer : vue d'ensemble

Le data link layer est la couche 2 (OSI et TCP/IP). Dans le modèle TCP/IP à 4 couches (RFC 1122), les couches OSI Data Link + Physical sont regroupées en une seule Link layer (= Network Access layer). Les protocoles de ces couches sont normalisés par l'IEEE, ITU-T, 3GPP et non par l'IETF (qui se concentre sur le routage et le transport end-to-end).

Fonctions principales :

- Framing : encapsuler les paquets du network layer dans des frames.

- Error control : détecter (et parfois corriger) les erreurs.

- Physical addressing : ajouter les adresses MAC source et destination.

- Flow control : réguler l'émission entre nœuds adjacents.

- Multiple access control (MAC) : accès à un canal partagé.

## 2. Terminologie

- Nodes = hosts et routers ; links = canaux entre nœuds adjacents (wired, wireless, LANs) ; frame = paquet du link layer, il encapsule un datagram.

- Responsabilité : transférer un datagram d'un nœud à un nœud physiquement adjacent, sur un lien, sans implication d'un router L3.

- Un datagram traverse des liens différents avec des protocoles différents (ex. WiFi puis Ethernet) ; chaque protocole offre des services différents (reliable delivery ou non).

Analogie du voyage Seoul → London : touriste = datagram ; chaque tronçon (voiture, avion, train) = communication link ; mode de transport = link-layer protocol ; agence de voyage = routing algorithm.

## 3. Services du link layer

- Framing, link access : header + trailer ; accès au canal si medium partagé ; adresses MAC dans le header pour identifier source et destination (différentes des adresses IP).

- Reliable delivery entre nœuds adjacents : peu utile sur lien filaire (faible taux d'erreur bits), important sur wireless (taux d'erreur élevé).

- Flow control : « pacing » entre nœud émetteur et récepteur adjacents.

- Error detection : erreurs dues à l'atténuation du signal et au bruit ; le récepteur les détecte, demande une retransmission ou jette la frame.

- Error correction : le récepteur corrige les bits erronés sans retransmission.

- Half-duplex / full-duplex : en half duplex, les deux bouts peuvent émettre mais pas en même temps.

## 4. Implémentation et sous-couches

- Le link layer est implémenté dans chaque host, sur puce ou dans la NIC (network interface card) : combinaison hardware, software, firmware ; il implémente link + physical layer et se branche sur les bus du host (ex. PCI).

- Côté émetteur : encapsule le datagram dans une frame, ajoute les bits de contrôle d'erreur, etc. Côté récepteur : cherche les erreurs, extrait le datagram, le passe à la couche supérieure.

Sous-couche | Rôle

LLC (Logical Link Control) | logique du data link ; communique avec le network layer ; flow control et error control

MAC (Media Access Control) | accès matériel au medium ; communique avec le physical layer ; framing, ajout des adresses MAC, gestion de l'accès au medium

Le framing est géré dans les deux sous-couches (W15a). Frame = header (adresses source/destination, type de contenu) + data (datagram) + trailer (détection d'erreurs de bits).

## 5. Types d'erreurs

- Single-bit error : un seul bit de l'unité de données a changé.

- Burst error : 2 bits ou plus ont changé (pas forcément consécutifs ; la longueur du burst va du premier au dernier bit erroné).

## 6. Error detection : principe

On envoie D (data bits, peut inclure des champs de header) et EDC (Error Detection and Correction bits, redondance). Le récepteur reçoit D' et EDC' et teste si D' est cohérent avec EDC'.

La détection d'erreur n'est pas fiable à 100 % : le protocole peut manquer certaines erreurs, rarement. Plus le champ EDC est grand, meilleures sont la détection et la correction.

## 7. Parity checking

## Single-bit parity

On ajoute 1 bit pour que le nombre total de 1 soit pair (even parity) ou impair (odd parity). Récepteur : calcule la parité des d+1 bits reçus ; si elle n'est pas paire (even parity), erreur.

Data 0111000110101011 contient 9 bits à 1 (impair) → even parity : parity bit = 1 → 10 bits à 1.

Simple parity : détecte toutes les single-bit errors ; détecte les burst errors seulement si le nombre total de bits erronés est impair (2 bits erronés passent inaperçus). Elle ne peut pas corriger.

## Two-dimensional bit parity

Les bits sont rangés en tableau ; on calcule une parité par ligne et une par colonne (plus la parité du coin). Une erreur d'un seul bit fait échouer une ligne et une colonne : leur intersection localise le bit → detect and correct single-bit errors.

Parity error sur la ligne 3 et la colonne 2 → le bit (ligne 3, colonne 2) est faux, on l'inverse.

Si 2 bits d'une ligne sont altérés et 2 bits aux mêmes positions d'une autre ligne aussi (rectangle d'erreurs), le contrôle ne détecte rien. Complément (hors slides, K&R) : 2D parity détecte toute erreur sur 2 bits, mais ne sait corriger que 1 bit.

## 8. Internet checksum (rappel)

- Émetteur : traite le contenu du segment UDP (header + adresses IP) comme une suite d'entiers de 16 bits ; checksum = complément à 1 de la somme ; valeur placée dans le champ checksum.

- Récepteur : recalcule ; différent → erreur détectée ; égal → pas d'erreur détectée (mais des erreurs sont encore possibles).

## 9. CRC (Cyclic Redundancy Check, « polynomial code »)

- D : data bits (dataword, d bits). G : generator, motif de r+1 bits, connu des deux côtés. R : r bits de CRC.

- Objectif : choisir R tel que <D,R> soit exactement divisible par G (arithmétique modulo 2 : additions et soustractions = XOR, sans retenue).

- Récepteur : divise <D,R> par G ; reste non nul = erreur détectée.

- Détecte tous les burst errors de moins de r+1 bits ; utilisé dans Ethernet et 802.11 WiFi.

<D,R> = D · 2r XOR R. Pour calculer R : ajouter r zéros à D (= D·2r), diviser par G (mod 2), R = le reste (r bits).

Exemple Forouzan : D = 1001, G = 1011 (r = 3). On ajoute 3 zéros : 1001000 ÷ 1011 → quotient 1010, reste 110 → R = 110. Codeword transmis = 1001110. Le récepteur divise 1001110 par 1011 : reste 000 → pas d'erreur.

Le reste a toujours r bits (compléter par des zéros à gauche si besoin). G a r+1 bits. À la réception, un reste de 000 signifie « aucune erreur détectée », pas « aucune erreur ».

## 10. Points à signaler dans les slides

- Les grilles de 2D parity (« no errors » / « error ») extraites des slides sont incohérentes dans l'ordre des lignes : se fier au principe (parité ligne + colonne), pas aux chiffres de la slide.

- La slide CRC, extraite sans mise en page, ne donne pas explicitement D et G ; l'exemple ci-dessus (Forouzan) est reconstitué et colle au quotient 1010 / reste 110 visible.

- La slide « Data Link layer: overview » place « Error Control » et « Flow control » dans les fonctions du layer, alors que la slide LLC les attribue à la sous-couche LLC : cohérent, les deux sont vrais.

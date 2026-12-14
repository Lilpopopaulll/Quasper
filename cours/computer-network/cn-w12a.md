# W12a · Classful addressing: classes, reserved addresses, exercises (suite de W11b)

Révision détaillée de l'adressage classful : IPv4, DHCP, conversions binaire/décimal, classes A à E, hôtes et réseaux utilisables, exemples corrigés (172.16.45.10, 239.255.255.250, 127.0.0.1, 210.15.8.40).

## 1. Rappel de la semaine précédente

Le cours reprend W11b : le network layer (IP datagram, routing, forwarding, fragmentation), l'allocation IANA → RIR → NIR → LIR → ISP → utilisateur, les types d'IP (IPv4 = 32 bits, IPv6 = 128 bits), le format du datagramme IP (ver, head. len, type of service, length, identifier, flags, fragment offset, TTL, upper layer, header checksum, adresses source et destination, options), l'obtention d'une adresse (configuration manuelle ou DHCP) et les conversions binaire ↔ décimal pointé.

IPv4 : 232 = 4 294 967 296 adresses (≈ 4,3 milliards). Un octet : 0–255 (8 bits = 256 valeurs). Plage globale : 0.0.0.0 – 255.255.255.255.

## 2. Deux méthodes d'allocation

- Classful : 5 classes (A, B, C, D, E) ; le partage netid / hostid dépend de la classe.

- Classless (CIDR) : masque arbitraire, indépendant de la classe (voir W12b).

Une adresse se compose d'une partie réseau et d'une partie hôte, délimitées par le subnet mask.

## 3. Tableau des classes

Classe | Bits de tête | Plage du premier octet | NetID | HostID | Hôtes / réseau | Nombre de réseaux

A | 0 | 0–127 | 8 bits | 24 bits | 224−2 = 16 777 214 | 27 = 128

B | 10 | 128–191 | 16 bits | 16 bits | 216−2 = 65 534 | 214 = 16 384

C | 110 | 192–223 | 24 bits | 8 bits | 28−2 = 254 | 221 = 2 097 152

D | 1110 | 224–239 | multicast | — | —

E | 1111 | 240–255 | réservé / expérimental | — | —

Les parts du total d'adresses : classe A = 231 = 2 147 483 648 (la moitié), classe B = 230 = 1 073 741 824, classe C = 229 = 536 870 912 (les slides écrivent « 20^30 » et « 20^29 » : c'est une coquille pour 2^30 et 2^29).

## 4. Adresses réservées

- Network address : première adresse du bloc, tous les bits hôte à 0.

- Broadcast address : dernière adresse, tous les bits hôte à 1.

- Réseaux 0 et 127 de la classe A : réservés (127 = loopback). Il y a donc 128 − 2 = 126 réseaux de classe A utilisables.

Pourquoi ne soustrait-on que 2 ? Chaque réseau a son propre network address et son propre broadcast. Pour la classe A : « 128 réseaux × 16 777 214 adresses utilisables » (les 2 réservées sont retirées dans chaque réseau, pas une seule fois pour l'ensemble de la classe).

## 5. Exemples corrigés

Exemple 1 : 172.16.45.10 ? Premier octet 172 ∈ [128–191] ; 172 = 10101100, commence par 10 → classe B.
Exemple 2 : 239.255.255.250 ? 239 = 11101111, commence par 1110 → classe D (multicast).
Exemple 3 : 127.0.0.1 ? 127 = 01111111, commence par 0 donc dans la plage A, mais le réseau 127 est réservé au loopback : l'ordinateur parle à lui-même.
Exemple 4 : 210.15.8.40 ? 210 est de classe C. Réseaux : 221 = 2 097 152. Hôtes utilisables : 28 − 2 = 254.
Exemple 5 : classes de (a) 00000001 00001011 00001011 11101111 → bit 0 : A ; (b) 11000001 10000011 00011011 11111111 → 110 : C ; (c) 14.23.120.8 → A ; (d) 252.5.15.111 → E.
Exemple 6 : network address de 23.56.7.91 : classe A, netid = 1er octet, hôte remplacé par 0 → 23.0.0.0.

## 6. Conversions et erreurs (rappel)

- Binaire → décimal : chaque groupe de 8 bits est remplacé par sa valeur décimale, séparée par des points.

- Décimal → binaire : chaque nombre est remplacé par son équivalent binaire sur 8 bits.

- Adresses fautives : zéro en tête (045), plus de 4 champs, valeur > 255, mélange binaire/décimal.

## 7. Limites du classful (introduction à CIDR)

Les classes A et B sont énormes : une organisation avec 2 000 machines reçoit une classe B (65 534 adresses) et gaspille le reste. Résultat : gaspillage d'adresses, réseaux difficiles à administrer. En 1993, l'IETF introduit CIDR pour remplacer le classful (voir W12b).

Classful | Classless (CIDR)

5 classes, masque fixe par classe | masque de longueur arbitraire /x

Gaspillage d'adresses | allocation adaptée au besoin

Pas de subnetting flexible | subnets et agrégation

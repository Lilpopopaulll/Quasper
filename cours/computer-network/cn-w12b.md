# W12b · Subnetting & CIDR (suite de W12a)

Limites du classful, CIDR (1993), notion de subnet et subnet mask, notation a.b.c.d/x, méthode de découpage en sous-réseaux (équitable et VLSM), calcul de première/dernière adresse et du nombre d'adresses d'un bloc.

## 1. Pourquoi CIDR ? Les défis du classful

- Maintenir un très grand réseau (classe A ou B) est très difficile pour l'administrateur.

- Avoir tous les ordinateurs de tous les départements dans le même réseau est moins sûr.

- Gaspillage d'adresses. En 1993, l'IETF introduit CIDR (Classless Inter-Domain Routing, prononcé « cider ») pour remplacer le système classful.

Avec CIDR, la notion de classes disparaît : on peut découper un grand réseau en réseaux plus petits appelés sous-réseaux (subnets). Le subnetting consiste à créer un sous-réseau dans un réseau : meilleure organisation, efficacité et maintenance.

## 2. Qu'est-ce qu'un subnet ?

Un subnet = ensemble d'interfaces d'appareils qui peuvent se joindre physiquement sans traverser un routeur intermédiaire. Une adresse IP a deux parties : subnet part (bits de poids fort communs à tous les appareils du subnet) et host part (bits de poids faible restants).

Recette pour définir les subnets : détacher chaque interface de son hôte ou routeur pour créer des « îlots » de réseaux isolés ; chaque réseau isolé est un subnet. Avec le masque /24 (24 bits de poids fort = partie subnet), l'exemple de la slide donne les subnets 223.1.1.0/24, 223.1.2.0/24, 223.1.3.0/24 (puis 223.1.7/24, 223.1.8/24, 223.1.9/24 pour les liens routeur-routeur). Masques classiques : /8, /16, /24.

## 3. CIDR : notation

Format a.b.c.d/x où x = nombre de bits de la partie subnet. Exemple : 200.23.16.0/23 = 11001000 00010111 00010000 00000000 : 23 bits de subnet, 9 bits d'hôte → 29 = 512 adresses.

## 4. Calculs sur un bloc

Quantité | Méthode

Nombre d'adresses du bloc | 232−x

Hôtes utilisables | 232−x − 2

Première adresse (network address) | mettre à 0 les 32−x bits de droite (ou AND avec le masque)

Dernière adresse (broadcast) | mettre à 1 les 32−x bits de droite

Adresse 205.16.37.39/28 : binaire du dernier octet 0010 0111. 32−28 = 4 bits d'hôte. Première adresse : 0010 0000 = 205.16.37.32. Dernière : 0010 1111 = 205.16.37.47. Nombre d'adresses : 24 = 16. Masque /28 = 11111111.11111111.11111111.11110000 = 255.255.255.240 ; la première adresse s'obtient aussi en faisant un AND bit à bit de l'adresse avec le masque (1 AND 1 = 1, sinon 0).

La première adresse (network address, représente l'organisation vis-à-vis du reste du monde) et la dernière (broadcast) ne sont normalement affectées à aucun appareil : bloc 205.16.37.32/28 → 14 adresses utilisables (.33 à .46).

## 5. Table /25 à /30 (réseau 203.0.113.0)

Préfixe | Bits d'hôte | Adresses | Hôtes utilisables

/25 | 7 | 128 | 126

/26 | 6 | 64 | 62

/27 | 5 | 32 | 30

/28 | 4 | 16 | 14

/29 | 3 | 8 | 6

/30 | 2 | 4 | 2

Exemple /25 : …01110001.0 0000000 : 32−25 = 7 bits, hôtes = 27 − 2 = 126 (deux réservées).

## 6. Méthode de découpage en subnets

- Repérer la classe IP et son masque par défaut (ex. 192.168.1.0 → classe C, /24).

- Convertir l'adresse et le masque en binaire.

- Choisir le préfixe CIDR dont le nombre d'hôtes utilisables couvre le besoin (/30 → 2 hôtes, /29 → 6, /26 → 62 utilisables pour un besoin de 45).

- Attribuer les blocs successivement, du plus grand au plus petit (VLSM), sans chevauchement.

192.168.1.0/24 en 4 subnets (Sejong AI Center, sous-sol B2) : 2 bits empruntés → /26, 64 adresses (62 hôtes) chacun : 192.168.1.0/26, 192.168.1.64/26, 192.168.1.128/26, 192.168.1.192/26.
200.1.2.0 en 2 subnets : /25 → 200.1.2.0/25 et 200.1.2.128/25 (126 hôtes chacun).
200.1.2.0 en 4 subnets : /26 → .0, .64, .128, .192 (62 hôtes chacun).
200.1.2.0 en 3 subnets (126 hôtes puis deux de 62) : 200.1.2.0/25 (126), 200.1.2.128/26 (62), 200.1.2.192/26 (62).

Ne pas oublier le « −2 » : 62 hôtes dans un /26 (pas 64). Pour 45 hôtes il faut un /26 (un /27 ne donne que 30). Le nombre de subnets est une puissance de 2 en découpage équitable : pour 3 subnets égaux il faut en prendre 4.

## 7. Classful vs CIDR

Critère | Classful | CIDR / subnetting

Masque | fixé par la classe (/8, /16, /24) | arbitraire /x

Gaspillage | fort | faible

Sécurité / organisation | tous les départements ensemble | réseaux séparés

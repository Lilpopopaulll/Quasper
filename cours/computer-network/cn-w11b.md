# W11b · IP: datagram format, IPv4 addressing & classes (suite de W11a)

Internet Protocol : IPv4/IPv6, format du datagramme IP, comment un hôte obtient une adresse (DHCP), notation binaire/décimale, classes A à E, adresse réseau, exercices de classification.

## 1. Rappel

Suite de W11a (network layer : packetizing, forwarding, routing, data/control plane, SDN, architecture du routeur, IP/ICMP, OSPF/BGP). Cette séance entre dans le détail du protocole IP et de l'adressage IPv4. Rappel de l'intro : les adresses IP sont allouées de façon hiérarchique : IANA → RIR (Regional) → NIR (National) → LIR (Local) → ISP → utilisateur.

## 2. Types d'adresses

- IPv4 : 32 bits (4 octets), espace d'adressage 232 = 4 294 967 296 (≈ 4,3 milliards).

- IPv6 : 128 bits (chaînes hexadécimales).

Une adresse IP est un identifiant de 32 bits associé à chaque interface d'hôte ou de routeur. Une interface = connexion entre un hôte/routeur et un lien physique. Les routeurs ont typiquement plusieurs interfaces ; un hôte une ou deux (Ethernet filaire, Wi-Fi 802.11). Les interfaces Ethernet sont reliées par des switches Ethernet, les interfaces Wi-Fi par une base station.

Notation dotted-decimal : 223.1.1.1 = 11011111 00000001 00000001 00000001 (223 | 1 | 1 | 1).

## 3. Format du datagramme IP

Champ | Taille / rôle

ver | numéro de version IP (4 bits)

head. len | longueur du header (4 bits, en mots de 32 bits)

type of service | 8 bits : DiffServ (bits 0:5) et ECN (bits 6:7)

length | longueur totale du datagramme (16 bits) : max 64 K octets, typiquement 1500 octets ou moins

16-bit identifier, flgs, fragment offset | fragmentation / réassemblage

time to live (TTL) | nombre max de sauts restants, décrémenté à chaque routeur

upper layer | protocole de la couche supérieure (ex. TCP ou UDP)

header checksum | contrôle d'erreur du header

source IP address, destination IP address | 32 bits chacun

options (si présentes) | ex. timestamp, record route taken

payload data | longueur variable, typiquement un segment TCP ou UDP

Overhead TCP + IP = 20 B (TCP) + 20 B (IP) = 40 bytes + overhead de la couche application. Header IP sans options = 20 octets.

## 4. Comment obtenir une adresse IP ?

Deux questions distinctes : (1) comment un hôte obtient-il son adresse dans son réseau (partie hôte) ? (2) comment un réseau obtient-il son adresse (partie réseau) ? Pour l'hôte : soit écrite en dur par le sysadmin dans un fichier de configuration (ex. /etc/rc.config sous UNIX), soit par DHCP (Dynamic Host Configuration Protocol) : l'adresse est obtenue dynamiquement auprès d'un serveur, « plug-and-play ».

## 5. Binaire et décimal

Un octet = 8 bits, poids : 128, 64, 32, 16, 8, 4, 2, 1 ; valeurs de 0 à 255 (28 = 256 valeurs). Plage IPv4 : 0.0.0.0 à 255.255.255.255.

11000001 10000011 00011011 11111111 → 193.131.27.255. Inversement, 14.23.120.8 est déjà en décimal pointé.

Adresses invalides (erreurs classiques) : zéro en tête (045) ; plus de quatre champs ; un nombre supérieur à 255 ; mélange binaire et décimal.

## 6. Méthodes d'allocation

- Classful : cinq classes A, B, C, D, E ; netid et hostid changent selon la classe.

- Classless (CIDR) : masque réseau arbitraire sans tenir compte de la classe.

Une adresse = partie réseau + partie hôte, séparées par le subnet mask.

## 7. Classes d'adresses

Classe | Premiers bits | Premier octet | NetID / HostID | Hôtes utilisables

A | 0 | 0–127 | 8 / 24 bits | 224 − 2 = 16 777 214

B | 10 | 128–191 | 16 / 16 bits | 216 − 2 = 65 534

C | 110 | 192–223 | 24 / 8 bits | 28 − 2 = 254

D | 1110 | 224–239 | multicast | —

E | 1111 | 240–255 | réservé | —

Dans chaque réseau, 2 adresses sont réservées : la première (tous les bits hôte = 0) = network address, la dernière (tous les bits hôte = 1) = broadcast address. D'où « 2n − 2 ». Classe A : 27 = 128 réseaux [0–127] ; part du total d'adresses : A = 231, B = 230, C = 229.

## 8. Exemples résolus

a) 00000001 ... : premier bit 0 → classe A. b) 11000001 ... : 110 → classe C. c) 14.23.120.8 : 14 → A. d) 252.5.15.111 : 252 → E.
Network address de 23.56.7.91 : classe A, seul le premier octet est netid → remplacer les octets hôte par 0 → 23.0.0.0.
127.0.0.1 : commence par 0 donc « classe A », mais le réseau 127 est réservé au loopback (l'ordinateur parle à lui-même).
210.15.8.40 : classe C, 254 hôtes par réseau.

Attention : 172.16.45.10 → classe B (128–191) ; 239.255.255.250 → classe D. Le premier octet seul détermine la classe.

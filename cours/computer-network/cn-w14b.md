# W14b · MAC sublayer: multiple access, MAC address, ARP, switch vs router

Liens point-à-point et broadcast, multiple access protocols, adresse MAC (48 bits), protocole ARP pas à pas, ARP table / MAC table / routing table, switches vs routers.

## 1. Multiple access links et protocoles

Deux types de liens :

- Point-to-point : lien entre un switch Ethernet et un host ; PPP pour l'accès dial-up.

- Broadcast (fil ou radio partagé) : Ethernet « old-school », HFC upstream (cable), 802.11 wireless LAN, 4G/5G, satellite.

Quand des nœuds partagent un même lien, il faut un multiple-access protocol pour coordonner l'accès. Un seul canal broadcast partagé : deux émissions simultanées = interférence ; un nœud qui reçoit 2 signaux ou plus en même temps subit une collision.

Un multiple access protocol est un algorithme distribué qui décide quand un nœud peut émettre. La communication sur le partage du canal doit utiliser le canal lui-même : pas de canal « out-of-band » de coordination.

## Taxonomie des MAC protocols (complément (hors slides), K&R ; les slides 14 à 16 sont des images)

Famille | Principe | Exemples

Channel partitioning | canal divisé en parts fixes (temps, fréquence, code) | TDMA, FDMA, CDMA

Random access | canal non divisé, les collisions sont possibles et on s'en remet | ALOHA, slotted ALOHA, CSMA, CSMA/CD (Ethernet), CSMA/CA (WiFi)

Taking turns | les nœuds passent à tour de rôle | polling, token passing

Complément (hors slides) : efficacité maximale slotted ALOHA = 1/e ≈ 0,37 ; pure ALOHA = 1/(2e) ≈ 0,18. CSMA/CD = « écouter avant et pendant l'émission », abandon si collision détectée.

## 2. MAC address

- Identifiant unique attribué à une NIC ; sert à acheminer une frame d'une interface à une autre physiquement connectée (même subnet au sens IP).

- 48 bits (la plupart des LANs), écrite en hexadécimal (1 chiffre = 4 bits → 12 chiffres = 6 bytes). Exemple : 1A-2F-BB-76-09-AD.

- « Burned in » la ROM de la NIC, parfois modifiable par logiciel. Aussi appelée LAN, physical ou Ethernet address.

 | IP address | MAC address

Taille | 32 bits (IPv4) | 48 bits

Layer | 3 (network) | 2 (link)

Usage | forwarding entre réseaux | local : de interface à interface sur le même LAN

Notation | 128.119.40.136 | 1A-2F-BB-76-09-AD

Chaque interface d'un LAN a une adresse MAC unique et une adresse IP localement unique. Adresse MAC de broadcast : FF-FF-FF-FF-FF-FF.

## 3. ARP (Address Resolution Protocol)

Question : comment connaître l'adresse MAC d'une interface dont on connaît l'adresse IP ? Chaque nœud IP (host, router) d'un LAN a une ARP table : entrées <IP address ; MAC address ; TTL>. TTL = durée après laquelle le mapping est oublié, typiquement 20 minutes.

Déroulement : A veut envoyer un datagram à B (même LAN) ; l'adresse MAC de B n'est pas dans la ARP table de A.

- A broadcast une ARP query contenant l'IP de B ; destination MAC = FF-FF-FF-FF-FF-FF ; tous les nœuds du LAN la reçoivent.

- B répond à A avec une ARP response contenant son adresse MAC, en unicast (frame envoyée à la MAC de A).

- A reçoit la réponse et ajoute l'entrée de B dans sa ARP table (avec un TTL).

A = 137.196.7.23 / 71-65-F7-2B-08-53 ; B = 137.196.7.14 / 58-23-D7-FA-20-B0. Query : source MAC 71-65-..., source IP 137.196.7.23, target IP 137.196.7.14. Réponse : target MAC 58-23-D7-FA-20-B0. A stocke 137.196.7.14 → 58-23-D7-FA-20-B0.

ARP query = broadcast ; ARP reply = unicast. Seuls les nœuds du même LAN sont concernés. ARP table = L3→L2.

## 4. Trois tables à ne pas confondre

Table | Où | Associe

ARP table | hosts et devices L3 | adresse IP (L3) → adresse MAC (L2)

MAC (address) table | switches | adresse MAC → port / interface du switch

Routing table | routers | réseau IP destination → next hop / interface (calculée par routing algorithms)

## 5. Switches vs. routers

- Les deux sont store-and-forward.

- Routers : devices de network layer (examinent les headers L3, donc les IP) ; tables calculées par des routing algorithms.

- Switches : devices de link layer (examinent les headers L2, donc les MAC) ; table apprise par flooding et learning.

- Un switch traite des frames (couches 1 à 2) ; un router traite des datagrams (couches 1 à 3).

Complément (hors slides) : self-learning d'un switch. À la réception d'une frame, il apprend « MAC source ↔ port d'arrivée » ; si la MAC destination est connue, il forward sur ce port ; si elle est inconnue ou broadcast, il floode sur tous les ports sauf celui d'arrivée.

## 6. Points à signaler dans les slides

- Slide 11 : « 4G/4G » est une coquille pour 4G/5G (confirmé par l'étiquette de l'image « 4G/5G »).

- Slide 17 : le titre « Router with MAC address » et la définition « unique identifier assigned to a NIC » : chaque interface a sa MAC, un router en a donc une par interface.

- Slide 23 : le TTL de la ARP table de l'exemple est « 500 » (unité non précisée) alors que la slide 20 dit « typiquement 20 min » : retenir 20 min.

- Slides 12, 14, 15, 16 (MAC protocols taxonomy) : contenu en image non extrait ; la taxonomie ci-dessus est un complément.

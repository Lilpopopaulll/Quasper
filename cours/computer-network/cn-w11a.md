# W11a · TCP/UDP lab & Network layer overview (data plane, control plane, SDN)

Lab socket TCP/UDP (rappel) puis introduction à la couche réseau : rôle, fonctions, services (packetizing, forwarding, routing), data plane vs control plane, SDN, architecture d'un routeur.

## 1. Lab TCP et UDP (rappel)

Première partie : lab « TCP and UDP » sur les sockets Python (voir W10) : TCP socket flow (socket → bind → listen → accept → recv/send → close ; client : connect), UDP socket flow (sans connexion), fonctions client-serveur, s.sendall() (tout le contenu du buffer est transmis) et les exemples Client-Server Echo en TCP et en UDP. Les tailles de segment à retenir : TCP-segment header 20 B, UDP-segment header 8 B.

## 2. Network layer : vue d'ensemble

Le network layer (couche 3) traite les demandes du transport layer et les transmet au data link layer. Son rôle principal : déplacer les paquets de l'hôte émetteur à l'hôte récepteur. Côté sender il encapsule les segments dans des datagrammes et les passe au link layer ; côté receiver il livre les segments au transport layer. Les protocoles du network layer existent dans chaque équipement Internet : hôtes et routeurs. Il traduit aussi les adresses logiques et détermine la route de la source à la destination.

Transport = communication process-to-process (ports) ; Network = communication host-to-host (adresses IP).

## 3. Fonctions du network layer

- Routing : quand un paquet arrive sur un lien d'entrée du routeur, celui-ci le dirige vers le lien de sortie approprié (vers le routeur suivant sur le chemin).

- Logical addressing : le data link layer gère l'adressage physique, le network layer l'adressage logique (IP) ; l'en-tête ajouté au paquet contient les adresses logiques de l'émetteur et du récepteur.

- Fragmentation (packetization) : découper les paquets en unités plus petites qui traversent différents réseaux.

## 4. Services offerts

Service | Définition

Packetizing | encapsuler les données reçues des couches supérieures (payload) dans un paquet réseau à la source (header Hn + payload Ht) et les décapsuler à la destination

Forwarding | action de chaque routeur lorsqu'un paquet arrive sur une interface : le transférer vers un autre réseau attaché (unicast) ou plusieurs (multicast) ; de l'interface d'entrée vers l'interface de sortie

Routing | processus de déplacement des données d'un appareil à un autre ; choix du meilleur chemin grâce à des routing protocols qui coordonnent les routeurs

Un routeur possède une forwarding table : il examine un champ du header du paquet et s'en sert comme index dans la table ; la valeur trouvée indique l'interface de sortie.

## 5. Forwarding vs routing (analogie du voyage)

Forwarding : déplacer un paquet de l'input link d'un routeur vers le bon output link = franchir un seul échangeur. Routing : déterminer la route prise par les paquets de la source à la destination = planifier le voyage (routing algorithms).

## 6. Data plane et control plane

 | Data plane | Control plane

Portée | locale, par routeur | réseau entier (network-wide logic)

Rôle | décide comment un datagramme arrivé sur un input port est envoyé vers un output port | décide comment un datagramme est routé entre routeurs, de l'hôte source à l'hôte destination

Fonction | forwarding | routing

Deux approches du control plane : per-router control plane (algorithmes de routage traditionnels dans chaque routeur, qui interagissent entre eux) et SDN (Software-Defined Networking) : un remote controller (serveur distant) calcule et installe les forwarding tables dans les routeurs, via des Control Agents (CA).

## 7. Architecture d'un routeur

- Input port : line termination (physical layer : réception bit à bit), link layer protocol (ex. Ethernet), puis lookup + forwarding.

- Decentralized switching : avec les valeurs de header, on cherche l'output port dans la forwarding table en mémoire du port d'entrée (match plus action). Objectif : finir le traitement à la line speed.

- Input port queuing : si les datagrammes arrivent plus vite que le débit de transfert vers le switch fabric.

## 8. Network layer dans l'Internet

Fonctions d'hôte et de routeur : IP protocol (format du datagramme, adressage, conventions de traitement), ICMP (error reporting, « signaling » entre routeurs) ; routing protocols (path selection : OSPF, BGP) ou SDN controller, qui remplissent la forwarding table.

Ne pas confondre forwarding (local, rapide, data plane, nanosecondes) et routing (global, control plane). Et le network layer ne fait pas de multiplexage par numéro de port : c'est le transport layer.

# W10 · TCP reliability recap & Socket programming (Python)

Rappel de la fiabilité TCP (RTT, timeout, ACKs, fast retransmit) puis socket programming : définition, API Python (socket, bind, listen, accept, connect, send, recv), AF_INET, SOCK_STREAM vs SOCK_DGRAM, outils netstat/TCPView.

## 1. Rappel TCP (voir W9a / W9b)

La séance reprend, en recap, le header TCP (ports, seq #, ACK #, rwnd, checksum, flags), l'estimation du RTT et du timeout, le TCP sender simplifié, la génération des ACKs côté receiver (delayed ACK 500 ms, ACK cumulatif, duplicate ACK), les scénarios de retransmission (lost ACK, premature timeout, cumulative ACK) et le fast retransmit (3 duplicate ACKs → retransmission sans attendre le timeout).

Chiffres à retenir : UDP header = 8 B ; TCP header = 20 B minimum ; fast retransmit après 3 duplicate ACKs ; delayed ACK ≤ 500 ms ; exemple telnet Seq=42/ACK=79 → Seq=79/ACK=43 → Seq=43/ACK=80.

## 2. Qu'est-ce qu'un socket ?

Un processus envoie/reçoit des messages via son socket, analogue à une porte : le processus émetteur pousse le message dehors et compte sur l'infrastructure de transport de l'autre côté pour le délivrer au socket du processus récepteur. Deux sockets sont impliqués, un de chaque côté. Le socket est contrôlé par l'app developer côté application, le transport et en dessous par l'OS.

Un network socket est une structure logicielle dans un nœud réseau qui sert de point d'extrémité pour envoyer et recevoir des données. Sa structure et ses propriétés sont définies par une API. Un Internet socket désigne la combinaison d'une adresse IP et d'un numéro de port.

## 3. API Python : les fonctions de base

Fonction | Rôle

socket() | crée un nouveau socket (retourne un socket descriptor)

bind() | associe le socket à une adresse et un port

listen() | commence à écouter les demandes de connexion entrantes

accept() | accepte une connexion client et retourne un nouveau socket pour communiquer

connect() | établit une connexion vers un serveur distant

send() / recv() | envoie / reçoit des données

close() | ferme le socket

import socket                       # importer la bibliothèque
socket_out = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
#                          address family   socket type / protocol

L'API socket() crée un point d'extrémité et retourne un descripteur de socket. Avec ce descripteur, on peut bind un nom unique, listen et accepter des demandes de connexion clients.

## 4. Address family

- AF_INET : communication inter-processus sur la même machine ou des machines différentes, avec IPv4.

- AF_INET6 : support de IPv6 ; adresse de 128 bits (16 octets).

Le paramètre address family détermine le format de la structure d'adresse utilisée par les APIs socket.

## 5. Socket types

 | Stream (SOCK_STREAM) | Datagram (SOCK_DGRAM)

Protocole | TCP | UDP

Mode | connection-oriented : connexion de bout en bout via bind(), listen(), accept(), connect() | connectionless : pas de connexion de bout en bout

Fiabilité | données sans erreur ni duplication, reçues dans l'ordre d'envoi | pertes, duplications et désordre possibles ; aucune garantie de livraison

Données | flux d'octets (byte stream) | datagrammes = paquets indépendants

## 6. Flux d'un échange

TCP socket flow — Serveur : socket() → bind() → listen() → accept() → recv()/send() → close(). Client : socket() → connect() → send()/recv() → close().
UDP socket flow — Serveur : socket() → bind() → recvfrom()/sendto(). Client : socket() → sendto()/recvfrom() → close(). Pas de listen/accept/connect.

Le socket renvoyé par accept() est dédié à ce client ; le socket d'écoute reste disponible pour d'autres connexions. s.sendall() garantit que tout le contenu du buffer est transmis (alors que send() peut n'envoyer qu'une partie).

# Serveur TCP "echo" (esquisse)
s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.bind(("127.0.0.1", 5000))
s.listen()
conn, addr = s.accept()          # nouveau socket pour ce client
data = conn.recv(1024)
conn.sendall(data)               # renvoie l'écho
conn.close()

Le lab « Client-Server Echo » existe en deux versions : Server_TCP / Client_TCP et Server_UDP / Client_UDP.

## 7. Voir les ports ouverts

- Windows : commande netstat -an.

- TCPView (Sysinternals) : graphical netstat pour Windows (TCPView.exe).

## 8. Comparaison TCP / UDP côté programmation

Critère | TCP (SOCK_STREAM) | UDP (SOCK_DGRAM)

Handshake | oui (connect/accept) | non

Fonctions serveur | bind, listen, accept | bind seulement

Ordre / fiabilité | garantis | non garantis

Piège : accept() retourne un nouveau socket ; listen() ne crée rien, il met seulement le socket en écoute. bind() n'est pas obligatoire côté client (le système choisit un port).

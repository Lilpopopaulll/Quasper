# W9b · TCP in depth: walkthrough (suite de W9a)

Suite de W9a : parcours pas à pas d'une transmission TCP (encodage, connexion, segmentation, fiabilité, efficacité), MSS, ports ; les trois premières slides évoquent aussi l'exposition AIoT (Assignment 3).

## 0. Contexte du cours

Cette séance reprend le contenu TCP de W9a (segment, seq/ACK, RTT, sender, receiver, retransmission, fast retransmit : voir la fiche précédente) et ajoute un parcours en 4 parties d'une transmission TCP. Elle contient aussi une annonce administrative : AIoT Exhibition (Coex Center), inscription gratuite en ligne avant le 2 novembre 2026, thème « Network / Communication » ; Assignment No 3 = un résumé d'une page (ou une slide) de ce qu'on a appris au séminaire, avec les deux photos. Ce n'est pas un contenu d'examen technique.

## 1. Part 1 — Encoding

L'ordinateur stocke le texte sous forme de nombres : chaque caractère a un code unique (ASCII). TCP convertit chaque nombre en binaire (0 et 1) et envoie ces bits sur le fil.

Le caractère « C » a le code ASCII 67 = 01000011 ; c'est cet octet qui est envoyé dans le byte stream (cf. exemple telnet de W9a).

## 2. Part 2 — Connection setup

TCP est connection-oriented : un handshake (échange de messages de contrôle) initialise l'état du sender et du receiver avant tout échange de données. Les flags SYN (ouverture), FIN (fermeture) et RST (reset) du header gèrent la connexion.

Three-way handshake (standard) : client → SYN (seq = x) ; serveur → SYN+ACK (seq = y, ack = x+1) ; client → ACK (ack = y+1). La connexion est établie ; coût : 1 RTT avant les données (ce que UDP évite).

## 3. Part 3 — Segmentation

L'application écrit un flot d'octets dans le socket ; TCP le découpe en segments. MSS (Maximum Segment Size) : nombre maximal d'octets de données dans un segment (hors header).

- Le sequence number d'un segment = numéro du premier byte de ses données dans le byte stream.

- Chaque byte d'une connexion porte un numéro unique ; le seq # suivant = seq # + nombre d'octets de données.

- La window size annoncée donne, en bytes, la quantité que le sender peut avoir en vol.

Fenêtre = 10 000 B, segment = 500 B : jusqu'à 10 000 / 500 = 20 segments peuvent être en vol sans ACK. Seq=5001 (500 B) → le segment suivant porte Seq=5501, puis 6001, 6501, 7001.

## 4. Part 4 — Reliability

Quatre cas à savoir dessiner : no loss, packet loss, ACK loss, premature timeout / delay. La fiabilité repose sur la retransmission par timeout (RTO : Retransmission Timeout) et sur les ACKs cumulatifs.

Cas | Ce qui se passe

No loss | chaque segment est ACKed, SendBase avance

Packet loss | pas d'ACK → timeout (RTO) → retransmission du segment le plus ancien unACKed

ACK loss (Seq=92, ACK=100 perdu) | timeout, retransmission de Seq=92 ; le receiver ré-ACK 100

Premature timeout | retransmission inutile ; le receiver répond par un ACK cumulatif (ex. 120)

Cumulative ACK | un ACK=120 couvre un ACK=100 perdu : pas de retransmission

3 duplicate ACKs | fast retransmit sans attendre le RTO

Delayed ACK (RFC 5681) : le receiver attend jusqu'à 500 ms un deuxième segment in-order avant d'ACKer ; deux segments in-order → un seul ACK cumulatif ; out-of-order → duplicate ACK immédiat.

## 5. Efficiency

Efficacité = pipelining : envoyer plusieurs segments avant d'attendre un ACK (au lieu de stop-and-wait). La taille de fenêtre est limitée par le flow control (rwnd, bytes que le receiver accepte) et par le congestion control. Les ACKs cumulatifs et le delayed ACK réduisent le trafic de contrôle.

## 6. Rappels de formats

Ports (16 bits, 0–65 535) : 0–1023 pré-assignés IANA (HTTP 80, SMTP 25, FTP 21, Telnet 23, SSH 22) ; 1024–49151 réservés ; 49152–65535 privés. Header TCP : 20 octets minimum ; UDP : 8 octets. rwnd : nombre de bytes que le receiver accepte (flow control). ACK : seq # du prochain byte attendu.

Ne pas confondre MSS (octets de données par segment) et window size (octets en vol au total), ni numéro de segment et numéro de byte.

## 7. Estimation du timeout (rappel)

Le timeout doit dépasser le RTT, qui varie : on lisse plusieurs SampleRTT récents (retransmissions ignorées). Trop court = retransmissions inutiles ; trop long = réaction lente aux pertes. Formule standard : TimeoutInterval = EstimatedRTT + 4·DevRTT.

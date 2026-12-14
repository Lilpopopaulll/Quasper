# W9a · Transport layer: UDP recap & TCP reliability

Rappel UDP (header, checksum), principes du reliable data transfer, puis TCP en détail : segment, numéros de séquence, ACK, RTT, timeout, retransmission, fast retransmit.

## 1. Rappel : transport layer et multiplexage

Le transport layer fournit une communication logique de processus à processus (le network layer, lui, est host-to-host). Deux protocoles Internet : TCP (reliable, in-order, congestion control, flow control, connection setup) et UDP (unreliable, unordered, extension « no-frills » du best-effort IP). Services non disponibles : garanties de délai et de bande passante.

- UDP : demultiplexing avec le destination port uniquement.

- TCP : demultiplexing avec le 4-tuple (source IP, source port, dest IP, dest port).

- Multiplexing / demultiplexing existent à tous les layers.

## 2. UDP [RFC 768]

Header de 8 bytes : Source port (16 bits), Destination port (16 bits), Length (16 bits), Checksum (16 bits), puis le payload. Données = Total length − header length ; longueur max 65 535.

Internet checksum : additionner les mots de 16 bits ; tout carry-out du bit de poids fort est ajouté au résultat (wraparound) ; le checksum est le complément à 1 de la somme.

1110011001100110 + 1101010101010101 = 1 1011101110111011 → wraparound → 1011101110111100 (somme) → checksum = 0100010001000011.

Avantages d'UDP : pas de handshake (pas de RTT ajouté), fonctionne même quand le réseau est dégradé, checksum pour détecter les erreurs, base pour construire des fonctions applicatives (ex. HTTP/3).

## 3. Principes du reliable data transfer (rdt)

On fournit à l'application l'abstraction d'un reliable channel alors que le canal sous-jacent est unreliable (perte, corruption, réordonnancement). La complexité du protocole dépend fortement des caractéristiques de ce canal. Sender et receiver ne connaissent pas l'état de l'autre, sauf par échange de messages.

## 4. TCP overview

- Point-to-point : un sender, un receiver.

- Reliable, in-order byte stream : pas de « message boundaries ».

- Full duplex : flux bidirectionnel dans la même connexion.

- Cumulative ACKs et pipelining (la taille de fenêtre est fixée par congestion et flow control).

- Connection-oriented : handshake avant l'échange des données.

- Flow controlled : le sender ne submerge pas le receiver.

- MSS : maximum segment size. RFCs : 793, 1122, 2018, 5681, 7323.

## 5. TCP segment structure

Champ | Rôle

Source / dest port (16 bits chacun) | identifient les processus

Sequence number | numéro (dans le byte stream) du premier byte du segment, pas du segment

Acknowledgement number | seq # du prochain byte attendu ; bit A = c'est un ACK

Head len | longueur du header TCP

Flags : RST, SYN, FIN | gestion de la connexion

C, E | congestion notification

Receive window (rwnd) | flow control : nombre de bytes que le receiver accepte

Checksum | Internet checksum

Urg data pointer, Options | données urgentes, options (longueur variable)

Header TCP minimal = 20 bytes (UDP = 8 bytes).

Ports : 16 bits, donc 0 à 216−1 = 65 535. Pré-assignés IANA (well-known) : 0–1023 (HTTP 80, SMTP 25, FTP 21, Telnet 23, SSH 22). 1024–49151 : réservés / registered. 49152–65535 : privés.

## 6. Sequence numbers et ACKs

Chaque byte d'une connexion TCP a un numéro unique. L'espace de séquence côté sender se découpe en : sent & ACKed, sent, not-yet ACKed (in-flight), usable but not yet sent, not usable ; la fenêtre a une taille N. Les ACKs sont cumulatifs. Question classique : comment le receiver traite les segments out-of-order ? La spécification TCP ne le dit pas : à l'implémenteur.

Telnet : l'utilisateur sur A tape « C » → A envoie Seq=42, ACK=79, data='C'. B ACK et fait écho : Seq=79, ACK=43, data='C'. A ACK l'écho : Seq=43, ACK=80.

## 7. RTT et timeout

Le timeout doit être plus long que le RTT, mais le RTT varie. Trop court : timeout prématuré, retransmissions inutiles. Trop long : réaction lente à une perte. SampleRTT = temps mesuré entre l'envoi d'un segment et la réception de son ACK ; on ignore les retransmissions ; on lisse en moyennant plusieurs mesures récentes.

Standard (Kurose & Ross) : EstimatedRTT = (1−α)·EstimatedRTT + α·SampleRTT, α = 0,125 ; DevRTT = (1−β)·DevRTT + β·|SampleRTT − EstimatedRTT|, β = 0,25 ; TimeoutInterval = EstimatedRTT + 4·DevRTT.

## 8. TCP sender (simplifié)

- Data reçue de l'application : créer un segment avec seq # (premier byte), démarrer le timer s'il ne tourne pas (il suit le plus ancien segment unACKed).

- Timeout : retransmettre le segment qui a expiré, relancer le timer.

- ACK reçu : si ça acquitte des segments jusque-là unACKed, mettre à jour ce qui est ACKed ; relancer le timer s'il reste des segments unACKed.

## 9. TCP receiver : génération des ACKs [RFC 5681]

Événement au receiver | Action

Segment in-order attendu, tout le reste déjà ACKed | Delayed ACK : attendre jusqu'à 500 ms le segment suivant, sinon envoyer l'ACK

Segment in-order attendu, un autre segment a un ACK en attente | Envoyer immédiatement un seul ACK cumulatif pour les deux

Segment out-of-order (seq # plus haut que prévu) : gap détecté | Envoyer immédiatement un duplicate ACK (seq # du prochain byte attendu)

Segment qui comble partiellement ou totalement le gap | ACK immédiat si le segment commence au bas du gap

## 10. Scénarios de retransmission

- Lost ACK : A envoie Seq=92 (8 bytes), B répond ACK=100 qui est perdu ; timeout chez A → retransmission de Seq=92 ; B renvoie ACK=100.

- Premature timeout : A envoie Seq=92 (8 bytes) puis Seq=100 (20 bytes) ; le timer expire avant l'arrivée des ACKs 100 et 120, A retransmet Seq=92 ; B répond par un ACK cumulatif 120. SendBase passe de 92 à 100 puis 120.

- Cumulative ACK : l'ACK=100 est perdu, mais l'ACK=120 arrive avant le timeout → rien n'est retransmis.

## 11. TCP fast retransmit

Si le sender reçoit 3 ACKs supplémentaires (triple duplicate ACKs) pour la même donnée, il retransmet immédiatement le segment unACKed de plus petit seq #, sans attendre le timeout : 3 segments reçus après le segment manquant indiquent que celui-ci est probablement perdu.

Fenêtre 10 000 B, segments de 500 B : Seq=5001 arrive, Seq=5501 est perdu ; les segments 6001, 6501, 7001 génèrent chacun ACK=5501 (3 dup ACKs) → A retransmet Seq=5501.

Un seul duplicate ACK ne déclenche rien : il en faut trois (en plus de l'ACK d'origine). Le seq # est un numéro de byte, jamais un numéro de segment.

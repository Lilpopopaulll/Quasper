# W15a · Physical layer: functions, media, transmission modes, topologies (+ infos examen)

Infos pratiques du final exam, rappel LLC/MAC, puis physical layer : fonctions, data rate, guided et unguided media, line configuration, simplex/half/full duplex, topologies (bus, star, mesh, tree, ring, hybrid).

## 0. Infos pratiques sur l'examen (slides 7-8)

- Date : mercredi 16-12-2026 (Week 16-1). Mode : online exam, apporter son laptop ; téléphone interdit.

- 30 marks, durée 45 minutes, l'examen commence 7 minutes après le début de la classe.

- Types : MCQs, numerical, logical, conceptual et scenario based, « select best one or multiple », fill in the blanks.

- Règles : calculatrice physique autorisée, calculatrice de mobile interdite ; pas d'Internet, ChatGPT ni autre IA ; en cas de problème, rester assis et lever la main.

- Classe 15-2 : pas de cours physique ; le professeur dépose une vidéo de recap.

La slide dit « Total Marks = 45 Minutes s » : coquille, il faut lire durée = 45 minutes (le total est de 30 marks).

## 1. Rappel : LLC et MAC

LLC : flow control, error control et une partie du framing, regroupés dans une sous-couche. MAC : méthode d'accès propre à chaque LAN (Ethernet…) et adressage. Le framing est géré dans les deux sous-couches. Rappels : 2D parity (détecte et corrige 1 bit), CRC (division modulo 2, voir W14a), MAC address 48 bits (voir W14b).

## 2. Physical layer : vue d'ensemble

Couche la plus basse de l'OSI : représentation physique et électrique du système (connecteurs, câbles, prises, récepteurs). Elle envoie les bits bruts (flux de données non structurés) d'un device à un autre sur un medium physique, et définit comment 0 et 1 sont encodés en signaux (électriques, optiques, radio). Elle définit aussi les caractéristiques de l'interface entre le device et le medium.

## Fonctions

- Data rate : nombre de bits par seconde.

- Synchronization of bits (horloges émetteur/récepteur).

- Choix du transmission medium et du mode de transmission (direction).

- Physical topology (mesh, star, bus, ring).

- Physical medium and interface ; line configuration (point-to-point ou multi-point).

- Encoding and signaling (line coding), physical media, data transmission rules.

Représentation des bits : le physical layer voit un flux de 0 et 1 sans interprétation ; pour être transmis, ils doivent être encodés en signaux électriques ou optiques.

## 3. Data transfer rate

Data rate = quantité de données transmises / temps total (D = A/T). 1 byte = 8 bits, donc MBps × 8 = Mbps.

50 Megabytes en 4 minutes : 4 × 60 = 240 s ; 50/240 = 0,208 MBps ; × 8 = ≈ 1,67 Mbps (calcul exact 0,2083 × 8 = 1,6667).

La slide donne 1,664 Mbps car elle arrondit d'abord à 0,208 avant de multiplier ; la valeur exacte est 1,667 Mbps. Ne pas confondre MBps (bytes) et Mbps (bits) : toujours convertir.

## 4. Transmission media

Type | Description | Usages

Twisted pair UTP (unshielded) | 2 fils de cuivre isolés torsadés ; sans blindage | téléphonie

Twisted pair STP (shielded) | gaine spéciale (tresse de cuivre ou feuille) contre les interférences externes | Ethernet haut débit, lignes téléphoniques voix/données

Coaxial cable | 2 conducteurs sous isolant (PVC/Teflon) ; modes baseband (bande dédiée) et broadband (bande divisée en plages) | cable TV, télévision analogique

Optical fiber | cœur de verre ou plastique entouré d'un cladding moins dense | très gros volumes de données

Guided media = wired / bounded (twisted pair, coaxial, fiber). Unguided media = wireless / unbounded : aucun medium physique, les signaux électromagnétiques se propagent dans l'air.

Signal (unguided) | Fréquences | Caractéristiques | Usages

Radio waves | 3 kHz – 1 GHz | faciles à générer, traversent les bâtiments, antennes pas forcément alignées | radios AM/FM, téléphones sans fil

Microwaves | 1 GHz – 300 GHz | line-of-sight : antennes alignées ; portée proportionnelle à la hauteur de l'antenne | téléphonie mobile, distribution TV

Infrared | 300 GHz – 400 THz | très courte distance, ne traverse pas les obstacles (évite les interférences entre systèmes) | télécommandes, souris, clavier, imprimante

Signalements : (1) la slide fibre parle de « refraction of light » ; le principe est la réflexion totale interne (total internal reflection) dans le cœur, rendue possible par un cladding d'indice de réfraction plus faible ; (2) la slide UTP dit qu'il bloque les interférences « sans blindage » : c'est la torsade des paires qui limite les interférences, le STP ajoute un blindage ; (3) « Start topology » (slide 36) = Star.

## 5. Line configuration et transmission mode

- Point-to-point : une ligne dédiée entre deux devices. Multi-point : une ligne à laquelle plusieurs devices sont connectés.

Mode | Principe | Exemples

Simplex | un seul device émet, l'autre ne fait que recevoir | clavier, moniteur, diffusion TV et radio

Half-duplex | les deux émettent et reçoivent, mais un à la fois | walkie-talkie, voie ferrée unique

Full-duplex | les deux émettent et reçoivent simultanément | téléphone, applications de chat

## 6. Physical topologies

Topologie | Description | Points clés

Bus | tous les devices sur un seul câble (backbone) | si le backbone tombe, tout le réseau tombe : non robuste

Star | tous les devices reliés à un hub / point central | la panne du centre isole tout, la panne d'un lien n'isole que ce device

Mesh | chaque device relié à chaque autre par un canal dédié | robuste mais câblage lourd

Tree | variation de la star, flux de données hiérarchique | étoiles reliées en hiérarchie

Ring | anneau, chaque device connecté à exactement deux voisins | les données circulent dans l'anneau

Hybrid | combinaison de plusieurs topologies | réseaux réels

Complément (hors slides) : mesh complet de n devices = n(n−1)/2 liens et n−1 ports par device. Ex. n = 5 → 10 liens, 4 ports par device.

## 7. Points à signaler dans les slides

- « Total Marks = 45 Minutes s » (coquille, durée = 45 min) ; 1,664 vs 1,667 Mbps (arrondi intermédiaire) ; « refraction » pour la fibre (réflexion totale interne) ; « Start Topology » (Star).

- La slide 15 range « error detection » parmi les fonctions du physical layer ; en pratique elle relève du data link layer (CRC dans le trailer des frames) : à l'examen, suivre la logique « error control = data link ».

- Slide 13 / 17 : même idée (interface avec le medium, encodage) ; ne pas y chercher de contenu supplémentaire.

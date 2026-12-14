# L25b · Mixture of Experts (MoE)

MLLM et limite du connector, motivation de MoE (efficacité de calcul), experts FFNN + router, dense vs sparse, MoE pour les vision models (Batch Priority Routing), Uni-med (connector-MoE).

## 1. Contexte : Transformers et MLLM

- Transformer (Vaswani 2017, « Attention Is All You Need ») : repose sur la self-attention, qui permet une parallélisation efficace et de meilleures performances que les modèles séquentiels classiques (RNN, LSTM).

- MLLM (Multimodal Large Language Model) : intègre et raisonne sur des données visuelles et textuelles (inputs hétérogènes : image I et texte T). Un vision encoder alimente le LLM (exemple : LLaVA).

- Exemple RAP (slide 4) : un object detector localise les objets, l'image est découpée en entités, chaque objet sert à une image-to-image retrieval dans une vector database, puis le multimodal LLM répond avec les chunks récupérés.

## 2. Limite des MLLM : le connector

Les travaux récents se concentrent sur les composants du LLM (embedding layers, transformer avec attention et feed-forward, decoding) mais négligent le connector qui fait le pont entre les modalités. Les approches MoE existantes visent aussi les composants du langage et ignorent le potentiel d'un connector amélioré.

Hypothèse | Idée

Synergy hypothesis | Toutes les tâches partagent les mêmes adaptations multi-tâches ; elles se renforcent

Conflict hypothesis | Le partage empêche le partage de connaissance entre tâches (elles s'opposent)

Conflict-synergy coexist | Conflit et synergie coexistent : c'est la position défendue par Uni-med

Conséquence : un connector entièrement partagé ne s'adapte pas aux features modales diverses requises par chaque tâche (tug-of-war problem).

## 3. Motivation de MoE

Computational efficiency : un modèle peut avoir un bien plus grand nombre de paramètres tout en gardant un coût de calcul par token faible, ce qui améliore l'efficacité du training et de l'inference. Cela vient du fait qu'un router active seulement un petit sous-ensemble d'experts pour chaque input, au lieu d'activer tous les paramètres comme un dense model.

## 4. Qu'est-ce qu'un MoE ?

Architecture de machine learning qui découpe un problème complexe en sous-problèmes et assigne chacun à un modèle « expert » spécialisé. Au lieu d'un gros modèle qui apprend tout, plusieurs modèles plus petits (les experts) + un gating network qui décide quels experts activer.

Composant | Rôle

Experts (FFNN, Feed Forward Neural Networks) | Réseaux spécialisés pour certains patterns, types d'input ou tâches. Chacun peut se concentrer sur une modalité (image, texte), une tâche (classification, segmentation) ou une sortie (valeur numérique, caption).

Router / gate network | Détermine quels tokens vont à quels experts. Réseau de type classifieur (c'est aussi un FFNN) ; sort des poids / probabilités qui fixent la contribution de chaque expert à la prédiction finale et sert à choisir l'expert le plus adapté.

Sortie MoE (complément, hors slides) : y = somme sur i de g_i(x) · E_i(x), avec g = softmax(W_g x) ; en sparse, seuls les top-k g_i sont non nuls.

## 5. Dense vs sparse

- Dense : le FFNN d'un Transformer classique est « dense » : tous ses paramètres (weights et biases) sont activés ; rien n'est laissé de côté pour calculer la sortie.

- Sparse : n'active qu'une fraction des paramètres totaux ; étroitement lié aux MoE.

- Dans un Transformer MoE, la couche FFNN dense est remplacée par plusieurs experts FFNN + un router (schéma de Maarten Grootendorst).

## 6. MoE pour les vision models

- MoE est une technique disponible pour les modèles de langage afin de généraliser les tâches IA.

- Les vision models comme ViT reposent sur des architectures Transformer : ils peuvent donc utiliser MoE.

- Batch Priority Routing : pour garder la capacité faible, le réseau attribue des scores d'importance aux patches et traite d'abord les plus importants ; les patches en overflow sont en général les moins importants.

## 7. Existing work : connector-MoE

- Uni-med (Zhu et al., NeurIPS 2024) : « unified medical generalist foundation model for multi-task learning via connector-MoE » ; mixture of projection experts pour aligner les espaces d'embedding visuel et langage et atténuer le tug-of-war problem.

- Med-MoE (Jiang et al., 2024) : mixture of domain-specific experts pour des VLM médicaux légers.

- MedMoE (Chopra et al., 2025) : modality-specialized mixture of experts pour la compréhension vision-langage médicale.

## 8. Compléments (hors slides)

- Load balancing : sans régulation, le router peut envoyer presque tout vers quelques experts (expert collapse). Remèdes usuels : auxiliary load-balancing loss, bruit dans le gating, capacity factor par expert. Les slides n'en parlent pas explicitement ; seul le Batch Priority Routing (gestion d'overflow) est vu.

- Top-k routing : le router garde les k meilleurs experts par token (k = 1 ou 2 fréquent). Valeur de k non donnée dans les slides.

- Avantage : capacité (paramètres) élevée à coût de calcul constant. Limites : mémoire (tous les experts doivent être chargés), instabilité d'entraînement, déséquilibre de charge.

Erreurs apparentes dans les slides : slide 2 « CONTENET » (= CONTENT) ; slides 10 et 11 contiennent le même texte dense / sparse ; slide 7 répète la définition du MLLM de la slide 5. Aucun chiffre (nombre d'experts, k) n'est donné : n'en invente pas.

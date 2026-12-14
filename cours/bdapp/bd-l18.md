# L18 · Advanced RAG, promptable models, foundation models et CLIP zero-shot

Retrieval + Embedding dans un framework multimodal XAI, techniques RAG avancées (Multi-Query, RAG-Fusion, decomposition), promptable models (SAM), pretraining massif, CLAF, zero-shot avec CLIP, AutoSpineAI.

## 1. Retrieval + Embedding module (quiz slide 3)

Dans le framework hybride multimodal XAI, ce module aligne les embeddings image-texte et récupère les top-k rapports pertinents pour soutenir le raisonnement et la report generation en aval (réponse B, claire dans le texte du quiz).

- Faux : génère directement des masques de segmentation ; remplace le decoder et classifie via des graph databases ; supprime le prompt processing.

## 2. Advanced RAG (quiz slide 4)

Un RAG conventionnel récupère des documents selon la requête et les donne comme contexte au LLM. Pour les questions complexes :

Technique | Contribution principale

Multi-Query Retrieval | Génère plusieurs requêtes alternatives : meilleure couverture, perspectives sémantiques variées

RAG-Fusion | Combine les résultats de plusieurs requêtes par ranking, ex. Reciprocal Rank Fusion (RRF)

Query Decomposition | Découpe une question complexe en sous-questions : retrieval ciblé, raisonnement systématique

Contextual Retrieval and Refinement | Reranking, relevance filtering, context optimization avant la génération

RRF (complément (hors slides)) : score(d) = Σ 1 / (k + rank_i(d)), k souvent = 60.

Les quatre techniques sont décrites comme valides : si le QCM est « which can enhance an advanced RAG », toutes sont correctes (déduit, aucun choix n'est marqué faux).

## 3. Q3 slide 5 : « What is this AI structure for? »

Choix : SAM Decoder / SSM / Mamba / Decoder of foundation model. La figure n'est pas lisible dans le markdown.

Réponse non déductible : à revoir sur le PDF (schéma). Ne pas deviner.

## 4. Promptable AI models (quiz slides 6-7)

Exemple : Segment Anything (SAM), Kirillov et al., ICCV 2023. Importance :

- Meilleure généralisation zero-shot et few-shot.

- Adaptation interactive et flexible.

- Moins de task-specific retraining.

- Faux : « séparer un modèle par tâche ».

## 5. Pourquoi un pretraining massif ? (quiz slide 8)

- Pour apprendre des universal representations et généraliser entre domaines et tâches : réponses B et D (déduites).

- Faux : se spécialiser sur un seul dataset ; supprimer les interactions par prompt.

Foundation models : de systèmes simples spécifiques à une tâche vers une intelligence générale, multimodale, qui voit, lit, écoute, comprend, raisonne, crée et agit.

## 6. Multimodal RAG pour clinical report generation (Q7, slides 9-10)

- Un domain-specific VLM génère des captions d'image qui enrichissent la requête de retrieval.

- CLIP + cross-modal alignment relient features visuelles et textuelles (CLIP-Aligned Fusion, CLAF).

- Embeddings sémantiques + CLIP et vector databases retrouvent les documents cliniques.

- Contextual prompt injection combine preuves retrouvées et disease predictions pour guider le rapport.

La slide 10 indique « Corrected students' marks +1.5 partial grades » : la question a été corrigée à l'amphi, tous les éléments sont à considérer comme corrects (déduit).

## 7. Contextual Engineering Prompt (Q8, slide 11)

- Guide le LLM vers un structured radiology report selon un template prédéfini.

- Intègre la connaissance retrouvée par RAG et les résultats de classification dans le contexte.

- Faux : remplace le retrieval ; laisse le LLM ajouter librement des findings hors contexte.

## 8. VLM et zero-shot (slides 14-21)

Zero-shot Recognition and Classification : utiliser le langage, pas des labels, pour reconnaître n'importe quoi, même des catégories jamais vues. Décrire avec du texte, reconnaître sans entraînement (CLIP, ICML 2021).

Principe CLIP (complément (hors slides)) : similarité (cosine) entre embedding de l'image et embeddings de prompts texte (« a photo of a [classe] ») ; la classe au score maximal est prédite.

Slides 20-21 : « CLIP family ecosystem 2021 → 2025 » et « Vision-Language and Multimodal AI Roadmap 2021 → 2025 » (figures, pas de texte).

## 9. AutoSpineAI

Lightweight Multimodal CAD Framework for Lumbar Spine MRI Assessments (Salem et al., IEEE EMBS BHI 2025).

# L21 · AutoSpineAI, Hybrid Retrieval (VD + KG), SR-MKG et Agentic AI / MCP

AutoSpineAI (mxbai-embed-large), Hybrid Retrieval Agentic RAG avec Vector Database + Knowledge Graph, SR-MKG, cosine similarity, scores Dice/IoU, Agentic AI et MCP.

## 1. AutoSpineAI (slides 3-4)

Lightweight Multimodal CAD Framework for Lumbar Spine MRI Assessments (Salem et al., IEEE EMBS BHI 2025). La slide 4 mentionne l'embedding model mxbai-embed-large (utilisé pour la partie retrieval texte).

Le slide ne montre que des figures : le détail de l'architecture (segmentation + retrieval + report) est à relire sur le PDF. Ici seuls les éléments textuels sont repris.

## 2. Hybrid Retrieval (Agentic RAG) : VD + KG (slide 5)

- VD = Vector Database : recherche par similarité sémantique d'embeddings.

- KG = Knowledge Graph : entités et relations explicites, retrieval structuré.

- Hybride = combine les deux pour couvrir similarité sémantique et relations structurées (complément (hors slides)).

- Agentic : un agent choisit / enchaîne les sources de retrieval.

## 3. SR-MKG (slides 6-11)

Self-Refining Medical Knowledge Graph via LLM-based Topological Confidence Scoring for Radiological Reports of Lumbar Spinal Stenosis (Raza et al., IDAP 2025).

- Knowledge graph médical construit à partir de rapports radiologiques.

- Self-refining : le graphe est raffiné automatiquement.

- Topological confidence scoring par un LLM : un score de confiance selon la structure (topologie) du graphe (interprétation du titre ; détails dans les figures).

## 4. Cosine similarity en KG retrieval (slide 8)

cos(A, B) = (A · B) / (‖A‖ · ‖B‖), valeur dans [−1, 1] ; plus proche de 1 = plus similaire.

Sert à comparer l'embedding de la requête à ceux des nœuds / triplets du graphe et à classer les résultats (complément (hors slides) pour l'usage exact).

## 5. Major retrieval techniques (slide 9)

Slide sous forme de figure (référence SR-MKG). Rappel L18 : Multi-Query, RAG-Fusion (RRF), Query Decomposition, Contextual Retrieval and Refinement.

## 6. Résultats de segmentation (slide 12)

Dice | IoU

0.936 | 0.883

0.921 | 0.858

0.93 | 0.877

0.922 | 0.86

Dice = 2|A∩B| / (|A| + |B|) ; IoU = |A∩B| / |A∪B| (complément (hors slides)). Dice ≥ IoU toujours : cohérent avec le tableau.

La slide ne dit pas à quelle structure ou quel modèle chaque paire correspond (figure). Ne retiens que l'ordre de grandeur (Dice ≈ 0,92-0,94, IoU ≈ 0,86-0,88).

## 7. Agentic AI et MCP (slide 12)

Thèmes listés sous « Agentic AI and MCP ? » :

- Multimodal Integration

- Data Fusion Benefits

- Dynamic Task Chaining

- Active Feedback Loops

- Clinical Integration

MCP = Model Context Protocol (complément (hors slides)) : protocole standard pour connecter un LLM / agent à des outils et sources de données.

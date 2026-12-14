# L23 · Model Context Protocol (MCP)

Recap en 6 questions (RAG nécessaire ?, KG retrieval traditionnel vs embedding, contextual engineering, RAG radiologique, ChromaDB k=4, GraphRAG multi-hop), puis MCP : host / client / server, agents multiples et applications biomédicales (DeepSpine, LSA, CXA, MRI-CARDAIX).

## 1. Recap : les 6 questions de révision (SSM Review)

Les slides 3 à 8 sont des questions de quiz. Certaines options sont illisibles dans l'extraction : les réponses ci-dessous sont celles qui découlent du contenu.

Q | Sujet | Bonne(s) réponse(s)

Q1 | « RAG is always necessary when using an LLM with a dataset not seen in training or fine-tuning ? » (vrai/faux) | Faux (déduit)

Q2 | Traditional KG retrieval vs Embedding-based KG retrieval | A et C

Q3 | Techniques de Contextual Engineering | B et C

Q4 | Rôle du RAG dans le rapport radiologique (lab L20) | B (grounding)

Q5 | Ce que renvoie ChromaDB pour retrieve(question, k=4) | C

Q6 | Pourquoi GraphRAG répond aux questions multi-hop | D

## Q1 : le RAG est-il toujours nécessaire ?

Non. Le RAG n'est pas toujours nécessaire pour utiliser des données absentes de l'entraînement : on peut aussi fine-tuner, ou placer directement le texte dans le contexte si c'est petit. Référence : Lewis et al., NeurIPS 2020 (« Retrieval-augmented generation for knowledge-intensive NLP tasks »).

Erreur apparente : les options A / B de Q1 ne sont pas lisibles ; la réponse « faux » est déduite (le mot « always » rend l'énoncé faux), pas lue sur le slide.

## Q2 : KG retrieval traditionnel vs embedding-based

- Traditional : suit les relations explicites du graphe.

- Embedding-based : trouve des entités sémantiquement proches (similarité de vecteurs), même avec des mots différents.

- Faux : « embedding-based suit directement les relations sans similarité » (B) ; « traditional exige des embeddings » (D).

## Q3 : Contextual Engineering

Bonnes réponses : intégrer des connaissances récupérées et de l'info spécifique à la tâche dans le contexte (B) et donner des instructions et contraintes structurées (C). Faux : générer sans contexte externe ni contraintes (A) ; remplacer le LLM par une vector DB (D).

## Q4 : RAG dans le lab radiologique

Bonne réponse : le RAG ancre le rapport dans des rapports MIMIC-CXR récupérés, ce qui réduit les hallucinations. Faux : fine-tuner LLaVA à chaque radio ; remplacer DenseNet-121 pour les 14 pathologies ; rehausser le contraste (c'est le rôle de CLAHE).

Erreur apparente : le titre de Q4 (« distinguish the two KG retrieval approaches ») est une copie de Q2 ; les options portent en réalité sur le RAG du lab (LLaVA, MIMIC-CXR, DenseNet-121). Réponse retenue d'après les options : B.

## Q5 : ChromaDB, retrieve(question, k=4)

Renvoie les 4 chunks dont les embeddings sont les plus proches de la question, avec URL et distance (notebook 01_vector_rag_web_agent.ipynb, nomic-embed-text + ChromaDB, Practical Session 2). Pas une réponse finale du LLM, pas des triplets de KG, pas une recherche par mots-clés exacts.

## Q6 : GraphRAG et multi-hop

GraphRAG suit des arêtes explicites entité-relation et relie des faits à travers plusieurs rapports ; le vector RAG classique rate souvent ces questions multi-hop. Ce n'est pas une question de dimension d'embedding, de documents entiers ou d'absence de LLM. Référence : Edge et al., arXiv:2404.16130 (2024), « From local to global: A Graph RAG approach to query-focused summarization ».

## 2. Agentic AI et MCP

Slide 9 : thèmes de l'évolution vers l'IA agentique : Multimodal Integration, Data Fusion Benefits, Dynamic Task Chaining, Active Feedback Loops, Clinical Integration.

MCP fournit une manière standardisée pour les applications IA de se connecter à des outils, ressources et capacités externes via des MCP servers.

Composant | Définition (slide 11)

MCP Host | L'application dans laquelle le système d'IA opère

MCP Client | Gère la communication avec les MCP servers

MCP Server | Expose des capacités via un protocole standardisé

Progression montrée : AI model, puis système multi-agents activé par MCP (« MCP Leads Multi-Agents »).

## 3. Applications biomédicales (slides 14 à 20)

- DeepSpine : chatbot de raisonnement agentique basé sur MCP et LLM pour l'analyse et le diagnostic automatisés des pathologies d'IRM lombaire.

- AISSLab_BioMed VQA Chatbot : Lumbar Spine Agent (LSA), Chest X-ray Agent (CXA, avec MK-VLM), MRI-CARDAIX (IRM cardiaque, cadre CAD multi-agents, analyse de la fibrose myocardique avec le modèle à 17 segments).

- Les slides affichent aussi des métriques de segmentation (Dice, IoU, p. ex. Dice 0,936 / IoU 0,883) : ce sont des valeurs de figure, sans enjeu de calcul.

## 4. Complément (hors slides)

complément (hors slides) : les slides ne détaillent pas les points suivants ; ils viennent de la spécification MCP générale.

- Trois primitives côté server : Tools (fonctions que le modèle peut appeler), Resources (données en lecture, contexte), Prompts (gabarits de prompts réutilisables).

- Messages : MCP s'appuie sur JSON-RPC 2.0 (requests, responses, notifications).

- Transports : stdio (serveur local en sous-processus) et Streamable HTTP (serveur distant ; remplace l'ancien HTTP+SSE).

- Cycle : initialisation (négociation de version et de capacités), puis découverte (liste des tools), puis appels.

- Idée générale : MCP résout le problème « M x N » (chaque application x chaque outil) en une interface commune.

- Lab du cours : serveur FastMCP (Python), voir Practical Session 6.

## 5. Erreurs et incertitudes à retenir

1) Q1 : réponse « faux » déduite, options non lisibles. 2) Q4 : titre incohérent (copie de Q2), réponse tirée des options. 3) Numéros de page de l'agenda (09, 21) et de slides non alignés (le dernier slide porte le numéro 25). 4) Q2 et Q3 à choix multiples (deux bonnes réponses) : à l'examen, QCM à une seule réponse attendue.

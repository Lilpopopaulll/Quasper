# L20 · Building LLM applications (Practical Session)

LLM et hallucination, prompt engineering (4 bonnes pratiques, 4 composants), RAG en 3 étapes (chunking, embeddings, cosine similarity), lab radiologique (CLAHE + DenseNet-121 + ChromaDB + LLaVA), aperçu MCP et plateformes no-code.

## 1. Introduction to LLMs

Un LLM (Large Language Model) est un modèle de deep learning entraîné sur de très gros corpus de texte : il comprend, génère et traduit le langage humain.

Limite clé : un LLM est borné par son training data cutoff. Sans source externe, il peut produire des réponses plausibles mais fausses ou périmées : c'est l'hallucination. D'où les techniques d'augmentation (RAG) pour la fiabilité en production.

Les chatbots modernes (Grok, ChatGPT Search, Perplexity) utilisent une approche RAG en temps réel : ils récupèrent d'abord des documents web / base de données, les injectent dans la context window du LLM, avec des citations de sources.

## 2. Prompts et Prompt Engineering

Un prompt = instructions + contexte passés au modèle pour accomplir une tâche. Il se compose de 4 éléments :

- Instructions (la tâche)

- Context

- Input data

- Output indicator (où le modèle doit écrire)

Classify the text into neutral, negative or positive / Text: I think the food was okay. / Sentiment: → « Sentiment: » est l'output indicator.

Best practice | Idée | Exemple (slide)

1. Clear Instructions | Tâche, format, contraintes explicites ; verbes d'action (Summarize, Extract, Generate) | Extract the main findings ... in bullet points

2. Provide Context | Donner le background avant la requête principale | You are reviewing a machine learning paper. Summarize the methodology section.

3. Define a Role | Faire jouer un rôle (Expert Data Scientist, Academic Reviewer) pour façonner ton et connaissances | As a senior ML researcher, critique ...

4. Few-Shot Learning | 1 à 3 exemples du format entrée/sortie voulu | Input: AI trends → Output: 1. Generative AI 2. Multimodal Models

## 3. RAG : Retrieval-Augmented Generation

Problème : le LLM manque de connaissances temps réel, spécifiques à un domaine ou propriétaires, d'où erreurs factuelles et hallucinations. Solution : connecter le LLM à une base de connaissances externe à jour (bases de données, documents, articles) pour obtenir des réponses grounded.

Étape | Nom | Contenu

1 | Retrieval | La requête de l'utilisateur sert à chercher les documents / extraits pertinents

2 | Augmentation | Le contexte récupéré est combiné à la requête d'origine : prompt enrichi

3 | Generation | Le LLM génère une réponse factuelle à partir du prompt augmenté

## Indexation des documents (mécanique)

- Loading & Chunking : rapports cliniques découpés en chunks de 500 tokens avec 100 tokens d'overlap.

- Dense Vector Embedding : chaque chunk passe par mxbai-embed-large et devient un vecteur sémantique 1024-D.

- Vector Similarity Search : Cosine Similarity entre le vecteur de la requête et ceux des documents.

Cosine similarity(q, d) = (q · d) / (||q|| · ||d||) (complément : formule standard, non écrite sur les slides)

## 4. Lab : Multimodal Report Generation (Session 1)

CLAHE + DenseNet-121 (14 labels) → ChromaDB + ContextualCompressionRetriever → LLaVA Report

- CLAHE : prétraitement de l'image (rehaussement de contraste, déduit de L23 Q4 ; non détaillé dans L20).

- DenseNet-121 : classifieur, 14 labels (pathologies thoraciques), produit des probabilités.

- ChromaDB (vector DB) + ContextualCompressionRetriever : récupère les Top-K findings MIMIC-CXR.

- Top-K findings + probabilités DenseNet-121 sont injectés dans un PromptTemplate ; LLaVA (VLM) génère le rapport selon 6 sections cliniques standard.

Le RAG ne remplace pas DenseNet-121 et ne ré-entraîne pas LLaVA : il ancre le rapport dans des rapports réels, ce qui réduit les hallucinations.

## 5. Agentic AI et aperçu MCP

Model Context Protocol (MCP) : intégration standardisée d'outils et de données pour les agents IA. Analogie du slide : un « USB-C port » universel reliant des LLM Hosts (Claude Desktop, IDEs) à des serveurs médicaux, bases de données et modèles d'imagerie. Traité en profondeur en Practical Session 6 (serveur custom FastMCP en Python). Démo : serveur « Chest Expert » MCP intégré à un chatbot Claude temps réel. Voir fiche L23.

## Plateformes no-code / low-code d'orchestration d'agents

Outil | Caractéristique

n8n | Fair-code, automatisation par nœuds ; AI Agent, Tool Calling, Memory, Webhook triggers natifs

Langflow | IDE visuel drag-and-drop construit sur LangChain ; prototypage rapide RAG et multi-agents

Make.com | Automatisation cloud visuelle, 1 000+ apps d'entreprise reliées à OpenAI / Claude / endpoints HTTP

Autres références citées sans détail : Vision Agent (Andrew Ng, landing.ai), Agentic Chatbot (chapitre Springer).

## 6. Plan du cours (slide 3) et erreurs apparentes

Parcours annoncé : S1 LLMs, Prompting & Basic RAG ; S2 Vector DBs & GraphRAG ; S3 Multimodal Embeddings (CLIP) ; S4 Advanced RAG & Evaluation ; S5 AI Agents, ReAct & LangGraph ; S6 MCP.

Incohérence apparente de numérotation : le titre dit « Practical Session 03 », mais le contenu (LLMs, prompting, RAG de base, lab) correspond à la Session 1 du plan (« Session 1 End-to-End Lab Architecture »), alors que la Session 3 du plan est CLIP. Pour un QCM, se fier au contenu : LLM / prompting / RAG = Session 1 ; MCP = Session 6. De plus L23 Q5 cite « Practical Session 2 » pour le notebook vector RAG (nomic-embed-text + ChromaDB), alors que L20 utilise mxbai-embed-large : deux modèles d'embedding différents selon la session.

## 7. Complément (hors slides)

- RAG vs fine-tuning : le RAG ajoute de la connaissance sans ré-entraîner ; il se met à jour en changeant la base documentaire.

- Overlap entre chunks : évite de couper une information à la frontière de deux chunks.

- Few-shot (exemples dans le prompt) ≠ fine-tuning : aucun poids n'est modifié.

# Phase 2 – Report alignment (NLP, knowledge base, real-time context)

This document describes how the implementation maps to the **project report** wording for Agri Response. Use these points in your report, slides, or viva.

---

## 1. Query understanding (“NLP”)

**Report wording:** *“Natural Language Processing to understand farmer queries”*

**Implementation:** The backend uses **keyword-based query understanding** (simplified NLP). User text is normalized (lowercase, trim) and matched against domain keywords (crop names, disease terms). This is a light-weight, interpretable form of NLP suitable for a college project and for demos.

- **Where in code:** `backend/mock_retrieval.py` – `get_mock_response(query)` scans the query string for terms like "cotton", "leaf curl", "wheat", "rust", "tomato", "chilli", "maize", "sugarcane", "groundnut", etc.

**What to write in report:**  
*“The system uses a simplified NLP approach for query understanding: farmer input is preprocessed and matched against a set of domain-specific keywords (crops and diseases) to identify intent and crop context.”*

---

## 2. Knowledge base & retrieval

**Report wording:** *“Construction of a robust and domain-specific knowledge base”; “response retrieval models”; “historical call-log data from farmer helpline”*

**Implementation:** The **knowledge base** is represented by the rules in `mock_retrieval.py`. Each rule maps a set of keywords to an **expert-style response** (advisory text), a **crop context**, and a **relevance score**. These responses are written to resemble helpline/extension advice. The “retrieval” step is the selection of the best-matching rule (first match in a fixed priority order).

- **Where in code:** `backend/mock_retrieval.py` – each `if "crop" in lower or "disease" in lower:` block is one “entry” in the knowledge base with response, context, and score.

**What to write in report:**  
*“The system uses a domain-specific knowledge base built from expert-style agricultural advisories. Retrieval is performed by matching the user query (after NLP) to the most relevant knowledge-base entry and returning the corresponding response along with crop context and a relevance score.”*

---

## 3. Real-time / advisory context (optional)

**Report wording:** *“Real-time data integration (weather, soil, crop stages, market)”*

**Implementation:** A **placeholder for real-time advisory context** is included so the architecture supports future integration. The API response includes an optional **`advisoryContext`** object (e.g. `weather`, `soilMoisture`) with mock values. The frontend displays this in the response card so reviewers can see that “real-time context” is part of the design.

- **Where in code:**  
  - Backend: `backend/mock_retrieval.py` – `get_advisory_context()`; `backend/schemas.py` – `QueryResponse.advisoryContext`; `backend/main.py` – response built with this context.  
  - Frontend: Query response card shows “Real-time: &lt;weather&gt;, &lt;soilMoisture&gt;” when present.

**What to write in report:**  
*“The system is designed to incorporate real-time advisory context (e.g. weather, soil moisture). The current version includes a placeholder for this in the API and UI; actual integration with weather/soil APIs can be added in future work.”*

---

## 4. Crops covered (demo variety)

For a convincing demo, the knowledge base includes multiple crops and conditions:

| Crop / topic   | Example keywords              |
|----------------|-------------------------------|
| Cotton         | cotton, leaf curl            |
| Wheat          | wheat, rust                   |
| Rice           | rice, blast                   |
| Potato         | potato, blight                |
| Tomato         | tomato, fruit rot, early/late blight |
| Chilli         | chilli, chili, anthracnose, fruit rot |
| Maize          | maize, corn, stem borer       |
| Sugarcane      | sugarcane, red rot           |
| Groundnut      | groundnut, peanut, leaf spot, tikka |
| General        | (fallback)                    |

Use these in demos (e.g. “leaf curl in cotton”, “yellow rust in wheat”, “stem borer in maize”) to show variety and relevance scoring.

---

## 5. Summary for viva

- **NLP:** Keyword-based query understanding over farmer text.  
- **Knowledge base:** Expert-style advisories keyed by crop/disease; retrieval by keyword matching.  
- **Real-time:** Optional `advisoryContext` in the response; currently mock, structure ready for real data.  
- **Scalability:** Stateless API; persistence in PostgreSQL; frontend and backend separated so the system can scale with more data and users later.

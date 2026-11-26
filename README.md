# Analyse de sentiments

Application web de classification de textes anglais en sentiments positifs ou negatifs.
Le backend nettoie le texte, applique un vectoriseur TF-IDF et utilise une regression logistique.
L'interface affiche le resultat, un score de confiance, un historique des 100 dernieres analyses
(stocke dans le navigateur) et des graphiques statistiques.

## Technologies

- Frontend : React 18, Vite, Axios, Recharts, Lucide React.
- Backend : Python, FastAPI, Uvicorn, NumPy, scikit-learn.
- Entrainement : Jupyter, Pandas, NLTK, Matplotlib, scikit-learn.
- Les fichiers model.pkl et tfidf.pkl ont ete sauvegardes avec scikit-learn 1.7.2.

## Lancement local sous PowerShell

Prerequis : Python, Node.js et npm. Depuis la racine du projet, installer les dependances backend :

```powershell
python -m pip install fastapi uvicorn numpy scikit-learn==1.7.2
```

Premier terminal, depuis la racine contenant app.py et les deux fichiers .pkl :

```powershell
python -m uvicorn app:app --reload --port 8000
```

Deuxieme terminal, depuis la racine :

```powershell
cd frontend
npm ci
npm run dev
```

- Interface : http://localhost:5173 (ou le port affiche par Vite).
- API : http://localhost:8000.
- Documentation interactive : http://localhost:8000/docs.
- Arret : Ctrl+C dans chaque terminal.

## Structure

- app.py : API FastAPI et nettoyage des textes.
- model.pkl : modele de classification entraine.
- tfidf.pkl : vectoriseur entraine.
- analyse_sentiments.ipynb : preparation des donnees, entrainement et evaluation.
- frontend/src/components/ : formulaire, resultat, historique et statistiques.
- frontend/src/styles/ : styles de l'interface.
- frontend/src/api/sentimentService.js : appels HTTP et adresse du backend.
- frontend/package.json et package-lock.json : dependances et commandes frontend.

## API

- GET / : verifie que le serveur repond.
- POST /predict : recoit un objet JSON avec le champ text et retourne sentiment et confidence.

Exemple de requete :

```json
{"text": "I love this product, it is amazing!"}
```

## Notebook

```powershell
python -m pip install pandas nltk matplotlib jupyterlab
python -m jupyterlab
```

Ouvrir analyse_sentiments.ipynb. Le dataset n'est pas inclus : adapter le chemin de data_set.csv
avant de relancer l'entrainement. Les ressources NLTK sont telechargees par le notebook.
Le resultat enregistre indique environ 77,34 % d'accuracy sur un jeu de test de 20 %.
Ce resultat n'a pas ete recalcule lors du nettoyage du projet.

Limites connues : le nettoyage du notebook retire les stopwords, contrairement a celui de l'API ;
une cellule TF-IDF contient du code duplique incorrect. Ces points restent a corriger pour
relancer proprement toutes les cellules. Le modele ne predit pas de categorie neutre.

## Commandes frontend

Depuis frontend :

```powershell
npm run dev
npm run build
npm run preview
```

Le dossier dist est genere par npm run build. Les dependances node_modules sont reinstallees
avec npm ci. Ces dossiers et les caches Python sont ignores par Git.

## Depannage et configuration

- API Disconnected : demarrer le backend sur le port 8000, puis recharger la page.
- Modele introuvable : lancer Uvicorn depuis la racine contenant les fichiers .pkl.
- Port frontend occupe : utiliser npm run dev -- --port 3000.
- Adresse de l'API : frontend/src/api/sentimentService.js.
- Couleurs : frontend/src/styles/App.css.
- Le CORS de l'API autorise actuellement toutes les origines ; adapter la configuration avant un deploiement public.

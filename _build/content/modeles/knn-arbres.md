title: k plus proches voisins et arbres de décision
description: Règle k-NN, malédiction de la dimension, arbres ID3, gain d'information, élagage, forêts aléatoires.
---
Le k-NN et les arbres de décision sont des modèles non paramétriques : leur complexité grandit avec les données. Ils sont faciles à interpréter et servent de références solides avant d'essayer des modèles plus lourds.

### k plus proches voisins

Pour classer $x$, on prend les $k$ exemples de S les plus proches (distance euclidienne en général) et on vote. En régression, on moyenne leurs $y_i$.

- $k = 1$ : erreur d'entraînement nulle, frontière très irrégulière (variance forte).
- $k$ grand : frontière lisse, risque de biais.
- On choisit $k$ par validation croisée ; les features doivent être **normalisées**, sinon la plus grande échelle domine la distance.

<div class="box thm" markdown="1">

**Garantie (livre, ch. 19).** Pour une distribution « régulière », l'erreur du 1-NN tend, quand $m \to \infty$, vers au plus **deux fois** l'erreur optimale de Bayes. Mais le nombre d'exemples nécessaire croît **exponentiellement** avec la dimension $d$ : c'est la *malédiction de la dimension*.

</div>

### Arbres de décision

Un arbre pose une suite de questions binaires sur les features (« $x_j \le s$ ? ») ; chaque feuille donne une prédiction.

**Construction gloutonne (ID3, CART).** À chaque nœud, on choisit la question qui maximise le gain, c'est-à-dire la baisse d'impureté :

| Critère d'impureté | Formule (proportion p de la classe 1 dans le nœud) |
| --- | --- |
| Erreur de classification | $\min(p, 1 - p)$ |
| Entropie (gain d'information) | $-p \log_2 p - (1-p)\log_2(1-p)$ |
| Indice de Gini | $2p(1 - p)$ |

**Surapprentissage.** Un arbre assez profond pulvérise n'importe quel échantillon : sa dimension VC est grande. On limite la profondeur, le nombre minimal d'exemples par feuille, ou on **élague** l'arbre après coup (un compromis taille / erreur, qui applique le principe MDL du chapitre 6).

### Forêts aléatoires

Une forêt entraîne de nombreux arbres sur des échantillons bootstrap (comme au chapitre 5), chacun ne regardant qu'un sous-ensemble aléatoire de features à chaque nœud, puis vote. Moyenner des arbres peu corrélés **réduit la variance** sans augmenter le biais.

### En pratique

```python
from sklearn.neighbors import KNeighborsClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

knn = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=7))
tree = DecisionTreeClassifier(max_depth=4, criterion="entropy")
forest = RandomForestClassifier(n_estimators=300)
```

Simulation : [k plus proches voisins](../simulations/knn.html). Livre : chapitres 18 et 19 ([p. 250](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=250)).

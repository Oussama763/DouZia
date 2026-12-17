title: Ressources
description: Le livre de référence chapitre par chapitre, les cours en vidéo, la documentation et les outils Python.
---
### Le livre de référence

**Shai Shalev-Shwartz et Shai Ben-David, *Understanding Machine Learning: From Theory to Algorithms*, Cambridge University Press, 2014.** Les auteurs en proposent une version PDF gratuite pour un usage personnel : [télécharger le livre](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf) (2,6 Mo). Le cours en suit la partie I ; les fiches modèles s'appuient sur les parties II et III.

Les liens ci-dessous ouvrent le PDF directement à la bonne page (si votre navigateur le permet).

| Notre cours | Chapitre du livre | Page |
| --- | --- | --- |
| [Ch. 1 — Introduction](../cours/chapitre-1.html) | 1. Introduction | [19](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=19) |
| [Ch. 2 — ERM, PAC, APAC](../cours/chapitre-2.html) | 2. A Gentle Start · 3. A Formal Learning Model | [33](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=33) |
| [Ch. 3 — Convergence uniforme](../cours/chapitre-3.html) | 4. Learning via Uniform Convergence | [54](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=54) |
| [Ch. 4 — Classes infinies, VC](../cours/chapitre-4.html) | 5.1 No-Free-Lunch · 6. The VC-Dimension | [60](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=60) |
| [Ch. 5 — Biais / variance](../cours/chapitre-5.html) | 5.2 Error Decomposition | [64](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=64) |
| [Ch. 6 — Non uniforme, SRM, MDL](../cours/chapitre-6.html) | 7. Nonuniform Learnability | [83](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=83) |
| [Ch. 7 — Validation](../cours/chapitre-7.html) | 11. Model Selection and Validation | [144](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=144) |
| [Perceptron](../modeles/perceptron.html), [régressions](../modeles/regression.html) | 9. Linear Predictors | [117](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=117) |
| [Régularisation](../modeles/regularisation.html) | 12. Convex Learning Problems · 13. Regularization and Stability | [156](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=156) |
| [Descente de gradient](../modeles/descente-gradient.html) | 14. Stochastic Gradient Descent | [184](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=184) |
| [SVM et noyaux](../modeles/svm-noyaux.html) | 15. Support Vector Machines · 16. Kernel Methods | [202](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=202) |
| Classification multi-classe | 17. Multiclass, Ranking… | [227](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=227) |
| [Arbres, k-NN](../modeles/knn-arbres.html) | 18. Decision Trees · 19. Nearest Neighbor | [250](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=250) |
| [Réseaux de neurones](../modeles/reseaux-neurones.html) | 20. Neural Networks | [268](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=268) |
| Boosting (hors programme) | 10. Boosting | [130](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=130) |

Chaque chapitre du livre se termine par des exercices : un bon complément à nos [exercices corrigés](../exercices/index.html).

**Autre livre conseillé** : Yaser S. Abu-Mostafa, Malik Magdon-Ismail et Hsuan-Tien Lin, *Learning from Data*, AMLBook, 2012. Plus court et plus intuitif, il présente la dimension VC, le biais / variance et la validation avec beaucoup de figures.

### Cours en vidéo

- **Learning from Data** (Caltech, Y. Abu-Mostafa) : 18 cours qui suivent le livre du même nom. [Liste de lecture YouTube](https://www.youtube.com/watch?v=mbyG85GZ0PI&list=PLnIDYuXHkit4LcWjDe0EwlE57WiGlBs08).
- **Understanding Machine Learning** (S. Ben-David) : cours de l'auteur du livre de référence. [Liste de lecture YouTube](https://www.youtube.com/watch?v=b5NlRg8SjZg&list=PLFze15KrfxbH8SE4FgOHpMSY1h5HiRLMm).

Astuce connexion faible : dans YouTube, réglez la qualité sur 144p ou 240p ; pour un cours au tableau, c'est suffisant.

### Outils pour les TP

| Outil | Usage | Lien |
| --- | --- | --- |
| Python + NumPy | Calcul matriciel, implémenter les algorithmes à la main | [numpy.org](https://numpy.org/doc/stable/) |
| scikit-learn | Tous les modèles classiques, validation croisée, pipelines | [scikit-learn.org](https://scikit-learn.org/stable/user_guide.html) |
| Matplotlib | Graphiques, frontières de décision, courbes d'apprentissage | [matplotlib.org](https://matplotlib.org/stable/) |
| pandas | Chargement et nettoyage de données tabulaires | [pandas.pydata.org](https://pandas.pydata.org/docs/) |
| PyTorch | Réseaux de neurones, GPU | [pytorch.org](https://pytorch.org/tutorials/) |
| Jupyter | Carnets interactifs pour les TP | [jupyter.org](https://jupyter.org/) |
| Google Colab | Jupyter en ligne avec GPU gratuit, rien à installer | [colab.research.google.com](https://colab.research.google.com/) |

**Travailler hors ligne.** Installez Python et les bibliothèques quand vous avez une bonne connexion : `pip install numpy scipy scikit-learn matplotlib pandas jupyter`. La documentation de scikit-learn est aussi téléchargeable en PDF depuis son site.

### Jeux de données pour s'entraîner

- **Intégrés à scikit-learn** (aucun téléchargement) : `load_iris`, `load_digits` (chiffres manuscrits 8 × 8, proche de l'exemple du chapitre 1), `load_breast_cancer`, `load_diabetes`, `make_moons`, `make_classification`.
- **UCI Machine Learning Repository** : dont le jeu *Statlog German Credit*, exactement l'exemple « crédit bancaire » du chapitre 1. [archive.ics.uci.edu](https://archive.ics.uci.edu/)
- **MNIST** : 70 000 chiffres manuscrits 28 × 28, via `sklearn.datasets.fetch_openml("mnist_784")`.
- **Kaggle** : compétitions et jeux de données commentés. [kaggle.com](https://www.kaggle.com/datasets)

### Mini-TP : vérifier la théorie avec scikit-learn

```python
import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import learning_curve
from sklearn.svm import SVC

X, y = load_digits(return_X_y=True)
sizes, tr, va = learning_curve(SVC(gamma=0.001), X, y, cv=5,
                               train_sizes=np.linspace(0.1, 1.0, 6))
for m, a, b in zip(sizes, tr.mean(1), va.mean(1)):
    print(f"m = {m:4d}   erreur entraînement = {1-a:.3f}   erreur validation = {1-b:.3f}")
# Les deux erreurs convergent quand m augmente : c'est la courbe d'apprentissage du chapitre 5.
```

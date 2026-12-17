title: Réseaux de neurones (MLP)
description: Perceptron multicouche, fonctions d'activation, expressivité, dimension VC, rétropropagation.
---
Un perceptron multicouche (MLP) compose plusieurs couches de neurones linéaires suivies d'une non-linéarité. C'est le modèle non linéaire « combinaison de nombreuses fonctions non linéaires » du chapitre 1, et la base de l'apprentissage profond.

### Architecture

Un réseau à $L$ couches calcule, pour $\ell = 1, \dots, L$ :

$$a^{(\ell)} = \sigma\big(W^{(\ell)} a^{(\ell-1)} + b^{(\ell)}\big) \qquad a^{(0)} = x$$

| Activation σ | Formule | Usage |
| --- | --- | --- |
| Signe | $\operatorname{sign}(z)$ | Analyse théorique (livre) |
| Sigmoïde | $1 / (1 + e^{-z})$ | Sortie de probabilité binaire |
| tanh | $\tanh(z)$ | Couches cachées (historique) |
| ReLU | $\max(0, z)$ | Couches cachées (standard actuel) |
| Softmax | $e^{z_k} / \sum_j e^{z_j}$ | Sortie multi-classe |

### Ce que la théorie dit

- **Expressivité.** Un réseau à une seule couche cachée peut représenter toute fonction booléenne, mais il lui faut en général un nombre **exponentiel** de neurones (livre, ch. 20.3).
- **Complexité d'échantillon.** Pour un réseau à activation signe avec $|E|$ poids, $d_{VC} = O(|E| \log |E|)$ : il faut de l'ordre de « nombre de paramètres » exemples, comme le prévoit le théorème fondamental (chapitre 4).
- **Calcul.** Trouver l'ERM exact pour un réseau est NP-difficile, même pour de petits réseaux. En pratique, on utilise SGD sans garantie d'optimum global, et cela fonctionne remarquablement bien.

### Rétropropagation

SGD a besoin du gradient de la perte par rapport à chaque poids. La rétropropagation le calcule avec la règle de dérivation en chaîne, de la sortie vers l'entrée, pour un coût égal à quelques passes avant :

$$\delta^{(L)} = \nabla_{a^{(L)}} \ell \odot \sigma'(z^{(L)}) \qquad \delta^{(\ell)} = \big(W^{(\ell+1)}\big)^{\top} \delta^{(\ell+1)} \odot \sigma'(z^{(\ell)}) \qquad \frac{\partial \ell}{\partial W^{(\ell)}} = \delta^{(\ell)} \big(a^{(\ell-1)}\big)^{\top}$$

où $z^{(\ell)} = W^{(\ell)} a^{(\ell-1)} + b^{(\ell)}$.

### Lutter contre le surapprentissage

Weight decay (régularisation L2), *early stopping* (arrêter quand l'erreur de validation remonte), dropout, augmentation de données. Tous visent la variance du chapitre 5.

### En pratique

```python
from sklearn.neural_network import MLPClassifier
mlp = MLPClassifier(hidden_layer_sizes=(64, 32), activation="relu",
                    alpha=1e-4,                # weight decay
                    early_stopping=True, max_iter=500).fit(X_train, y_train)
```

Pour les gros réseaux, on passe à PyTorch ou à TensorFlow. Livre : chapitre 20 ([p. 268](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=268)).

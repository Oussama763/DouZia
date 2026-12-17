title: Exercices sur les modèles
description: Perceptron, moindres carrés, régression logistique, descente de gradient, SVM, noyaux, k-NN et arbres, avec corrigés.
---
### Exercice 1 — Exécuter le perceptron à la main <span class="tag">★</span>

Données dans ℝ² (avec la coordonnée $x_0 = 1$) : $x_1 = (1, 2, 1)$, $y_1 = +1$ ; $x_2 = (1, 0, -1)$, $y_2 = -1$ ; $x_3 = (1, -1, 1)$, $y_3 = -1$. On part de $w = 0$ et on parcourt les points dans l'ordre 1, 2, 3, 1, 2, 3… en corrigeant au premier point mal classé (on considère $\operatorname{sign}(0)$ comme une erreur).

Déroulez le PLA jusqu'à convergence.

<details class="sol" markdown="1"><summary>Corrigé</summary>

| Étape | Point | Score $y_i\langle w, x_i\rangle$ | Nouveau w |
| --- | --- | --- | --- |
| 1 | $x_1$ | 0 → erreur | $(1, 2, 1)$ |
| 2 | $x_2$ | $-(1 + 0 - 1) = 0$ → erreur | $(0, 2, 2)$ |
| 3 | $x_3$ | $-(0 - 2 + 2) = 0$ → erreur | $(-1, 3, 1)$ |
| 4 | $x_1$ | $-1 + 6 + 1 = 6 > 0$ | — |
| 5 | $x_2$ | $-(-1 + 0 - 1) = 2 > 0$ | — |
| 6 | $x_3$ | $-(-1 - 3 + 1) = 3 > 0$ | — |

Les trois points sont bien classés : $w = (-1, 3, 1)$, soit la droite $-1 + 3x_1 + x_2 = 0$.

</details>

### Exercice 2 — Équations normales <span class="tag">★</span>

On ajuste $h(x) = w_0 + w_1 x$ aux points $(0, 1), (1, 3), (2, 4), (3, 8)$. Calculez $w$ par les équations normales et l'erreur empirique.

<details class="sol" markdown="1"><summary>Corrigé</summary>

$X^\top X = \begin{pmatrix} 4 & 6 \\ 6 & 14 \end{pmatrix}$, $X^\top y = \begin{pmatrix} 16 \\ 35 \end{pmatrix}$. Le déterminant vaut 56 − 36 = 20, donc

$$w = \frac{1}{20}\begin{pmatrix} 14 & -6 \\ -6 & 4 \end{pmatrix}\begin{pmatrix} 16 \\ 35 \end{pmatrix} = \frac{1}{20}\begin{pmatrix} 14 \\ 44 \end{pmatrix} = \begin{pmatrix} 0{,}7 \\ 2{,}2 \end{pmatrix}$$

Prédictions : 0,7 ; 2,9 ; 5,1 ; 7,3. Résidus : 0,3 ; 0,1 ; −1,1 ; 0,7. $L_S = (0{,}09 + 0{,}01 + 1{,}21 + 0{,}49)/4 = 0{,}45$.

</details>

### Exercice 3 — Gradient de la perte logistique <span class="tag">★★</span>

Avec $\ell(w, (x, y)) = \ln(1 + e^{-y\langle w, x\rangle})$, $y \in \{-1, +1\}$ :

1. Calculez $\nabla_w \ell$.
2. Montrez que $\ell$ est convexe en w.
3. Pourquoi la perte logistique est-elle préférée à la perte 0-1 pour l'optimisation ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

1. Posons $z = y\langle w, x\rangle$. $\frac{d}{dz}\ln(1 + e^{-z}) = -\frac{e^{-z}}{1 + e^{-z}} = -\sigma(-z)$. Donc $\nabla_w \ell = -\sigma(-y\langle w, x\rangle)\, y\, x$.
2. $g(z) = \ln(1 + e^{-z})$ a pour dérivée seconde $\sigma(z)\sigma(-z) > 0$ : g est convexe, et la composée d'une fonction convexe avec une fonction affine de w ($z = y\langle w, x\rangle$) est convexe.
3. La perte 0-1 est constante par morceaux : son gradient est nul presque partout et minimiser l'erreur 0-1 est NP-difficile pour les demi-espaces. La perte logistique est convexe et lisse, elle majore (à un facteur ln 2 près) la perte 0-1 : c'est une perte de substitution qu'on sait minimiser par descente de gradient.

</details>

### Exercice 4 — Pas maximal de la descente de gradient <span class="tag">★★</span>

On minimise $f(w) = \tfrac12 (a w_1^2 + b w_2^2)$ avec $a > b > 0$, par $w \leftarrow w - \eta\nabla f(w)$.

1. Exprimez $w^{(t)}$ en fonction de $w^{(0)}$.
2. Pour quelles valeurs de η la méthode converge-t-elle ? Quel pas minimise la vitesse de convergence la plus lente ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

1. Les coordonnées sont indépendantes : $w_1^{(t)} = (1 - \eta a)^t w_1^{(0)}$ et $w_2^{(t)} = (1 - \eta b)^t w_2^{(0)}$.
2. Convergence si $|1 - \eta a| < 1$ et $|1 - \eta b| < 1$, soit $0 < \eta < 2/a$ (la direction la plus raide impose la limite). Le facteur de contraction est $\max(|1 - \eta a|, |1 - \eta b|)$, minimal quand $1 - \eta b = \eta a - 1$, soit $\eta = 2/(a + b)$, avec un facteur $(a - b)/(a + b) = (\kappa - 1)/(\kappa + 1)$ où $\kappa = a/b$. Plus le conditionnement κ est grand, plus la convergence est lente : d'où la normalisation des features.

</details>

### Exercice 5 — Marge d'un SVM <span class="tag">★★</span>

Deux points : $x_1 = (1, 1)$ de classe +1 et $x_2 = (-1, -1)$ de classe −1. Trouvez la solution du Hard-SVM sans biais, $\min \|w\|^2$ sous $y_i\langle w, x_i\rangle \ge 1$, et la marge géométrique.

<details class="sol" markdown="1"><summary>Corrigé</summary>

Les deux contraintes donnent la même condition : $w_1 + w_2 \ge 1$. Minimiser $w_1^2 + w_2^2$ sous $w_1 + w_2 \ge 1$ donne, par symétrie (ou Cauchy-Schwarz), $w = (1/2, 1/2)$ avec $\|w\| = 1/\sqrt 2$. La marge géométrique vaut $1/\|w\| = \sqrt 2$ : c'est bien la distance de chaque point à la droite $x_1 + x_2 = 0$. Les deux points sont vecteurs de support.

</details>

### Exercice 6 — Le noyau polynomial <span class="tag">★★</span>

Pour $x, x' \in \mathbb{R}^2$, montrez que $K(x, x') = (1 + \langle x, x' \rangle)^2$ est un produit scalaire $\langle \phi(x), \phi(x') \rangle$ et donnez φ. Quel est l'intérêt de calculer K plutôt que φ ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

En développant : $(1 + x_1x_1' + x_2x_2')^2 = 1 + 2x_1x_1' + 2x_2x_2' + x_1^2x_1'^2 + x_2^2x_2'^2 + 2x_1x_2x_1'x_2'$. D'où

$$\phi(x) = \big(1,\ \sqrt2\,x_1,\ \sqrt2\,x_2,\ x_1^2,\ x_2^2,\ \sqrt2\,x_1x_2\big) \in \mathbb{R}^6$$

Calculer K coûte O(d) opérations, contre $O(d^k)$ pour former φ avec le degré k. Pour le noyau gaussien, φ est même de dimension infinie : seul K est calculable.

</details>

### Exercice 7 — Gain d'information <span class="tag">★</span>

Un nœud contient 8 exemples positifs et 8 négatifs. Le test A le coupe en (6+, 2−) et (2+, 6−) ; le test B en (8+, 4−) et (0+, 4−). Avec l'entropie, quel test choisit ID3 ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

Entropie initiale : 1 bit. $H(3/4) = -\tfrac34\log_2\tfrac34 - \tfrac14\log_2\tfrac14 = 0{,}811$.

- Test A : deux nœuds de $8$ exemples, chacun d'entropie $H(3/4) = 0{,}811$. Gain $= 1 - 0{,}811 = \mathbf{0{,}189}$.
- Test B : nœud (8+, 4−) d'entropie $H(2/3) = 0{,}918$ avec poids $\frac{12}{16}$, nœud pur de poids $\frac{4}{16}$. Gain $= 1 - 0{,}75 \times 0{,}918 = \mathbf{0{,}311}$.

ID3 choisit **B**, qui isole un sous-ensemble pur.

</details>

### Exercice 8 — k-NN et biais / variance <span class="tag">★★</span>

1. Quelle est l'erreur d'entraînement du 1-NN (sans exemples dupliqués) ? Que vaut celle du m-NN ?
2. Comment évolue la variance quand k augmente ? Et le biais ?
3. Comment choisir k en pratique ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

1. 1-NN : chaque point est son propre plus proche voisin, l'erreur d'entraînement est **nulle**. m-NN : tous les points prédisent la classe majoritaire de S ; l'erreur vaut la proportion de la classe minoritaire.
2. Quand k augmente, la prédiction moyenne plus de points : elle dépend moins de l'échantillon (variance ↓) mais lisse la frontière et ignore les détails (biais ↑).
3. Par validation croisée (le leave-one-out est très peu coûteux pour le k-NN), comme dans la [simulation k-NN](../simulations/knn.html).

</details>

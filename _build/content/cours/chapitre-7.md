title: Chapitre 7 — Surapprentissage : validation et validation croisée
description: Garanties de l'ensemble de validation (preuves), sélection de modèle, validation croisée k-fold et leave-one-out, absence de biais de l'estimateur.
---
Pour choisir un modèle ou un hyperparamètre, on mesure l'erreur sur des données **que l'algorithme n'a pas utilisées** pour apprendre : un ensemble de validation si les données sont abondantes, la validation croisée si elles sont rares. Le point mathématique central est l'**indépendance** entre l'hypothèse évaluée et les données d'évaluation.

Dans tout le chapitre, la perte est à valeurs dans $[0, 1]$.

### 7.1 Motivation

- Si $L_S(h_S)$ est grand, on sous-apprend : il faut enrichir le modèle.
- Si $L_S(h_S)$ est petit, rien ne garantit que $L_D(h_S)$ le soit : $L_S(h_S)$ est un estimateur **biaisé** (vers le bas) de $L_D(h_S)$, puisque $h_S$ a été choisie pour rendre $L_S$ petit (chapitre 5, §5.5).

| Outil | Quand l'utiliser |
| --- | --- |
| Ensemble de validation | données abondantes |
| Validation croisée | données peu nombreuses |

### 7.2 L'ensemble de validation

On partage les données en un échantillon d'entraînement $S$ et un **ensemble de validation** $V = (z'_1, \dots, z'_{m_v})$, avec $S$ et $V$ **indépendants**, et $V \sim D^{m_v}$. L'hypothèse $h$ est apprise sur $S$ seulement, puis évaluée par
$$L_V(h) = \frac{1}{m_v}\sum_{i=1}^{m_v} \ell(h, z'_i).$$

<div class="box thm" markdown="1">
**Théorème 7.1.** Soit $h$ une hypothèse **indépendante de $V$** (par exemple $h = A(S)$). Pour tout $\delta \in \,]0, 1[$, avec probabilité au moins $1 - \delta$ sur le choix de $V$,
$$|L_V(h) - L_D(h)| \le \sqrt{\frac{\ln(2/\delta)}{2\,m_v}}.$$
</div>

*Démonstration.* Conditionnellement à $S$, l'hypothèse $h$ est fixée et les variables $\theta_i = \ell(h, z'_i)$ sont i.i.d., à valeurs dans $[0, 1]$, d'espérance $L_D(h)$. L'inégalité de Hoeffding (théorème 3.7) donne, pour $\varepsilon = \sqrt{\ln(2/\delta)/(2m_v)}$,
$$\mathbb{P}\big(|L_V(h) - L_D(h)| \ge \varepsilon \;\big|\; S\big) \le 2e^{-2m_v\varepsilon^2} = \delta.$$
On conclut en prenant l'espérance en $S$ (formule des probabilités totales). $\blacksquare$

**Remarques.**

- La borne ne dépend ni de l'algorithme, ni de la classe $H$, ni de $S$.
- Elle est en général bien meilleure que la borne obtenue à partir de l'erreur d'entraînement, qui fait intervenir la complexité de $H$ (théorème 4.15) :
$$L_D(h_S) \le L_S(h_S) + \sqrt{C\,\frac{d_{VC}(H) + \ln(1/\delta)}{m}}.$$
- L'hypothèse d'indépendance est indispensable : si $V$ a servi à choisir $h$, la borne du théorème 7.1 ne s'applique plus telle quelle (voir 7.3).

### 7.3 Sélection de modèle

On entraîne sur $S$ plusieurs modèles (ou plusieurs valeurs d'un hyperparamètre) $\alpha_1, \dots, \alpha_r$, ce qui fournit des hypothèses $h_1, \dots, h_r$. On retient celle de plus petite erreur de validation. Comme $V$ sert maintenant à **choisir**, il faut une garantie uniforme sur les $r$ candidats.

<div class="box thm" markdown="1">
**Théorème 7.2.** Soit $\mathcal{H} = \{h_1, \dots, h_r\}$ un ensemble d'hypothèses indépendant de $V$. Pour tout $\delta \in \,]0, 1[$, avec probabilité au moins $1 - \delta$,
$$\forall h \in \mathcal{H}, \quad |L_V(h) - L_D(h)| \le \sqrt{\frac{\ln(2r/\delta)}{2\,m_v}}.$$
En particulier, si $\hat h \in \arg\min_{h \in \mathcal{H}} L_V(h)$, alors, sur le même événement,
$$L_D(\hat h) \le \min_{h \in \mathcal{H}} L_D(h) + 2\sqrt{\frac{\ln(2r/\delta)}{2\,m_v}}.$$
</div>

*Démonstration.* Conditionnellement à $S$, $\mathcal{H}$ est une classe finie fixée de cardinal $r$ et $V$ un échantillon i.i.d. : c'est le théorème 3.8 avec $|H| = r$ et $m = m_v$. La seconde inégalité est le lemme 3.2 appliqué à $\mathcal{H}$, $V$ étant $\varepsilon$-représentatif. $\blacksquare$

La garantie ne se dégrade que **logarithmiquement** avec le nombre $r$ de modèles comparés.

**Exemple : quel polynôme ?** On ajuste sur $S$ des polynômes de degrés $2$, $3$ et $10$. Le degré $10$ passe par presque tous les points d'entraînement mais s'écarte des points de validation. On retient le degré de plus petite erreur de **validation**.

**Courbe de sélection de modèle.** On trace $L_S(h_k)$ et $L_V(h_k)$ en fonction de la complexité $k$ du modèle. L'erreur d'entraînement décroît (pour des classes emboîtées et ERM, c'est immédiat : on minimise sur un ensemble plus grand) ; l'erreur de validation décroît puis remonte. Le minimum de $L_V$ réalise le compromis biais / variance du chapitre 5.

### 7.4 Validation croisée

Quand $m$ est petit, réserver un ensemble de validation coûte cher. La validation croisée utilise chaque exemple à la fois pour apprendre et pour valider.

<div class="box def" markdown="1">
**Définition 7.3 (validation croisée à $k$ plis).** Soit $k$ un diviseur de $m$. On partage $S$ en $k$ sous-échantillons $S_1, \dots, S_k$ (les **plis**) de taille $m/k$. Pour un algorithme $A_\theta$ dépendant d'un paramètre $\theta$, on pose
$$h_{i,\theta} = A_\theta(S \setminus S_i), \qquad \mathrm{CV}_k(\theta) = \frac{1}{k}\sum_{i=1}^{k} L_{S_i}(h_{i,\theta}).$$
On choisit $\theta^\star \in \arg\min_{\theta \in \Theta} \mathrm{CV}_k(\theta)$, puis on renvoie $A_{\theta^\star}(S)$, appris sur **tout** $S$. Le cas $k = m$ (plis de cardinal $1$) est le **leave-one-out**.
</div>

<div class="box thm" markdown="1">
**Proposition 7.4 (absence de biais).** Pour $\theta$ fixé,
$$\mathbb{E}_{S \sim D^m}\big[\mathrm{CV}_k(\theta)\big] = \mathbb{E}_{S' \sim D^{m - m/k}}\big[L_D(A_\theta(S'))\big].$$
L'erreur de validation croisée est donc un estimateur sans biais du risque moyen de l'algorithme entraîné sur $m - m/k$ exemples.
</div>

*Démonstration.* Fixons $i$. Les plis étant formés d'exemples i.i.d. distincts, $S_i$ est indépendant de $S \setminus S_i$, qui suit la loi $D^{m - m/k}$. Conditionnellement à $S \setminus S_i$, l'hypothèse $h_{i,\theta}$ est fixée et $L_{S_i}(h_{i,\theta})$ est une moyenne de $m/k$ variables d'espérance $L_D(h_{i,\theta})$ (remarque 1.3). Donc
$$\mathbb{E}\big[L_{S_i}(h_{i,\theta})\big] = \mathbb{E}\big[\,\mathbb{E}[L_{S_i}(h_{i,\theta}) \mid S \setminus S_i]\,\big] = \mathbb{E}\big[L_D(A_\theta(S \setminus S_i))\big].$$
On conclut par linéarité de l'espérance, la valeur obtenue ne dépendant pas de $i$. $\blacksquare$

**Remarque 7.5.** Les $k$ termes de $\mathrm{CV}_k(\theta)$ ne sont pas indépendants (les ensembles d'entraînement se recouvrent) : on ne dispose pas en général d'une inégalité de concentration comparable au théorème 7.1. La validation croisée est donc un outil pratique, très utilisé, mais sans garantie théorique générale de précision.

**Algorithme (validation croisée k-fold).**

```
ENTRÉES : échantillon S = (x1, y1), …, (xm, ym)
          ensemble de valeurs de paramètres Θ
          algorithme A
          entier k (diviseur de m)
DÉBUT
  Partitionner S en S1, …, Sk
  POUR CHAQUE θ ∈ Θ
    POUR i = 1 … k
      h_{i,θ} = A(S \ Si ; θ)
      Calculer l'erreur L_Si(h_{i,θ})
    FIN POUR
    CV(θ) = (1/k) · Σ_{i=1..k} L_Si(h_{i,θ})
  FIN POUR
FIN
SORTIES : paramètre optimal   θ* = argmin_{θ ∈ Θ} CV(θ)
          hypothèse finale    A(S ; θ*)
```

**Exemple avec $k = 5$.**

| Itération | Entraînement sur | Validation sur | Erreur calculée |
| --- | --- | --- | --- |
| 1 | $S_2, S_3, S_4, S_5$ | $S_1$ | $L_{S_1}(h_{1,\theta})$ |
| 2 | $S_1, S_3, S_4, S_5$ | $S_2$ | $L_{S_2}(h_{2,\theta})$ |
| 3 | $S_1, S_2, S_4, S_5$ | $S_3$ | $L_{S_3}(h_{3,\theta})$ |
| 4 | $S_1, S_2, S_3, S_5$ | $S_4$ | $L_{S_4}(h_{4,\theta})$ |
| 5 | $S_1, S_2, S_3, S_4$ | $S_5$ | $L_{S_5}(h_{5,\theta})$ |

Simulation : [validation croisée k-fold](../simulations/validation-croisee.html).

### 7.5 Régularisation

La régularisation, second remède au surapprentissage, minimise l'erreur empirique **plus une pénalité** sur la complexité de $h$, par exemple $L_S(h_w) + \lambda\|w\|^2$ (régression ridge). C'est la même idée que SRM (chapitre 6), avec une pénalité continue ; le paramètre $\lambda$ se choisit par validation ou validation croisée. Voir la [fiche Régularisation](../modeles/regularisation.html).


---

**Pour approfondir :** *Understanding Machine Learning*, chapitre 11 ([lire dans le PDF du livre, p. 144](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=144)).

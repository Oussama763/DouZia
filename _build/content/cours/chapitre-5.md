title: Chapitre 5 — Compromis biais / variance
description: Erreur d'approximation et d'estimation, décomposition biais² + variance + bruit (preuve), décomposition de Domingos, bootstrap.
---
Ce chapitre rend précises les notions de sous- et surapprentissage du chapitre 1. On décompose le risque de deux façons : **approximation + estimation** (pour une classe $H$ donnée), puis, en moyenne sur les échantillons, **biais² + variance + bruit** (en régression quadratique).

### 5.1 Erreur d'approximation et erreur d'estimation

<div class="box def" markdown="1">
**Définition 5.1.** Pour une classe $H$ et une sortie $h_S \in H$ d'un algorithme, on écrit
$$L_D(h_S) = \underbrace{\inf_{h \in H} L_D(h)}_{\varepsilon_{\mathrm{app}}} + \underbrace{\Big(L_D(h_S) - \inf_{h \in H} L_D(h)\Big)}_{\varepsilon_{\mathrm{est}}}.$$

- L'**erreur d'approximation** $\varepsilon_{\mathrm{app}}$ ne dépend que de $H$ et de $D$ : c'est le prix de la restriction à $H$ (le biais inductif). Elle diminue quand $H$ grossit.
- L'**erreur d'estimation** $\varepsilon_{\mathrm{est}} \ge 0$ dépend de l'échantillon : c'est le prix de l'ignorance de $D$. Pour ERM, elle est contrôlée par la complexité de $H$ ($\ln|H|$ ou $d_{VC}(H)$) relativement à $m$ (chapitres 3 et 4).
</div>

Choisir $H$, c'est arbitrer entre ces deux termes. Une classe riche a une petite erreur d'approximation mais une grande erreur d'estimation (**surapprentissage**) ; une classe pauvre, l'inverse (**sous-apprentissage**).

### 5.2 Le modèle de régression

Deux échantillons $S_1$ et $S_2$ tirés selon la même loi peuvent conduire, avec la même classe $H$, l'un à un bon modèle et l'autre à du surapprentissage : le risque $L_D(h_S)$ est une **variable aléatoire**, fonction de $S$. On étudie son espérance $\mathbb{E}_S\big[L_D(h_S)\big]$.

<div class="box def" markdown="1">
**Hypothèses 5.2 (modèle de régression).** $\mathcal{Y} = \mathbb{R}$, la perte est quadratique, et le couple $(x, y) \sim D$ vérifie
$$y = f(x) + \xi, \qquad \mathbb{E}[\xi \mid x] = 0, \qquad \mathbb{E}[\xi^2 \mid x] = \sigma^2,$$
où $f : \mathcal{X} \to \mathbb{R}$ est la fonction cible et $\sigma^2 \ge 0$ la variance du bruit. On suppose de plus que, pour tout $x$, $h_S(x)$ est de carré intégrable (en tant que fonction de $S$).
</div>

On a alors $f(x) = \mathbb{E}[y \mid x]$ : $f$ est la **fonction de régression**, qui est aussi le meilleur prédicteur possible pour la perte quadratique.

<div class="box def" markdown="1">
**Définition 5.3 (hypothèse moyenne).** L'**hypothèse moyenne** est la fonction déterministe
$$\bar h(x) = \mathbb{E}_{S \sim D^m}\big[h_S(x)\big].$$
</div>

C'est l'hypothèse « que l'on obtient en moyenne » en apprenant sur un échantillon de taille $m$. Elle n'est pas calculable (elle dépend de $D$) ; on l'estime au paragraphe 5.6.

### 5.3 La décomposition biais / variance

<div class="box thm" markdown="1">
**Théorème 5.4.** Sous les hypothèses 5.2, l'échantillon $S$ étant indépendant du point de test $(x, y)$,
$$\mathbb{E}_S\big[L_D(h_S)\big] = \underbrace{\mathbb{E}_x\Big[\big(\bar h(x) - f(x)\big)^2\Big]}_{\text{biais}^2} + \underbrace{\mathbb{E}_x\Big[\mathbb{E}_S\big[\big(h_S(x) - \bar h(x)\big)^2\big]\Big]}_{\text{variance}} + \underbrace{\sigma^2}_{\text{bruit}}.$$
</div>

*Démonstration.* Par définition, $\mathbb{E}_S\big[L_D(h_S)\big] = \mathbb{E}_S\,\mathbb{E}_{(x,y)}\big[(h_S(x) - y)^2\big]$. Les quantités intégrées étant positives, on peut intervertir les espérances (théorème de Fubini-Tonelli) : il suffit de calculer, pour $x$ fixé, $\mathbb{E}_{S, y}\big[(h_S(x) - y)^2 \mid x\big]$, puis d'intégrer en $x$.

*Étape 1 : le bruit.* Comme $y - f(x) = \xi$,
$$(h_S(x) - y)^2 = \big(h_S(x) - f(x)\big)^2 - 2\big(h_S(x) - f(x)\big)\xi + \xi^2.$$
Conditionnellement à $x$, la variable $h_S(x) - f(x)$ ne dépend que de $S$, donc est indépendante de $\xi$. L'espérance du double produit vaut donc $\mathbb{E}_S\big[h_S(x) - f(x)\big]\cdot\mathbb{E}[\xi \mid x] = 0$, et
$$\mathbb{E}_{S, y}\big[(h_S(x) - y)^2 \mid x\big] = \mathbb{E}_S\big[(h_S(x) - f(x))^2\big] + \sigma^2.$$

*Étape 2 : biais et variance (formule de König-Huygens).* On écrit $h_S(x) - f(x) = \big(h_S(x) - \bar h(x)\big) + \big(\bar h(x) - f(x)\big)$, où le second terme est déterministe. En développant,
$$\mathbb{E}_S\big[(h_S(x) - f(x))^2\big] = \mathbb{E}_S\big[(h_S(x) - \bar h(x))^2\big] + 2\big(\bar h(x) - f(x)\big)\underbrace{\mathbb{E}_S\big[h_S(x) - \bar h(x)\big]}_{= 0} + \big(\bar h(x) - f(x)\big)^2.$$

On intègre enfin en $x$. $\blacksquare$

| Terme | Expression | Interprétation |
| --- | --- | --- |
| Biais² | $\mathbb{E}_x\big[(\bar h(x) - f(x))^2\big]$ | écart entre l'hypothèse moyenne et la cible ; grand si $H$ est trop pauvre |
| Variance | $\mathbb{E}_x\big[\mathrm{Var}_S(h_S(x))\big]$ | sensibilité de $h_S$ à l'échantillon ; grande si $H$ est trop riche pour $m$ |
| Bruit | $\sigma^2 = \mathbb{E}\big[(y - f(x))^2\big]$ | part de $y$ imprévisible à partir de $x$ ; irréductible |

**Remarque 5.5.** Le bruit $\sigma^2$ minore le risque de **tout** prédicteur : aucun modèle, même avec une infinité de données, ne fait mieux. Le biais est parfois appelé « bruit déterministe » : il ne change pas si l'on refait les mesures, mais change si l'on change $H$. Le bruit $\sigma^2$, « bruit stochastique », a le comportement inverse.

### 5.4 Le cas général (décomposition de Domingos)

Pour une perte quelconque, on définit l'**hypothèse principale** $\bar h$ comme la prédiction qui minimise $\mathbb{E}_S\big[\ell(h_S(x), \bar h(x))\big]$ en chaque point $x$ : c'est la **moyenne** des $h_S(x)$ pour la perte quadratique, et leur **mode** (la valeur la plus fréquente) pour la perte 0-1. On note $h^\star$ le prédicteur optimal (le classifieur de Bayes de la proposition 2.10 en classification) et, en un point $x$ :

- biais : $B(x) = \ell\big(h^\star(x), \bar h(x)\big)$ ;
- variance : $V(x) = \mathbb{E}_S\big[\ell\big(\bar h(x), h_S(x)\big)\big]$ ;
- bruit : $N(x) = \mathbb{E}_y\big[\ell\big(y, h^\star(x)\big) \mid x\big]$.

<div class="box thm" markdown="1">
**Théorème 5.6 (Domingos, 2000, admis).** Pour la perte quadratique et pour la perte 0-1, il existe des coefficients $c_1(x), c_2(x)$ tels que
$$\mathbb{E}_{S, y}\big[\ell\big(y, h_S(x)\big) \mid x\big] = c_1(x)\,N(x) + B(x) + c_2(x)\,V(x),$$
avec :

| Perte | $c_1(x)$ | $c_2(x)$ |
| --- | --- | --- |
| Quadratique | $1$ | $1$ |
| 0-1, classification binaire | $2\,\mathbb{P}_S\big(h_S(x) = h^\star(x)\big) - 1$ | $1$ si $\bar h(x) = h^\star(x)$, $-1$ sinon |
</div>

En classification binaire, $c_2(x) = -1$ lorsque l'hypothèse principale se trompe : la variance **diminue** alors l'erreur, car elle fait parfois tomber $h_S$ sur la bonne réponse.

### 5.5 Le compromis biais / variance

L'expérience et le théorème 5.4 conduisent aux constats suivants, que l'on retiendra comme des **heuristiques** (ce ne sont pas des théorèmes généraux) :

| | Classe simple (peu de paramètres) | Classe complexe (beaucoup de paramètres) |
| --- | --- | --- |
| Biais | élevé | faible |
| Variance | faible | élevée |
| Risque | sous-apprentissage | surapprentissage |

- **À $m$ fixé**, quand la complexité de $H$ augmente, $L_S(h_S)$ décroît ; $\mathbb{E}_S[L_D(h_S)]$ décroît d'abord (le biais baisse) puis croît (la variance augmente). Le meilleur modèle est au minimum de cette courbe en U.
- **À $H$ fixée**, quand $m$ augmente, la variance tend vers $0$ (pour les classes de dimension VC finie, c'est une conséquence du chapitre 4), $\mathbb{E}[L_S(h_S)]$ croît et $\mathbb{E}[L_D(h_S)]$ décroît : les deux courbes d'apprentissage se rejoignent, vers une limite d'autant plus haute que le biais est grand.

**Exemple : $\mathbb{E}[L_S(h_S)] \le \mathbb{E}[L_D(h_S)]$ pour ERM.** Soit $h_H$ un minimiseur de $L_D$ sur $H$ (supposé exister). Par définition d'ERM, $L_S(h_S) \le L_S(h_H)$, et $\mathbb{E}[L_S(h_H)] = L_D(h_H)$ car $h_H$ ne dépend pas de $S$ (remarque 1.3). Donc $\mathbb{E}[L_S(h_S)] \le L_D(h_H) \le \mathbb{E}[L_D(h_S)]$ : en moyenne, l'erreur d'entraînement d'ERM sous-estime le risque.

Simulation : [biais, variance et bruit](../simulations/biais-variance.html).

### 5.6 Estimation : le bootstrap

On ne dispose en pratique que d'un seul échantillon $S$. Le **bootstrap** remplace les tirages selon $D^m$ par des tirages **avec remise** dans $S$ (c'est-à-dire selon la loi empirique de $S$).

**Algorithme (Bootstrap Replicate).** On suppose le bruit négligeable ($y \approx f(x)$).

1. Tirer $k$ échantillons $S_1, \dots, S_k$ de taille $m$, avec remise, dans $S$.
2. Entraîner l'algorithme sur chaque $S_j$ : on obtient $h_{S_1}, \dots, h_{S_k}$.
3. Estimer l'hypothèse principale : $\hat h(x) = \frac{1}{k}\sum_{j=1}^{k} h_{S_j}(x)$ en régression (le mode en classification).
4. Estimer le biais et la variance sur les points de $S$ :
$$\widehat{\text{biais}}^2 = \frac{1}{m}\sum_{i=1}^{m}\big(\hat h(x_i) - y_i\big)^2, \qquad \widehat{\text{variance}} = \frac{1}{m}\sum_{i=1}^{m}\frac{1}{k}\sum_{j=1}^{k}\big(h_{S_j}(x_i) - \hat h(x_i)\big)^2.$$

Ce sont des **estimateurs** : par la loi des grands nombres, à $S$ fixé, $\hat h(x) \to \mathbb{E}\big[h_{S_1}(x) \mid S\big]$ quand $k \to \infty$, qui approche $\bar h(x)$ lorsque la loi empirique de $S$ approche $D$.


---

**Pour approfondir :** *Understanding Machine Learning*, section 5.2 ([lire dans le PDF du livre, p. 64](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=64)) ; P. Domingos, *A Unified Bias-Variance Decomposition*, ICML 2000.

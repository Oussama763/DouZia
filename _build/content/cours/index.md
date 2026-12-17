title: Cours
description: Les sept chapitres du cours de théorie de l'apprentissage, de l'ERM à la validation croisée.
cards: yes
toc: no
---
Ce cours répond à une question centrale : à quelles conditions une machine peut-elle apprendre, à partir de données historiques, un modèle qui reste bon sur des données qu’elle n’a jamais vues ? Il reprend les sept chapitres du cours *Machine Learning: Theory and Algorithms* (ENSIAS, Pr. Hssayni), réécrits en français dans un style rigoureux : cadre probabiliste explicite, définitions quantifiées et démonstrations complètes.

Le fil conducteur est l’écart entre deux quantités : le risque empirique $L_S(h)$, mesuré sur l’échantillon d’apprentissage, et le risque $L_D(h)$, mesuré sous la loi réelle des données. Apprendre, c’est rendre le premier petit tout en garantissant que le second le suit.


### Notations utilisées dans tout le cours

- $\mathcal{X}$ : espace des entrées ; $\mathcal{Y}$ : ensemble des étiquettes ; $\mathcal{Z} = \mathcal{X} \times \mathcal{Y}$.
- $D$ : loi de probabilité (inconnue) sur $\mathcal{Z}$ ; dans le cadre déterministe, $D$ est une loi sur $\mathcal{X}$ et $f : \mathcal{X} \to \mathcal{Y}$ la fonction cible.
- $S = (z_1, \dots, z_m) \sim D^m$ : échantillon de $m$ exemples i.i.d. de loi $D$, avec $z_i = (x_i, y_i)$.
- $H$ : classe d'hypothèses $h : \mathcal{X} \to \mathcal{Y}$ ; $h_S = A(S)$ : hypothèse renvoyée par l'algorithme $A$.
- $\ell : H \times \mathcal{Z} \to \mathbb{R}_+$ : fonction de perte ; $L_D(h) = \mathbb{E}_{z \sim D}[\ell(h, z)]$ : risque ; $L_S(h) = \frac{1}{m}\sum_{i=1}^{m} \ell(h, z_i)$ : risque empirique.
- $\varepsilon \in \,]0, 1[$ : précision ; $\delta \in \,]0, 1[$ : confiance (probabilité d'échec tolérée).
- $\mathbf{1}_A$ : indicatrice ; $[\![1, m]\!]$ : entiers de $1$ à $m$ ; $|H|$ : cardinal ; $\lceil t \rceil$ : partie entière supérieure.

Les énoncés sont numérotés par chapitre (définition 2.8, théorème 4.14…). Les rares résultats dont la démonstration dépasse le cours sont signalés « admis », avec une référence.


### Les chapitres

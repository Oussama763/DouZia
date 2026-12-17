title: Cours
description: Les sept chapitres du cours de théorie de l'apprentissage, de l'ERM à la validation croisée.
cards: yes
toc: no
---
Ce cours répond à une question centrale : à quelles conditions une machine peut-elle apprendre, à partir de données historiques, un modèle qui reste bon sur des données qu’elle n’a jamais vues ? Il reprend les sept chapitres du cours *Machine Learning: Theory and Algorithms* (ENSIAS, Pr. Hssayni), réécrits en français et complétés par les démonstrations que les diapositives ne font qu’esquisser.

Le fil conducteur est l’écart entre deux erreurs : l’erreur empirique L\_S(h), mesurée sur l’échantillon d’apprentissage, et l’erreur de généralisation L\_D(h), mesurée sur la distribution réelle des données. Apprendre, c’est rendre la première petite tout en garantissant que la seconde la suit.


### Notations utilisées dans tout le cours

- X : espace des entrées (features), Y : ensemble des étiquettes (labels), Z = X × Y.
- S = {(x1, y1), …, (xm, ym)} : échantillon d’apprentissage de taille m ; S\_test = {(x\_{m+1}, y\_{m+1}), …, (xM, yM)} : échantillon de test.
- D : distribution de probabilité (inconnue) qui génère les données ; f : fonction cible (inconnue).
- H : ensemble (classe) d’hypothèses ; h ∈ H : une hypothèse ; h\_S : l’hypothèse choisie par l’algorithme à partir de S.
- L\_S(h) : erreur empirique ; L\_D(h) : erreur de généralisation (erreur réelle).
- ε : paramètre de précision ; δ : paramètre de confiance (probabilité d’échec).


### Les chapitres

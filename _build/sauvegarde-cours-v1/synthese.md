title: Synthèse et formules clés
description: Toutes les complexités d'échantillon, la hiérarchie des notions d'apprentissage et dix points clés.
---
Toute la théorie tient en une idée : on apprend quand l’erreur empirique L\_S est petite *et* proche de l’erreur réelle L\_D, et cette proximité dépend de la complexité de H (|H|, d\_VC ou longueur de description) face au nombre d’exemples m.

### Complexités d’échantillon

| Cadre | Hypothèses | Taille d’échantillon suffisante | Règle |
| --- | --- | --- | --- |
| PAC | H finie, réalisable | m ≥ ln(\|H\|/δ) / ε | ERM |
| Convergence uniforme | H finie | m ≥ ln(2\|H\|/δ) / (2ε²) | — |
| APAC | H finie, agnostique | m ≥ 2·ln(2\|H\|/δ) / ε² | ERM |
| APAC | d\_VC(H) = d < ∞ | m de l’ordre de (d + ln(1/δ)) / ε² | ERM |
| PAC | d\_VC(H) = d < ∞ | m de l’ordre de (d·ln(1/ε) + ln(1/δ)) / ε | ERM |
| NUL | H = ∪ H\_n, d\_VC(H\_n) < ∞ | m\_{H\_n(h)}^CU(ε/2, 6δ/(π·n(h))²) | SRM |
| NUL | H dénombrable, langage sans préfixe | dépend de \|h\| | MDL |

### Hiérarchie des notions d’apprentissage

De la plus forte à la plus faible :

1. **PAC** : erreur absolue ≤ ε (cas réalisable).
2. **Convergence uniforme ⇔ APAC ⇔ d\_VC finie** (classification binaire) : erreur ≤ meilleure erreur de H + ε, avec une taille m(ε, δ) commune à toutes les hypothèses.
3. **Apprentissage non uniforme** : la taille dépend aussi de h ; caractérisé par H = union dénombrable de classes de d\_VC finie.
4. **Consistance** : la taille dépend aussi de la distribution D.

### Dix points clés

1. Le Machine Learning exige un modèle sous-jacent, l’absence de solution analytique et des données.
2. ERM sans restriction de H mène à la mémorisation : il faut un biais inductif, choisi avant de voir les données.
3. L’inégalité de Boole et la majoration (1 − ε)^m ≤ e^{−εm} donnent la borne PAC des classes finies.
4. L’inégalité de Hoeffding donne la convergence uniforme des classes finies.
5. Un échantillon (ε/2)-représentatif suffit pour que ERM soit à ε de la meilleure hypothèse de H.
6. No-Free-Lunch : aucun algorithme n’apprend tout ; la connaissance a priori est indispensable.
7. La dimension VC est la taille du plus grand ensemble pulvérisé ; elle caractérise l’apprentissage PAC en classification.
8. Erreur moyenne = biais² + variance + bruit ; le bruit est irréductible.
9. SRM et MDL minimisent erreur empirique + pénalité de complexité ; le rasoir d’Occam en est l’intuition.
10. En pratique, on choisit le modèle par l’erreur de validation, ou par validation croisée k-fold si les données sont rares.

### Références

- Shai Shalev-Shwartz et Shai Ben-David, *Understanding Machine Learning: From Theory to Algorithms*, Cambridge University Press, 2014 ([livre en PDF](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf)).
- Yaser S. Abu-Mostafa, Malik Magdon-Ismail, Hsuan-Tien Lin, *Learning from Data*, AMLBook, 2012.
- Source : diapositives du cours *Machine Learning: Theory and Algorithms*, Pr. Hssayni, ENSIAS, chapitres 1 à 7.

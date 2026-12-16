# Cahier des charges – POC TeamSite (démo investisseurs)

Dec 16, 2026 · @t

## 1. Contexte et objectif du POC

Le POC (preuve de concept) est une démo interactive de TeamSite, conçue pour montrer aux investisseurs, en moins de 10 minutes, à quoi l'application ressemblera et quel problème elle résout. Il ne s'agit pas d'un produit livrable aux chantiers.

**TeamSite** est une application de chantier pour les PME et grandes entreprises de construction belges : chaque ouvrier sait quoi faire, avec quel matériel, en sécurité, et il est pointé automatiquement (voir la fiche de projet TeamSite).

**Objectifs du POC**

- Rendre le concept tangible : un parcours ouvrier et un parcours chef de chantier cliquables sur smartphone et navigateur.
- Démontrer les différenciateurs : une seule application, traduction automatique des consignes, interface ultra-simple pour l'ouvrier, fonctionnement hors ligne.
- Appuyer l'argument d'entrée sur le marché : le pointage obligatoire Check In and Out at Work à partir du 1er avril 2027.
- Soutenir le pitch (modèle à \~110 € / mois / chantier) avec un support visuel crédible.

**Principe directeur :** montrer, pas construire. Les données sont simulées et les intégrations externes sont maquettées ; seuls les écrans et les enchaînements clés sont réalistes.

## 2. Périmètre : ce qui est inclus et exclu

Le POC couvre cinq parcours fonctionnels jouables de bout en bout ; tout le reste est simulé ou hors périmètre.

| Domaine | Dans le POC | Hors POC |
| --- | --- | --- |
| Tâches et matériel | Planning du jour, matériel par tâche, alerte de livraison, signalement « il manque » en une photo | Gestion complète des commandes fournisseurs |
| Communication | Fil par chantier et par équipe, consigne envoyée à tous | Messagerie privée, appels |
| Traduction | Traduction automatique FR / NL / EN / RO / PL / AR (à confirmer), pictogrammes, lecture audio | Entraînement ou optimisation d'un modèle propre |
| Sécurité | Bouton « Signaler » en 3 gestes, alerte chef et coordinateur, liste des présents | Procédure d'urgence complète, intégration aux services d'urgence |
| Pointage | Scan QR entrée / sortie, historique, écran de transmission ONSS simulé | Connexion réelle au web service Check In and Out at Work (ONSS) |
| Hors ligne | Mode hors ligne simulé dans l'application et animation du boîtier Wi-Fi local | Boîtier physique, synchronisation réelle |
| Stock | Inventaire de début de chantier, mise à jour de fin de journée par scan QR | Intégration à des ERP existants |
| Administratif | Tableau de bord chef de chantier (web) | Facturation, abonnements, gestion des comptes, RGPD opérationnel |

**Contraintes assumées :** données fictives, authentification simplifiée, aucun certificat ONSS, aucune publication sur les stores.

## 3. Utilisateurs cibles et scénario de démo

La démo suit une journée de chantier fictive, racontée par trois personnages en 8 à 10 minutes.

| Persona | Rôle dans la démo | Support |
| --- | --- | --- |
| Ouvrier (ex. Ahmed, langue native « arabe ») | Voit ses tâches, reçoit une consigne traduite, signale un danger, pointe | Application mobile |
| Chef de chantier (ex. Sophie) | Attribue des tâches, vérifie le matériel, envoie une consigne à tous, gère le stock du soir | Tableau de bord web + mobile |
| Responsable sécurité / RH (ex. Marc) | Reçoit l'alerte, consulte les présents et l'historique de pointage | Tableau de bord web |

**Scénario de démo (ordre de présentation)**

1. **7h30 – Arrivée :** l'ouvrier scanne le QR code à l'entrée ; le pointage apparaît côté chef et vers l'ONSS (simulé).
2. **7h35 – Tâches :** l'ouvrier voit ses tâches du jour et le matériel associé.
3. **8h00 – Consigne :** le chef envoie une consigne en français ; elle s'affiche traduite chez l'ouvrier, avec pictogramme et lecture audio.
4. **10h00 – Matériel manquant :** l'ouvrier photographie le manque ; le chef est alerté et réaffecte la tâche.
5. **11h00 – Danger :** l'ouvrier signale un danger (photo, lieu, gravité) ; le chef et le coordinateur sécurité sont alertés ; la liste des présents est affichée.
6. **14h00 – Zone sans réseau :** le réseau tombe ; l'application indique « mode hors ligne via boîtier » et continue de fonctionner.
7. **17h00 – Fin de journée :** mise à jour du stock par scan, pointage de sortie, synchronisation finale.

## 4. Exigences fonctionnelles

Priorités : **P1** = indispensable à la démo, **P2** = souhaitable si le délai le permet.

| Réf. | Exigence | Persona | Priorité |
| --- | --- | --- | --- |
| F1 | Liste des tâches du jour avec statut et bouton « Terminé » | Ouvrier | P1 |
| F2 | Matériel rattaché à chaque tâche ; alerte « livraison non confirmée » la veille | Ouvrier, chef | P1 |
| F3 | Signalement d'un manque de matériel en une photo | Ouvrier | P1 |
| F4 | Attribution dynamique de tâches et vue d'avancement par équipe | Chef | P1 |
| F5 | Fil de discussion par chantier et par équipe (consignes, plans, photos) | Tous | P1 |
| F6 | Envoi d'une consigne à tous en une fois | Chef | P1 |
| F7 | Traduction automatique de la consigne dans la langue de chaque ouvrier | Ouvrier | P1 |
| F8 | Pictogrammes et lecture audio pour les consignes importantes | Ouvrier | P1 |
| F9 | Bouton « Signaler » en 3 gestes : photo, lieu, gravité | Ouvrier | P1 |
| F10 | Alerte immédiate au chef et au coordinateur sécurité, avec accusé de réception | Chef, sécurité | P1 |
| F11 | Liste des présents en temps réel (cas d'évacuation) | Sécurité | P1 |
| F12 | Pointage entrée / sortie par scan de QR code, avec historique | Ouvrier, RH | P1 |
| F13 | Écran de transmission vers Check In and Out at Work (simulé, statut « envoyé ») | RH | P1 |
| F14 | Inventaire de début de chantier (import d'un bon de commande, liste du matériel) | Chef | P2 |
| F15 | Mise à jour du stock en fin de journée en un clic ou un scan, avec rappel automatique | Chef, ouvrier | P1 |
| F16 | Mode hors ligne simulé : bandeau d'état, actions mises en file d'attente, synchronisation visible | Tous | P1 |
| F17 | Sélecteur de personnage et de langue pour changer de point de vue pendant la démo | Présentateur | P1 |
| F18 | Bouton « réinitialiser la démo » remettant les données à l'état initial | Présentateur | P1 |

## 5. Exigences non fonctionnelles, UX et données de démo

L'expérience doit convaincre en premier lieu sur la simplicité pour l'ouvrier, l'argument central du projet.

**UX et design**

- Mobile d'abord (smartphone), grands boutons, pas plus de 3 actions pour toute tâche ouvrière.
- Couleurs, contrastes et pictogrammes lisibles en plein soleil et avec des gants.
- Tableau de bord web responsive pour le chef de chantier et la sécurité.
- Identité visuelle TeamSite cohérente (logo, palette, typographie), validée avant le développement.

**Qualité et performance**

- Chargement initial inférieur à 3 secondes sur une connexion 4G.
- Aucun plantage pendant la démo ; fonctionnement possible sans Internet grâce à des réponses préenregistrées.
- Compatible avec iPhone, Android et les navigateurs récents (Chrome, Safari).

**Données de démo**

- Un chantier fictif (ex. rénovation d'un immeuble à Bruxelles), 12 ouvriers, 3 équipes, 4 langues.
- Une quinzaine de tâches, une dizaine de références de matériel, 2 incidents préchargés.
- Traductions préenregistrées pour les consignes de la démo, afin d'éviter une dépendance à une API en direct (et son coût, voir le risque 8 du dossier de projet).

**Sécurité et conformité**

- Aucune donnée personnelle réelle ; noms, photos et numéros fictifs.
- Hébergement dans l'UE ; mention explicite « Prototype de démonstration » dans l'interface.
- L'intégration ONSS est présentée comme maquette, jamais comme conforme ou certifiée.

## 6. Architecture technique proposée

Le POC repose sur une seule base de code web installable sur smartphone, alimentée par des données fictives ; l'ONSS et le boîtier hors ligne sont des maquettes.

*Diagram: Trois clients réels sur un cœur de démo, deux intégrations simulées (architecture du POC · 3 clients, 1 cœur, 2 maquettes)*

Les traits pleins sont du code réel ; les cadres en pointillés sont simulés pour la démo.

| Couche | Choix proposé (à valider par l'équipe technique) | Raison |
| --- | --- | --- |
| Interface | Application web progressive (PWA), responsive | Un seul développement pour mobile et tableau de bord, démonstrable sans store |
| Back-end et données | API légère et base hébergée dans l'UE, jeu de données chargé au démarrage | Rapidité de mise en place, réinitialisation simple |
| Scan QR | Lecture par la caméra du navigateur | Pas d'application native à installer |
| Traduction et audio | Textes préenregistrés, synthèse vocale du navigateur | Pas de coût ni de risque de panne en direct |
| Temps réel | Notifications simulées entre les appareils de démo | Montrer l'alerte instantanée sans infrastructure lourde |

## 7. Planning, livrables, budget et critères de succès

Le POC est réalisable en environ 6 semaines, avec une démo répétée avant la présentation aux investisseurs. Les durées sont des propositions à confirmer avec l'équipe.

**Planning proposé**

1. **Semaine 1 – Cadrage et design :** validation du scénario de démo, maquettes des écrans, identité visuelle.
2. **Semaines 2 à 3 – Parcours ouvrier :** tâches, matériel, consigne traduite, signalement, pointage QR.
3. **Semaines 3 à 4 – Parcours chef et sécurité :** tableau de bord, attribution, alertes, stock, présents.
4. **Semaine 5 – Hors ligne, ONSS simulé et données :** mode hors ligne, écran de transmission, jeu de données et traductions.
5. **Semaine 6 – Tests et répétitions :** correction des bugs, test sur téléphones réels, deux répétitions chronométrées.

**Livrables**

| Livrable | Description |
| --- | --- |
| POC hébergé | Lien unique, accessible sur smartphone et ordinateur |
| Script de démo | Déroulé minuté de 8 à 10 minutes, aligné sur le pitch existant |
| Vidéo de secours | Enregistrement de la démo, utilisable si le réseau ou l'appareil fait défaut |
| Note « réel vs simulé » | Une page qui liste honnêtement ce qui est maquetté, pour répondre aux questions des investisseurs |

**Budget**

- Estimation à chiffrer après validation du périmètre : jours de développement et de design, hébergement, nom de domaine.
- À préciser : qui développe (équipe interne ou prestataire) et le budget disponible.

**Critères de succès**

- Les 7 étapes du scénario se déroulent sans erreur, deux fois de suite, sur téléphone.
- Un non-initié réalise le parcours ouvrier (tâche, signalement, pointage) en moins de 2 minutes, sans explication.
- La démo tient en 10 minutes maximum et reste utilisable sans Internet.
- Les investisseurs peuvent distinguer clairement ce qui est réel de ce qui est simulé.

**Risques et questions ouvertes**

- Langues de démo à confirmer avec le terrain (le dossier ne les liste pas).
- Calendrier du pointage : le 1er avril 2027 reste soumis à un report possible (voir l'analyse SWOT du dossier).
- Présentation de l'intégration ONSS : toujours comme maquette, car aucun accès technique n'est encore obtenu.

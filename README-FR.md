# BTP Manager Pro — version 0.1

Socle initial d'un ERP de gestion pour entreprises du bâtiment et des travaux publics.

## Configuration
- Application Web/PWA : React + TypeScript + Vite
- Application Android : Capacitor
- Langue de l'interface : français
- Identifiant Android : `dz.btpmanager.pro`

## Prérequis
- Node.js 20 ou supérieur
- npm
- Pour une compilation Android locale : Android SDK et Java 21

## Lancer en développement
```bash
npm install
npm run dev
```

## Construire la version Web
```bash
npm run build
```
Les fichiers Web sont générés dans `dist/`.

## Générer Android
```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android
gradle assembleDebug
```

Le workflow GitHub Actions `.github/workflows/build-android.yml` automatise la génération de l'APK debug après envoi sur la branche `main` ou lancement manuel.

## État de cette version
Cette version fournit le shell de l'application, la navigation et le tableau de bord de démonstration. Les modules métiers, l'authentification réelle, la base de données distante, la synchronisation hors ligne et les exports seront développés par étapes. Les chiffres affichés à zéro sont des valeurs de démonstration, pas des données comptables.

## Prochaines étapes
1. Modèle de données et base PostgreSQL.
2. Authentification et rôles.
3. Gestion des clients et marchés.
4. DQE/BPU et métrés.
5. Attachements, situations, révisions et DGD.
6. Chantiers, achats, stocks, matériel et personnel.
7. Finance, rapports, PDF et Excel.

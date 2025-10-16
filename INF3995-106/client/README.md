**Note: this file describe the web client for the project**

# Description

Le client permet d'afficher toutes les donnees et de controler les missions des robots.

# Demarrer le serveur client

## Sans Docker

### Installer les dependances

```bash
    sudo apt-get install nodejs
    npm install @angular/cli@11 -g
    cd app && npm ci
```

### Demarrer le serveur

```bash
    npm start
```

## Avec Docker

```bash
    cd app
    sudo docker build -f Dockerfile.angular -t angular-app
    sudo docker run -p 4200:4200 angular-app
```

# Contribuer

Pour contribuer pour ameliorer le client, merci de bein vouloir suivre ces etapes:

Cloner le repo sur votre machine locale:

```bash
   git clone https://gitlab.com/polytechnique-montr-al/inf3995/20233/equipe-106/INF3995-106.git
   cd client
```

Creer une nouvelle branche pour les changements. La branche doit etre nome a partir de ce format:

```bash
git branch <number-of-the-gitlab-issue>-client-<short-description>
```

Commit les changement et rends les disponible:

```bash
git add .
git commit -m "<commit-message>"
```

Creer une merge request et attend les revues de code

Merci de contribuer sur notre client!

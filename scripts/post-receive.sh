#!/bin/bash

# Configuration
GIT_DIR="/home/git/front-<projet>.git"
DIR_BASE="/siteweb/<projet>"
DIR_TEMP="$DIR_BASE/front-temp"
DIR_PROD="$DIR_BASE/front"
# user
GIT_USER="git"
DEPLOY_USER="debian"  # Utilisateur propriétaire qui build.
WEB_USER="www-data"        # Utilisateur du serveur web.

# Liste des fichiers/dossiers à copier ( cas de symfony 8 ).
FILES_TO_COPY=(
    "dist"
)

# Fonction pour copier les fichiers sélectivement
copy_files() {
    local source="$1"
    local dest="$2"
    # Ajustement temporaire pour permettre l'écriture au DEPLOY_USER si le dossier existe déjà
    if [ -d "$dest" ]; then
        sudo chown -R $DEPLOY_USER:$DEPLOY_USER "$dest"
        sudo chmod -R u+rwX "$dest"
    fi
    for item in "${FILES_TO_COPY[@]}"; do
        if [ -e "$source/$item" ]; then
            echo "Copie de $item..."
            if [ -d "$source/$item" ]; then
                sudo mkdir -p "$dest/$item"
                sudo rsync -a --delete "$source/$item/" "$dest/$item/"
            else
                sudo cp -f "$source/$item" "$dest/$item"
            fi
            # Droits initiaux pour le build
            sudo chown -R $DEPLOY_USER:$GIT_USER "$dest/$item"
            sudo chmod -R 775 "$dest/$item"
        fi
    done
}

while read oldrev newrev ref
do
    # Vérifier que c'est un tag et que la branche est la bonne.
    if [[ $ref == refs/tags/* ]]; then
        echo "📦 Déploiement détecté pour la référence : $ref"
        if [ -d "$DIR_TEMP" ]; then
            sudo rm -rf "$DIR_TEMP"
        fi
        # 1. Initialisation sécurisée des répertoires
        for dir in "$DIR_TEMP" "$DIR_PROD"; do
            if [ ! -d "$dir" ]; then
                sudo mkdir -p "$dir"
                sudo chown $DEPLOY_USER:$GIT_USER "$dir"
                sudo chmod 2775 "$dir"
            fi
        done
        # 2. Extraction depuis Git vers TEMP (Droits accordés à DEPLOY_USER)
        sudo chown -R $DEPLOY_USER:$GIT_USER "$DIR_TEMP"
        git --work-tree="$DIR_TEMP" --git-dir="$GIT_DIR" checkout -f "$ref"
        # 3. Copier de temp vers production
        echo "Copie vers production..."
        copy_files "$DIR_TEMP" "$DIR_PROD"

        # 4. Exécuter le script de déploiement
        if [ -f "$DIR_TEMP/scripts/deploy-prod.sh" ]; then
            sudo -u $DEPLOY_USER bash "$DIR_TEMP/scripts/deploy-prod.sh"
            if [ $? -ne 0 ]; then
                echo "❌ Échec du script deploy-prod.sh"
            fi
        else
            echo "⚠️ Aucun script deploy-prod.sh trouvé dans le dossier de production"
        fi

        # 5. Ajustement final des permissions pour la PRODUCTION (Sécurité WWW-DATA)
        echo "🔒 Ajustement final des permissions pour le serveur Web..."
        sudo chown -R $WEB_USER:$DEPLOY_USER "$DIR_PROD"

        # 6. Nettoyer le dossier temporaire
        sudo rm -rf "$DIR_TEMP"
        echo "🎉 APPLICATION DE PRODUCTION MISE À JOUR AVEC SUCCÈS"
    fi
done

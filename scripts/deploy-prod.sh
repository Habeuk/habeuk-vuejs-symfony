#!/bin/bash
#
# create-htaccess.sh
# Crée le fichier .htaccess pour le routage front-end .htaccess

DIR_BASE="/siteweb/<projet>"
DIR_PROD="$DIR_BASE/front/dist"
DIR_TEMP="$DIR_BASE/front-temp"
SOURCE_FILE="$DIR_TEMP/scripts/.htaccess"
SERVICE_FILE="$DIR_PROD/.htaccess"
DEPLOY_USER="debian"  # Utilisateur propriétaire qui build.
WEB_USER="www-data"        # Utilisateur du serveur web.


echo " ============= Debut copie .htaccess"
sudo cp "$SOURCE_FILE" "$SERVICE_FILE"
sudo chown "$WEB_USER":"$DEPLOY_USER" "$SERVICE_FILE"
sudo chmod 644 "$SERVICE_FILE"
echo "✅ .htaccess créé dans $DIR_PROD"

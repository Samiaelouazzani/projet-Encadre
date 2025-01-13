#include "gestion_location.h"

Voiture voitures[MAX_CARS];  // Tableau pour stocker les voitures
int nombre_voitures = 0;     // Compteur de voitures ajoutées

// Fonction pour afficher le menu principal
void afficherMenu() {
    printf("Menu Principal :\n");
    printf("1. Ajouter une voiture\n");
    printf("2. Modifier une voiture\n");
    printf("3. Supprimer une voiture\n");
    printf("4. Afficher les voitures disponibles\n");
    printf("5. Rechercher une voiture\n");
    printf("6. Trier les voitures\n");
    printf("7. Quitter\n");
    printf("Choisissez une option : ");
}

// Fonction pour ajouter une voiture
void ajouterVoiture() {
    if (nombre_voitures >= MAX_CARS) {
        printf("Le nombre maximal de voitures a été atteint.\n");
        return;
    }
    Voiture v;
    printf("Saisir l'ID de la voiture: ");
    scanf("%d", &v.id);
    printf("Saisir la marque de la voiture: ");
    scanf("%s", v.marque);
    printf("Saisir le modèle de la voiture: ");
    scanf("%s", v.modele);
    printf("Saisir le type de carburant: ");
    scanf("%s", v.carburant);
    printf("Saisir le nombre de places: ");
    scanf("%d", &v.nb_places);
    printf("Saisir le type de transmission (automatique/manuelle): ");
    scanf("%s", v.transmission);
    printf("Saisir le prix de location par jour: ");
    scanf("%f", &v.prix_location);
    v.disponible = 1;  // Par défaut, la voiture est disponible

    voitures[nombre_voitures++] = v;
    printf("Voiture ajoutée avec succès.\n");
}

// Fonction pour modifier une voiture
void modifierVoiture() {
    int id, found = 0;
    printf("Saisir l'ID de la voiture à modifier: ");
    scanf("%d", &id);
    for (int i = 0; i < nombre_voitures; i++) {
        if (voitures[i].id == id) {
            found = 1;
            printf("Saisir la nouvelle marque de la voiture: ");
            scanf("%s", voitures[i].marque);
            printf("Saisir le nouveau modèle de la voiture: ");
            scanf("%s", voitures[i].modele);
            printf("Saisir le nouveau type de carburant: ");
            scanf("%s", voitures[i].carburant);
            printf("Saisir le nouveau nombre de places: ");
            scanf("%d", &voitures[i].nb_places);
            printf("Saisir le nouveau type de transmission (automatique/manuelle): ");
            scanf("%s", voitures[i].transmission);
            printf("Saisir le nouveau prix de location par jour: ");
            scanf("%f", &voitures[i].prix_location);
            break;
        }
    }
    if (!found) {
        printf("Voiture non trouvée.\n");
    } else {
        printf("Voiture modifiée avec succès.\n");
    }
}

// Fonction pour supprimer une voiture
void supprimerVoiture() {
    int id, found = 0;
    printf("Saisir l'ID de la voiture à supprimer: ");
    scanf("%d", &id);
    for (int i = 0; i < nombre_voitures; i++) {
        if (voitures[i].id == id) {
            found = 1;
            for (int j = i; j < nombre_voitures - 1; j++) {
                voitures[j] = voitures[j + 1];
            }
            nombre_voitures--;
            break;
        }
    }
    if (!found) {
        printf("Voiture non trouvée.\n");
    } else {
        printf("Voiture supprimée avec succès.\n");
    }
}

// Fonction pour afficher les voitures disponibles
void afficherVoituresDisponibles() {
    printf("Voitures disponibles :\n");
    for (int i = 0; i < nombre_voitures; i++) {
        if (voitures[i].disponible == 1) {
            printf("ID: %d, Marque: %s, Modèle: %s, Prix: %.2f€/jour\n",
                   voitures[i].id, voitures[i].marque, voitures[i].modele, voitures[i].prix_location);
        }
    }
}

// Fonction pour rechercher une voiture
void rechercherVoiture() {
    char marque[MAX_BRAND_LEN];
    printf("Saisir la marque de la voiture à rechercher: ");
    scanf("%s", marque);
    printf("Voitures trouvées :\n");
    for (int i = 0; i < nombre_voitures; i++) {
        if (strcmp(voitures[i].marque, marque) == 0) {
            printf("ID: %d, Marque: %s, Modèle: %s, Prix: %.2f€/jour, %s\n",
                   voitures[i].id, voitures[i].marque, voitures[i].modele,
                   voitures[i].prix_location, voitures[i].disponible ? "Disponible" : "Non disponible");
        }
    }
}

// Fonction pour trier les voitures
void trierVoitures() {
    for (int i = 0; i < nombre_voitures - 1; i++) {
        for (int j = i + 1; j < nombre_voitures; j++) {
            if (voitures[i].prix_location > voitures[j].prix_location) {
                Voiture temp = voitures[i];
                voitures[i] = voitures[j];
                voitures[j] = temp;
            }
        }
    }
    printf("Les voitures ont été triées par prix de location.\n");
}

// Fonction pour charger les voitures depuis un fichier CSV
void chargerVoitures() {
    FILE *file = fopen(CSV_FILE, "r");
    if (file != NULL) {
        while (fscanf(file, "%d,%49[^,],%29[^,],%19[^,],%d,%19[^,],%f,%d\n",
                       &voitures[nombre_voitures].id, voitures[nombre_voitures].marque,
                       voitures[nombre_voitures].modele, voitures[nombre_voitures].carburant,
                       &voitures[nombre_voitures].nb_places, voitures[nombre_voitures].transmission,
                       &voitures[nombre_voitures].prix_location,
                       &voitures[nombre_voitures].disponible) != EOF) {
            nombre_voitures++;
        }
        fclose(file);
    }
}

// Fonction pour sauvegarder les voitures dans un fichier CSV
void sauvegarderVoitures() {
    FILE *file = fopen(CSV_FILE, "w");
    for (int i = 0; i < nombre_voitures; i++) {
        fprintf(file, "%d,%s,%s,%s,%d,%s,%.2f,%d\n",
                voitures[i].id, voitures[i].marque, voitures[i].modele,
                voitures[i].carburant, voitures[i].nb_places,
                voitures[i].transmission, voitures[i].prix_location,
                voitures[i].disponible);
    }
    fclose(file);
}

// Fonction pour saisir le nom de l'utilisateur
void saisirNomUtilisateur() {
    Utilisateur u;
    printf("Saisir votre nom: ");
    scanf("%s", u.nom);
    printf("Bienvenue, %s !\n", u.nom);
}

#ifndef GESTION_LOCATION_H
#define GESTION_LOCATION_H

#include <stdio.h>
#include <string.h>

// Constantes
#define MAX_CARS 100
#define MAX_NAME_LEN 50
#define MAX_BRAND_LEN 30
#define MAX_MODEL_LEN 30
#define CSV_FILE "cars.csv"

// Structures
typedef struct {
    int id;
    char marque[MAX_BRAND_LEN];
    char modele[MAX_MODEL_LEN];
    char carburant[20];
    int nb_places;
    char transmission[20];
    float prix_location;
    int disponible;
} Voiture;

typedef struct {
    char nom[MAX_NAME_LEN];
} Utilisateur;

// Prototypes des fonctions
void afficherMenu();
void ajouterVoiture();
void modifierVoiture();
void supprimerVoiture();
void afficherVoituresDisponibles();
void rechercherVoiture();
void trierVoitures();
void chargerVoitures();
void sauvegarderVoitures();
void saisirNomUtilisateur();

#endif // GESTION_LOCATION_H

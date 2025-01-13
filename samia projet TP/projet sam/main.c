#include "gestion_location.h"

int main() {
    chargerVoitures();  // Charger les voitures depuis le fichier CSV

    // Affichage du menu principal
    int choix;
    do {
        afficherMenu();
        scanf("%d", &choix);

        switch (choix) {
            case 1:
                ajouterVoiture();
                break;
            case 2:
                modifierVoiture();
                break;
            case 3:
                supprimerVoiture();
                break;
            case 4:
                afficherVoituresDisponibles();
                break;
            case 5:
                rechercherVoiture();
                break;
            case 6:
                trierVoitures();
                break;
            case 7:
                sauvegarderVoitures();  // Sauvegarder les voitures avant de quitter
                printf("Au revoir !\n");
                break;
            default:
                printf("Option invalide.\n");
        }
    } while (choix != 7);

    return 0;
}

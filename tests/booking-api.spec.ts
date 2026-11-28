import { test, expect } from '@playwright/test';
import { loginCredentials, newBooking, Booking } from '../test-data/bookingData';

// Forme de la réponse de POST /booking
interface CreateBookingResponse {
  bookingid: number;
  booking: Booking;
}

// "serial" : les tests s'exécutent dans l'ordre et s'arrêtent si l'un échoue,
// car chaque étape dépend de la précédente (token -> bookingid).
test.describe.serial('Restful-Booker : flux E2E de réservation', () => {
  // Variables partagées entre les tests (données chaînées)
  let token: string;
  let bookingId: number;

  test('a) POST /auth : génère un token d\'authentification', async ({ request }) => {
    const response = await request.post('/auth', { data: loginCredentials });

    // Le statut doit être 200
    expect(response.status()).toBe(200);

    const body = await response.json();

    // L'API renvoie 200 même avec de mauvais identifiants ({ reason: "Bad credentials" }),
    // donc on vérifie explicitement la présence du token.
    expect(body.token).toBeTruthy();

    // On sauvegarde le token pour l'étape de suppression
    token = body.token;
  });

  test('b) POST /booking : crée une réservation', async ({ request }) => {
    const response = await request.post('/booking', { data: newBooking });

    expect(response.status()).toBe(200);

    const body: CreateBookingResponse = await response.json();

    // Un identifiant valide a bien été généré
    expect(body.bookingid).toBeGreaterThan(0);

    // La réponse correspond exactement aux données envoyées
    expect(body.booking).toEqual(newBooking);

    // On sauvegarde l'id pour les étapes suivantes
    bookingId = body.bookingid;
  });

  test('c) GET /booking/{id} : vérifie que la réservation est bien enregistrée', async ({ request }) => {
    const response = await request.get(`/booking/${bookingId}`);

    expect(response.status()).toBe(200);

    // Les données relues doivent être identiques à celles envoyées
    const body: Booking = await response.json();
    expect(body).toEqual(newBooking);
  });

  test('d) DELETE /booking/{id} : supprime la réservation avec le token', async ({ request }) => {
    const response = await request.delete(`/booking/${bookingId}`, {
      // Authentification via le cookie "token"
      headers: { Cookie: `token=${token}` },
    });

    // L'API renvoie 201 (Created) pour une suppression réussie
    expect(response.status()).toBe(201);

    // Bonus : la réservation ne doit plus exister (404 Not Found)
    const check = await request.get(`/booking/${bookingId}`);
    expect(check.status()).toBe(404);
  });
});
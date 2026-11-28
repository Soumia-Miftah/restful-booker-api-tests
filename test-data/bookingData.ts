// ---------- Interfaces (types TypeScript) ----------

// Identifiants envoyés à POST /auth
export interface LoginCredentials {
  username: string;
  password: string;
}

// Dates de séjour d'une réservation
export interface BookingDates {
  checkin: string;  // format AAAA-MM-JJ
  checkout: string; // format AAAA-MM-JJ
}

// Corps d'une réservation (requête POST /booking et réponse GET /booking/{id})
export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string; // optionnel
}

// ---------- Données de test ----------

// Identifiants publics de la démo Restful-Booker
export const loginCredentials: LoginCredentials = {
  username: 'admin',
  password: 'password123',
};

// Réservation utilisée pour le scénario de test
export const newBooking: Booking = {
  firstname: 'Sara',
  lastname: 'Benali',
  totalprice: 150,
  depositpaid: true,
  bookingdates: {
    checkin: '2026-12-01',
    checkout: '2026-12-05',
  },
  additionalneeds: 'Breakfast',
};
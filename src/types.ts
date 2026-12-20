export type RatingCategoryKey =
  | 'sleepComfort'
  | 'roomCleanliness'
  | 'peaceAndQuiet'
  | 'staffCare';

export type StayAgainOption = 'Yes' | 'Maybe' | 'No';

export interface StayRatings {
  sleepComfort: number | null;
  roomCleanliness: number | null;
  peaceAndQuiet: number | null;
  staffCare: number | null;
}

export interface StayFormData {
  guestName: string;
  roomType: string;
  checkInDate: string;
  checkOutDate: string;
  ratings: StayRatings;
  wouldStayAgain: StayAgainOption | null;
  guestNote: string;
}

export interface GuestbookEntry {
  id: string;
  submittedAt: string;
  guestName: string;
  roomType: string;
  checkInDate: string;
  checkOutDate: string;
  ratings: Record<RatingCategoryKey, number>;
  wouldStayAgain: StayAgainOption;
  guestNote: string;
}

export const ROOM_TYPES = [
  'Moonlit Attic Suite',
  'Garden Conservatory Room',
  'Courtyard Twin',
  'Bell Tower Loft',
  'Quiet Corner Queen',
  'Crescent Balcony King',
] as const;

export const RATING_CATEGORIES: { key: RatingCategoryKey; label: string }[] = [
  { key: 'sleepComfort', label: 'Sleep comfort' },
  { key: 'roomCleanliness', label: 'Room cleanliness' },
  { key: 'peaceAndQuiet', label: 'Peace & quiet' },
  { key: 'staffCare', label: 'Staff care' },
];

export const STAY_AGAIN_OPTIONS: StayAgainOption[] = ['Yes', 'Maybe', 'No'];

export const INITIAL_FORM_DATA: StayFormData = {
  guestName: '',
  roomType: '',
  checkInDate: '',
  checkOutDate: '',
  ratings: {
    sleepComfort: null,
    roomCleanliness: null,
    peaceAndQuiet: null,
    staffCare: null,
  },
  wouldStayAgain: null,
  guestNote: '',
};

export type BookingStatus = "confirmed" | "pending" | "cancelled"; // adjust to match your DB enum

export interface IBookingRes {
  id: number;
  event_id: number;
  attendee_id: number;
  tickets_booked: number;
  total_price: string;
  status: BookingStatus;
  created_at: string;
  updated_at: string;
}

export interface BookingEvent {
  id: number;
  title: string;
  date: string;
  location: string;
}

export interface IBookingListRes {
  id: number;
  event: BookingEvent;
  tickets_booked: number;
  total_price: string;
  status: BookingStatus;
  created_at: string;
}

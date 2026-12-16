export const mockNotifications = [
  ['Account Created Successfully', 'Your account has been set up successfully', '2 mins'],
  ['Appointment Confirmed', 'Your appointment has been confirmed with Alex', '2 mins'],
  ['Appointment Reminder', 'You have an appointment at 10:00 PM', '2 mins'],
  ['Profile edited successfully', 'Your profile has been updated successfully', '2 mins'],
]

export const mockNotificationRows = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  action: 'an read, fomd',
  category: 'Home decor',
  trade: 'Plumber',
  extra: '+2',
  date: 'May 02, 2024',
}))

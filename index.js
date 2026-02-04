const travelItinerary = {
  tripName: "Tahiti + Bora Bora Getaway",
  traveler: {
    name: "Briana Powers",
    contact: {
      email: "brianapowers78@gmail.com",
      phone: "314-412-6648"
    }
  },
  destinations: [
    {
      location: "Tahiti",
      arrivalDate: "2026-04-01",
      departureDate: "2026-04-03",
      activities: [
        {
          title: "Local Market Visit",
          date: "2026-04-02",
          time: "11:00 AM"
        },
        {
          title: "Beach Sunset Walk",
          date: "2026-04-02",
          time: "6:30 PM"
        }
      ]
    },
    {
      location: "Bora Bora",
      arrivalDate: "2026-04-03",
      departureDate: "2026-04-20",
      activities: [
        {
          title: "Snorkeling Safaris",
          date: "2026-04-04",
          time: "10:00 AM"
        },
        {
          title: "Jet Skiing",
          date: "2026-04-10",
          time: "1:00 PM"
        },
        {
          title: "Private Boat Tour",
          date: "2026-04-19",
          time: "9:00 AM"
        }
      ]
    }
  ]
};

console.log(travelItinerary);
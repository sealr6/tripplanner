# Road trip planner

A phone-first web app (installable PWA) for planning group road trips with one or more stays.

Live: https://sealr6.github.io/tripplanner/

- **Plan:** day-by-day itinerary with drives, check-in and check-out built in, daily weather at each stay, editable items and a check-out checklist per stay.
- **Drives:** every move between stays (plus day trips) gets up to 3 route options, ranked green / yellow / red. Each option shows hourly weather at the time you'd pass each town or high point, road events and weather alerts active when you'd pass, a suggested departure time, a departure-time comparison, stops along the way, and "Where am I?" (your location stays on the phone).
- **Places:** food, groceries, sights, outdoors and essentials near each stay, from OpenStreetMap, with a saved list.
- **Lists:** groceries, packing and any custom lists.
- **Trips:** keep several trips on the phone, and share one as a link or file.

Data: OSRM routing, Photon geocoding, Open-Meteo forecasts and elevation, OpenStreetMap / Overpass, DriveBC Open511 (BC), Environment Canada alerts, US National Weather Service alerts. Trips are stored only in the browser's local storage.

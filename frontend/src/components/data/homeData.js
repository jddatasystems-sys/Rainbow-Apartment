import hospitalImg from "../assets/img004.png";
import martImg from "../assets/img005.png";
import cafeImg from "../assets/img007.png";
import gymImg from "../assets/img006.png";
import theImg from "../assets/img008.png";
import libImg from "../assets/img009.png";

export const AMENITIES = [
  {
    label: "GYM",
    image: gymImg,
    title: "Modern Gym",
    desc: "Fully equipped gym with cardio, weights and personal training options.",
    details: ["Open: 6:00 AM – 10:00 PM", "Cardio + Strength", "Clean changing rooms"],
  },
  {
    label: "Hospital",
    image: hospitalImg,
    title: "Nearby Hospital",
    desc: "Fast medical access with trusted hospital services close to your residence.",
    details: ["Emergency support nearby", "Pharmacy access", "Family care"],
  },
  {
    label: "Mart",
    image: martImg,
    title: "Shopping Mart",
    desc: "Daily essentials and groceries within walking distance.",
    details: ["Fresh produce", "Household items", "Open daily"],
  },
  {
    label: "Cafe",
    image: cafeImg,
    title: "Coffee & Lounge",
    desc: "Comfortable space to relax, work or meet friends.",
    details: ["Coffee + snacks", "Cozy seating", "Wi-Fi available"],
  },
  {
    label: "Library",
    image: libImg,
    title: "Quiet Library",
    desc: "A peaceful reading and study area for residents.",
    details: ["Silent zones", "Reading desks", "Calm environment"],
  },
  {
    label: "Theater",
    image: theImg,
    title: "Mini Theater",
    desc: "Private entertainment space for movie nights and events.",
    details: ["Comfort seating", "Movie nights", "Resident bookings"],
  },
];

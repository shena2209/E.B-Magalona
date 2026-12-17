// Landmarks & natural attractions of E.B. Magalona.
// `featured: true` entries appear in the Home page highlights.
export const landmarks = [
  {
    slug: "tomongtong-mangrove-eco-trail",
    name: "Tomongtong Mangrove Eco-Trail",
    location: "Brgy. Tomongtong",
    category: "Natural attraction",
    featured: true,
    image: "/images/tomongtong-eco-trail.jpg",
    imageAlt: "Mangrove forest along the Tomongtong eco-trail",
    summary:
      "The town's most sought-after destination. Reforestation grew its mangrove forest from about 15 hectares in 2019 to 20 hectares, and white herons (tulabong) feed among the roots. A 360-degree viewing deck looks out over the trees.",
  },
  {
    slug: "isla-madalag-eco-haven",
    name: "Isla Madalag Eco Haven",
    location: "Brgy. Madalag",
    category: "Eco-tourism",
    featured: true,
    image: "/images/isla-madalag-eco-haven.jpg",
    imageAlt: "Mangrove eco-haven in Isla Madalag",
    summary:
      "Opened in June 2022 inside a five-hectare mangrove area. Visitors cruise by banca and dine on local seafood, in a barangay known for its oysters.",
  },
  {
    slug: "tuburan-sunset-view",
    name: "Tuburan Sunset View",
    location: "Brgy. Tuburan seaport",
    category: "Scenic viewpoint",
    featured: false,
    image: "/images/tuburan-sunset-view.jpg",
    imageAlt: "Sunset view at the Tuburan seaport",
    summary:
      "A seaside sunset spot run by the municipal government. It reopened on weekend afternoons and evenings, from 4:00 PM to 10:00 PM.",
  },
  {
    slug: "eb-magalona-town-hall",
    name: "E.B. Magalona Town Hall",
    location: "E.B. Magalona",
    category: "Civic landmark",
    featured: false,
    image: "/images/town-hall.jpg",
    imageAlt: "Exterior of E.B. Magalona Town Hall",
    summary: "The municipal hall of E.B. Magalona.",
  },
  {
    slug: "saravia-commercial-building",
    name: "Saravia Commercial Building",
    location: "E.B. Magalona",
    category: "Commercial landmark",
    featured: false,
    image: "/images/saravia-commercial-building.jpg",
    imageAlt: "Saravia Commercial Building in E.B. Magalona",
    summary: "A commercial building bearing the town's former name, Saravia.",
  },
  {
    slug: "st-joseph-parish",
    name: "St. Joseph the Worker Parish",
    location: "E.B. Magalona",
    category: "Religious landmark",
    featured: false,
    image: "/images/st-joseph-parish.jpg",
    imageAlt: "St. Joseph the Worker Parish church",
    summary: "A parish church in E.B. Magalona.",
  },
];

export const landmarkPhotos = landmarks.flatMap((landmark) =>
  landmark.image
    ? [
        {
          src: landmark.image,
          alt: landmark.imageAlt || landmark.name,
          caption: `${landmark.name} - ${landmark.location}`,
        },
      ]
    : [],
);

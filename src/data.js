export const WHATSAPP_NUMBER = "918696830248";

const carImageAssets = [
  {
    matches: ["dzire"],
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Maruti_Suzuki_Dzire_VXi_VVT.JPG/960px-Maruti_Suzuki_Dzire_VXi_VVT.JPG",
    source: "https://commons.wikimedia.org/wiki/File:Maruti_Suzuki_Dzire_VXi_VVT.JPG",
  },
  {
    matches: ["ertiga"],
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/2022_Maruti_Suzuki_Ertiga_LXi.jpg/960px-2022_Maruti_Suzuki_Ertiga_LXi.jpg",
    source: "https://commons.wikimedia.org/wiki/File:2022_Maruti_Suzuki_Ertiga_LXi.jpg",
  },
  {
    matches: ["innova", "crysta"],
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Toyota_Innova_Crysta.jpg/960px-Toyota_Innova_Crysta.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Toyota_Innova_Crysta.jpg",
  },
  {
    matches: ["scorpio"],
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/2024_Mahindra_Scorpio_Z8L_front.jpg/960px-2024_Mahindra_Scorpio_Z8L_front.jpg",
    source: "https://commons.wikimedia.org/wiki/File:2024_Mahindra_Scorpio_Z8L_front.jpg",
  },
  {
    matches: ["open jeep", "gypsy"],
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Maruti_Gypsy_MG_410_1992_%2812127002603%29.jpg/960px-Maruti_Gypsy_MG_410_1992_%2812127002603%29.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Maruti_Gypsy_MG_410_1992_(12127002603).jpg",
  },
  {
    matches: ["bolero"],
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Mahindra_Bolero_ZLX.jpg/960px-Mahindra_Bolero_ZLX.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Mahindra_Bolero_ZLX.jpg",
  },
  {
    matches: ["old thar", "thar"],
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Mahindra_Thar_SUV_in_%22Red_Rage%22_color_at_Ashiana_Brahmanda%2C_East_Singbhum_India_%28Ank_Kumar%2C_Infosys_limited%29_02_%28cropped%29.jpg/960px-Mahindra_Thar_SUV_in_%22Red_Rage%22_color_at_Ashiana_Brahmanda%2C_East_Singbhum_India_%28Ank_Kumar%2C_Infosys_limited%29_02_%28cropped%29.jpg",
    source: "https://en.wikipedia.org/wiki/Mahindra_Thar",
  },
  {
    matches: ["alto"],
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Suzuki_Alto_800_GL_2011.jpg/960px-Suzuki_Alto_800_GL_2011.jpg",
    source: "https://en.wikipedia.org/wiki/Maruti_Suzuki_Alto",
  },
];

const genericCarImage = {
  image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
  source: "",
};

export function getCarImageAsset(name, model = "") {
  const searchText = `${name} ${model}`.toLowerCase();
  return carImageAssets.find((asset) => asset.matches.some((match) => searchText.includes(match))) || genericCarImage;
}

export const initialCars = [
  {
    name: "Maruti Suzuki Dzire",
    model: "Dzire • Sedan",
    ...getCarImageAsset("Maruti Suzuki Dzire"),
    seats: 4,
    ac: "AC",
    hourlyRate: 500,
    perKm: 14,
    minimumHours: 4,
    availability: "Available",
    type: "Sedan",
  },
  {
    name: "Maruti Suzuki Ertiga",
    model: "Ertiga • Family MPV",
    ...getCarImageAsset("Maruti Suzuki Ertiga"),
    seats: 6,
    ac: "AC",
    hourlyRate: 750,
    perKm: 17,
    minimumHours: 4,
    availability: "Available",
    type: "SUV / MPV",
  },
  {
    name: "Toyota Innova Crysta",
    model: "Innova Crysta • Premium MPV",
    ...getCarImageAsset("Toyota Innova Crysta"),
    seats: 7,
    ac: "AC",
    hourlyRate: 1_100,
    perKm: 20,
    minimumHours: 4,
    availability: "Available",
    type: "SUV / MPV",
  },
  {
    name: "Mahindra Scorpio",
    model: "Scorpio • Desert-ready SUV",
    ...getCarImageAsset("Mahindra Scorpio"),
    seats: 7,
    ac: "AC",
    hourlyRate: 1_250,
    perKm: 22,
    minimumHours: 4,
    availability: "Available",
    type: "SUV / MPV",
  },
  {
    name: "Open Jeep",
    model: "Maruti Gypsy • Open-top 4x4",
    ...getCarImageAsset("Open Jeep"),
    seats: 6,
    ac: "Open-top",
    hourlyRate: 1_000,
    perKm: 20,
    minimumHours: 4,
    availability: "Available",
    type: "Open Jeep",
  },
  {
    name: "Mahindra Bolero",
    model: "Bolero • Utility SUV",
    ...getCarImageAsset("Mahindra Bolero"),
    seats: 7,
    ac: "AC",
    hourlyRate: 900,
    perKm: 18,
    minimumHours: 4,
    availability: "Available",
    type: "SUV / MPV",
  },
  {
    name: "Old Mahindra Thar",
    model: "Thar • Classic off-road SUV",
    ...getCarImageAsset("Old Mahindra Thar"),
    seats: 4,
    ac: "AC",
    hourlyRate: 1_200,
    perKm: 22,
    minimumHours: 4,
    availability: "Available",
    type: "SUV / MPV",
  },
  {
    name: "Maruti Suzuki Alto",
    model: "Alto 800 • Hatchback",
    ...getCarImageAsset("Maruti Suzuki Alto"),
    seats: 4,
    ac: "AC",
    hourlyRate: 450,
    perKm: 12,
    minimumHours: 4,
    availability: "Available",
    type: "Hatchback",
  },
];

export const destinations = [
  {
    name: "Kuldhara Village",
    detail: "Walk among quiet sandstone lanes and centuries-old ruins in Jaisalmer’s most mysterious abandoned village.",
    image: "/images/kuldhara1.jpeg",
    tag: "Stories in stone",
  },
  {
    name: "Views Across Jaisalmer",
    detail: "Follow the golden ramparts and domes of the city for wide views over Jaisalmer’s sandstone skyline.",
    image: "/images/viewpoint.webp",
    tag: "The golden city",
  },
  {
    name: "Desert Camping",
    detail: "Unwind in a cosy desert camp as the stillness of the Thar settles over the dunes.",
    image: "/images/camp.webp",
    tag: "Under desert skies",
  },
  {
    name: "Rajasthani Food",
    detail: "Taste local favourites served with generous portions, warm spices and traditional Rajasthani hospitality.",
    image: "/images/localfood.webp",
    tag: "A local feast",
  },
  {
    name: "Jaisalmer Handicrafts",
    detail: "Discover colourful mirror work, painted keepsakes and handcrafted pieces made by local artisans.",
    image: "/images/handycraft.webp",
    tag: "Made by local hands",
  },
  {
    name: "Sunset Viewpoints",
    detail: "Pause above the desert as warm evening light turns Jaisalmer gold, amber and rose.",
    image: "/images/viewpoint2.webp",
    tag: "Golden hour",
  },
  {
    name: "Historic Old Houses",
    detail: "See the intricate facades and carved balconies of Jaisalmer’s old merchant homes.",
    image: "/images/oldhouse.webp",
    tag: "Carved sandstone",
  },
  {
    name: "A Night in the Desert",
    detail: "Stay for folk music, a warm meal and clear starlit skies far beyond the city lights.",
    image: "/images/night.webp",
    tag: "Desert evenings",
  },
];

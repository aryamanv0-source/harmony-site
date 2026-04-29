export const videoSrc =
  process.env.NEXT_PUBLIC_HARMONY_VIDEO_URL ||
  "/harmony-aac-showcase.mp4";

export const navLinks = [
  ["Home", "/"],
  ["About us", "/about"],
  ["Product", "/product"],
  ["Project", "/project"],
  ["Careers", "/careers"],
  ["Enquiry", "/enquiry"],
  ["Team", "/team"],
  ["Contact us", "/contact"],
] as const;

export const contact = {
  address: "501, Serenity, 731/A, Khare Town, Dharampeth, Nagpur 440010, India",
  email: "sales@harmonyaac.com",
  phones: ["+91 93711 03334", "+91 88066 90011"],
};

export const productFeatures = [
  {
    title: "Light Weight",
    text: "Harmony AAC blocks are around 3 times lighter than regular bricks. They reduce dead load on the structure, with studies showing steel reduction up to 15%.",
  },
  {
    title: "High Thermal Insulation",
    text: "The cellular structure makes Harmony AAC a strong thermal insulator. In air-conditioned buildings, A/C load can reduce up to approximately 40% depending on design.",
  },
  {
    title: "Low Maintenance",
    text: "Harmony AAC is inorganic and impervious to rot, insects and pests. AAC buildings across climates have proven the material's durability over decades.",
  },
  {
    title: "Environmentally Friendly",
    text: "The manufacturing process creates no by-products, uses abundant raw material, and produces recyclable, nontoxic AAC blocks.",
  },
  {
    title: "Fixing",
    text: "Door and window frames can be fixed in Harmony AAC block masonry by using screws and raw plugs easily.",
  },
  {
    title: "Energy",
    text: "Millions of tiny air cells provide excellent thermal resistance, creating a more comfortable living environment and helping save electricity.",
  },
  {
    title: "Precision",
    text: "Computer-controlled cutting keeps dimensions consistent, enabling accurate installation and economical finishing. Internal walls can be finished with direct P.O.P.",
  },
  {
    title: "Fire Resistance",
    text: "Harmony AAC provides up to 6 hours of fire rating for 200mm thick walls and is suitable for fire-related applications.",
  },
] as const;

export const benefits = [
  {
    title: "Sustainability",
    text: "AAC supports long-term ecological balance by reducing dependence on traditional fired clay bricks and improving building efficiency.",
  },
  {
    title: "Reduction in dead load",
    text: "Since AAC blocks are lightweight, they can significantly reduce building dead load and help save steel in RCC work.",
  },
  {
    title: "Speed",
    text: "AAC blocks are larger than traditional bricks, leading to faster masonry work, less wastage, and lower project cost.",
  },
  {
    title: "Maintains temperature",
    text: "AAC keeps interiors cooler in summer and warmer in winter, improving comfort across climate conditions.",
  },
  {
    title: "Retrofitting",
    text: "AAC is suitable for new construction and renovation, reducing risk compared with conventional red or fly ash bricks.",
  },
  {
    title: "Plaster saving",
    text: "Machine-cut blocks have consistent dimensions, reducing plaster requirements and enabling punning for internal walls.",
  },
] as const;

export const whyHarmony = [
  "Harmony AAC is the only company in India which makes Grade 1 AAC blocks.",
  "The company is the first in the world to make 300 x 200 x smaller-size AAC blocks.",
  "The plant can produce 500 CBM, around 23 trucks, per day for consistent supply.",
  "Harmony AAC provides masonry guidance, trains masons, and monitors site progress.",
  "The plant is highly sophisticated in automation besides some large players.",
  "Harmony AAC has supplied to government agencies directly or indirectly, including WCL, Forest Department, NMC, NIT and PWD.",
] as const;

export const strengths = [
  "New generation material planned with best automated production technology.",
  "AAC block manufacturing is an emerging sector with strong future demand as awareness spreads.",
  "First mover advantage in Central India, where demand was previously met from Hyderabad and Pune/Nashik plants with heavy transportation cost.",
  "The plant location sits between two major thermal power plants generating large quantities of fine dry fly ash.",
  "Internationally proven technology, economic viability in the Indian scenario, first mover advantage, and ideal location strengthen the project.",
  "AAC blocks are a green building material for the future because of advantages over traditional bricks.",
  "Promoters have a reputed name in construction and building material supply with strong distribution presence.",
  "Strong management bandwidth and a professional team execute the project.",
  "Value-added features increase construction speed while reducing cost.",
] as const;

export const projects = [
  "Symbiosis Nagpur",
  "Infinity Tower Nagpur",
  "Residential communities across Vidarbha",
  "Government and institutional supply",
  "Commercial buildings",
  "Renovation and retrofitting sites",
] as const;

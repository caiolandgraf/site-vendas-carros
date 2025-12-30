export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: "Gasolina" | "Etanol" | "Flex" | "Diesel" | "Elétrico" | "Híbrido";
  transmission: "Manual" | "Automático" | "CVT" | "Automatizado";
  color: string;
  doors: number;
  description: string;
  features: string[];
  images: string[];
  featured: boolean;
}

export const cars: Car[] = [
  {
    id: "1",
    name: "Honda Civic Touring",
    brand: "Honda",
    model: "Civic Touring",
    year: 2023,
    price: 189900,
    mileage: 15000,
    fuel: "Flex",
    transmission: "CVT",
    color: "Branco Perolizado",
    doors: 4,
    description:
      "Honda Civic Touring 2023 em excelente estado. Único dono, todas as revisões feitas na concessionária. Carro completo com teto solar, bancos em couro, multimídia com Apple CarPlay e Android Auto, sensores de estacionamento, câmera de ré e muito mais.",
    features: [
      "Teto Solar",
      "Bancos em Couro",
      "Multimídia",
      "Apple CarPlay",
      "Android Auto",
      "Câmera de Ré",
      "Sensores de Estacionamento",
      "Ar Condicionado Digital",
      "Piloto Automático",
      "Faróis LED",
    ],
    images: [
      "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800&q=80",
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "2",
    name: "Toyota Corolla XEi",
    brand: "Toyota",
    model: "Corolla XEi",
    year: 2024,
    price: 169900,
    mileage: 8000,
    fuel: "Flex",
    transmission: "CVT",
    color: "Prata",
    doors: 4,
    description:
      "Toyota Corolla XEi 2024 semi-novo com baixa quilometragem. Completo com todos os itens de série, incluindo sistema de segurança Toyota Safety Sense. Economia e confiabilidade Toyota.",
    features: [
      "Toyota Safety Sense",
      "Multimídia 9 polegadas",
      "Apple CarPlay",
      "Android Auto",
      "Ar Condicionado Digital",
      "Bancos em Couro Sintético",
      "Câmera de Ré",
      "Controle de Estabilidade",
    ],
    images: [
      "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800&q=80",
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "3",
    name: "Jeep Compass Limited",
    brand: "Jeep",
    model: "Compass Limited",
    year: 2023,
    price: 219900,
    mileage: 22000,
    fuel: "Diesel",
    transmission: "Automático",
    color: "Preto",
    doors: 4,
    description:
      "Jeep Compass Limited Diesel 2023 com tração 4x4. Perfeito para quem busca conforto e versatilidade. Interior premium com acabamento de alta qualidade.",
    features: [
      "Tração 4x4",
      "Teto Solar Panorâmico",
      "Bancos em Couro",
      "Multimídia 10.1 polegadas",
      "Ar Condicionado Dual Zone",
      "Keyless Entry",
      "Partida por Botão",
      "Faróis Full LED",
    ],
    images: [
      "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&q=80",
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "4",
    name: "Volkswagen T-Cross Highline",
    brand: "Volkswagen",
    model: "T-Cross Highline",
    year: 2023,
    price: 159900,
    mileage: 18000,
    fuel: "Flex",
    transmission: "Automático",
    color: "Azul",
    doors: 4,
    description:
      "Volkswagen T-Cross Highline 2023 na versão top de linha. SUV compacto com excelente espaço interno e ótimo custo-benefício. Ideal para a família.",
    features: [
      "Teto Solar",
      "Multimídia VW Play",
      "Bancos em Couro",
      "Ar Condicionado Digital",
      "Controle de Cruzeiro",
      "Sensor de Estacionamento",
      "Câmera de Ré",
    ],
    images: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80",
      "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&q=80",
    ],
    featured: false,
  },
  {
    id: "5",
    name: "Chevrolet Onix Plus Premier",
    brand: "Chevrolet",
    model: "Onix Plus Premier",
    year: 2024,
    price: 109900,
    mileage: 5000,
    fuel: "Flex",
    transmission: "Automático",
    color: "Cinza",
    doors: 4,
    description:
      "Chevrolet Onix Plus Premier 2024 quase zero km. Sedan compacto mais vendido do Brasil com motor turbo e câmbio automático. Economia e tecnologia.",
    features: [
      "Motor Turbo",
      "Wi-Fi nativo",
      "OnStar",
      "Multimídia 8 polegadas",
      "Apple CarPlay",
      "Android Auto",
      "Ar Condicionado Digital",
      "Câmera de Ré",
    ],
    images: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "6",
    name: "Hyundai HB20S Platinum",
    brand: "Hyundai",
    model: "HB20S Platinum",
    year: 2023,
    price: 99900,
    mileage: 12000,
    fuel: "Flex",
    transmission: "Automático",
    color: "Vermelho",
    doors: 4,
    description:
      "Hyundai HB20S Platinum 2023 com motor 1.0 turbo. Design moderno e interior bem acabado. Excelente opção de sedan compacto com ótimo custo-benefício.",
    features: [
      "Motor 1.0 Turbo",
      "Câmbio Automático",
      "Bluelink",
      "Carregador Wireless",
      "Multimídia 8 polegadas",
      "Ar Condicionado Digital",
      "Alerta de Ponto Cego",
    ],
    images: [
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
    ],
    featured: false,
  },
  {
    id: "7",
    name: "BMW 320i M Sport",
    brand: "BMW",
    model: "320i M Sport",
    year: 2022,
    price: 289900,
    mileage: 28000,
    fuel: "Gasolina",
    transmission: "Automático",
    color: "Branco",
    doors: 4,
    description:
      "BMW 320i M Sport 2022 com pacote esportivo completo. Motor 2.0 turbo de 184cv. Sedan premium com performance e elegância incomparáveis.",
    features: [
      "Pacote M Sport",
      "Teto Solar",
      "Bancos Esportivos em Couro",
      "BMW Live Cockpit",
      "Assistente de Estacionamento",
      "Head-up Display",
      "Harman Kardon",
    ],
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
      "https://images.unsplash.com/photo-1523983302122-0839bbaa8f33?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "8",
    name: "Mercedes-Benz C200 Avantgarde",
    brand: "Mercedes-Benz",
    model: "C200 Avantgarde",
    year: 2023,
    price: 329900,
    mileage: 15000,
    fuel: "Gasolina",
    transmission: "Automático",
    color: "Preto",
    doors: 4,
    description:
      "Mercedes-Benz C200 Avantgarde 2023 da nova geração. Sedan de luxo com tecnologia de ponta e conforto incomparável. Interior com acabamento premium.",
    features: [
      "MBUX",
      "Tela Central 11.9 polegadas",
      "Painel Digital",
      "Burmester",
      "Bancos em Couro",
      "Teto Solar Panorâmico",
      "Pacote de Assistência à Condução",
    ],
    images: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80",
    ],
    featured: false,
  },
  {
    id: "9",
    name: "Ford Ranger Limited",
    brand: "Ford",
    model: "Ranger Limited",
    year: 2024,
    price: 289900,
    mileage: 10000,
    fuel: "Diesel",
    transmission: "Automático",
    color: "Prata",
    doors: 4,
    description:
      "Ford Ranger Limited 2024 da nova geração. Picape robusta com motor 3.0 V6 diesel de 250cv. Ideal para trabalho e lazer com muito conforto.",
    features: [
      "Motor V6 Diesel",
      "Tração 4x4",
      "SYNC 4",
      "Tela 12 polegadas",
      "Bancos em Couro",
      "Câmera 360°",
      "Pro Trailer Backup Assist",
    ],
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "10",
    name: "Fiat Pulse Impetus",
    brand: "Fiat",
    model: "Pulse Impetus",
    year: 2023,
    price: 119900,
    mileage: 20000,
    fuel: "Flex",
    transmission: "CVT",
    color: "Laranja",
    doors: 4,
    description:
      "Fiat Pulse Impetus 2023 com motor turbo 200. SUV compacto com design moderno e ótimo espaço interno. Econômico e divertido de dirigir.",
    features: [
      "Motor Turbo 200",
      "Multimídia 10.1 polegadas",
      "Wireless Charger",
      "Keyless Entry",
      "Ar Condicionado Digital",
      "Controle de Tração",
      "6 Airbags",
    ],
    images: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80",
    ],
    featured: false,
  },
];

export const brands = [
  "Honda",
  "Toyota",
  "Jeep",
  "Volkswagen",
  "Chevrolet",
  "Hyundai",
  "BMW",
  "Mercedes-Benz",
  "Ford",
  "Fiat",
];

export const fuelTypes = [
  "Gasolina",
  "Etanol",
  "Flex",
  "Diesel",
  "Elétrico",
  "Híbrido",
];

export const years = [2024, 2023, 2022, 2021, 2020];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatMileage(mileage: number): string {
  return new Intl.NumberFormat("pt-BR").format(mileage) + " km";
}

export function getCarById(id: string): Car | undefined {
  return cars.find((car) => car.id === id);
}

export function getFeaturedCars(): Car[] {
  return cars.filter((car) => car.featured);
}

export function filterCars(filters: {
  brand?: string;
  year?: number;
  minPrice?: number;
  maxPrice?: number;
  fuel?: string;
}): Car[] {
  return cars.filter((car) => {
    if (filters.brand && car.brand !== filters.brand) return false;
    if (filters.year && car.year !== filters.year) return false;
    if (filters.minPrice && car.price < filters.minPrice) return false;
    if (filters.maxPrice && car.price > filters.maxPrice) return false;
    if (filters.fuel && car.fuel !== filters.fuel) return false;
    return true;
  });
}

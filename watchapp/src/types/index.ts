export interface WatchColor {
  id: string
  name: string
  hex: string
  image: string
}

export interface WatchStrap {
  id: string
  name: string
  material: string
  price: number
  image: string
}

export interface WatchSize {
  id: string
  diameter: number
  lug: number
}

export interface WatchSpecification {
  movement: string
  caliber: string
  frequency: string
  powerReserve: string
  case: string
  caseMaterial: string
  caseDiameter: string
  caseThickness: string
  lugWidth: string
  crystal: string
  dial: string
  waterResistance: string
  weight: string
  functions: string[]
}

export interface WatchProduct {
  id: string
  name: string
  collection: string
  referenceNumber: string
  basePrice: number
  rating: number
  reviewCount: number
  images: string[]
  colors: WatchColor[]
  straps: WatchStrap[]
  sizes: WatchSize[]
  description: string
  highlights: string[]
  specifications: WatchSpecification
  story: string
  inStock: boolean
  isNew: boolean
  isBestseller: boolean
}

export interface Review {
  id: string
  author: string
  rating: number
  title: string
  content: string
  verified: boolean
  date: string
  helpful: number
}

export interface TimelineEvent {
  year: string
  title: string
  description: string
  icon: string
}

export interface RelatedProduct {
  id: string
  name: string
  image: string
  price: number
  collection: string
  rating: number
}

export interface FAQ {
  id: string
  question: string
  answer: string
}

import { StaticImageData } from "next/image";

export interface Category {
    icon?: string | StaticImageData
    title?: string
    items: string[]
    styleClass?: string
}

export interface NavItem {
    id: string
    title?: string
    description?: string
    categories: Category[]
    styleClass?: string
}
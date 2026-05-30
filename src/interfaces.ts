import type { ReactNode } from "react";

export interface NavItem{
    icon ?: ReactNode;
    content : string;
    path : string;
}

export interface NavBarProps {
    logo : string;
    items : Array<NavItem>;
    btn : NavItem
}

export interface HeroProps {
    background : string;
    title : string;
    description ?: string;
    btn ?: string;
    className ?: string;
}

export interface DestinationCardProps {
    title: string;
    description: string;
    images: [string, string];
    reverse?: boolean;
}

export interface TripCardProps {
    image: string;
    title: string;
    description: string;
}

export interface FooterLink {
    label: string;
    path: string;
}

export interface FooterColumn {
    title: string;
    links: FooterLink[];
}

export interface FooterSocial {
    icon: ReactNode;
    path: string;
}

export interface FooterProps {
    logo: string;
    tagline: string;
    socials: FooterSocial[];
    columns: FooterColumn[];
}

export interface InfoItem {
    title: string;
    description: string;
}

export interface InfoSectionProps {
    items: InfoItem[];
}

export interface FormField {
    name: string;
    placeholder: string;
    type: "text" | "email" | "textarea";
}

export interface ContactFormProps {
    title: string;
    fields: FormField[];
    btnLabel: string;
}
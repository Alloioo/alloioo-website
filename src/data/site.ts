// Everything on the site that changes often is in this file.
// Photos go in public/images/, then write their path here, like "/images/team/jane.jpg".
// Anything marked "hidden: true" stays off the site. Fill it in, then delete "hidden: true" to show it.

const shown = <T extends { hidden?: boolean }>(items: T[]) => items.filter((item) => !item.hidden);

export const contact = {
  phone: "+265 993 47 01 25",
  phoneLink: "+265993470125",
  whatsapp: "265993470125",
  email: "alloiootech@gmail.com",
  location: "Malawi",
  // A picture of the map, like "/images/map.png". The map stays off the site while this is empty.
  map: "",
};

// Paste the full page addresses here. A link stays off the site while it is empty.
const facebook = "https://www.facebook.com/profile.php?id=61596347282289";
const youtube = "https://www.youtube.com/@Alloioo-p2d";

export const social = [
  { name: "Facebook", url: facebook },
  { name: "YouTube", url: youtube },
  { name: "WhatsApp", url: `https://wa.me/${contact.whatsapp}` },
].filter((s) => s.url);

// The video on the home page.
export const video = {
  title: "Meet Alloioo",
  url: "https://www.youtube.com/shorts/s9Ser_HClDY",
  channel: youtube,
};

export const pages = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/about/" },
  { name: "Services", href: "/services/" },
  { name: "Resources", href: "/resources/" },
];

export interface Person { name: string; role: string; photo?: string; hidden?: boolean }
export const team = shown<Person>([
  // TODO: real names, roles and portraits.
  { name: "Full name", role: "Role", hidden: true },
  { name: "Full name", role: "Role", hidden: true },
  { name: "Full name", role: "Role", hidden: true },
  { name: "Full name", role: "Role", hidden: true },
]);

export interface Project { name: string; summary: string; photo?: string; hidden?: boolean }
export const projects = shown<Project>([
  // TODO: real projects.
  { name: "Project name", summary: "One line on what we made and who it was for.", hidden: true },
  { name: "Project name", summary: "One line on what we made and who it was for.", hidden: true },
]);

export interface GalleryPhoto { label: string; photo?: string; alt?: string; wide?: boolean; hidden?: boolean }
export const galleryPhotos = shown<GalleryPhoto>([
  // TODO: real photos. "alt" describes the picture for people who can't see it.
  { label: "mentorship", hidden: true },
  { label: "class in session", wide: true, hidden: true },
  { label: "event", hidden: true },
]);

export interface AlloiooEvent { date: string; name: string; details: string; hidden?: boolean }
export const events = shown<AlloiooEvent>([
  // TODO: real events.
  { date: "Day and month", name: "Event name", details: "Time and place", hidden: true },
  { date: "Day and month", name: "Event name", details: "Time and place", hidden: true },
  { date: "Day and month", name: "Event name", details: "Time and place", hidden: true },
]);

export const objectives = [
  "Give people digital skills they can use at work straight away.",
  "Build reliable, affordable websites and software for local businesses.",
  "Mentor young people as they start careers in technology.",
  "Work with schools, companies and organisations to reach more people.",
];

export const buildServices = [
  { name: "Technology solutions", text: "Advice and setup for the systems your business runs on, including AI, data and cybersecurity." },
  { name: "Website development", text: "Clear, fast websites that work well on any phone." },
  { name: "Software development", text: "Web and mobile apps built around the way you work." },
];

export const learnServices = [
  { name: "Digital skills", text: "From basic computer use to design and coding." },
  { name: "Communication skills", text: "Speak, write and present with confidence." },
  { name: "Soft skills", text: "Teamwork, time management and problem solving." },
  { name: "Mentorship", text: "One-to-one guidance from people who do the work." },
  { name: "Personal development", text: "Set goals, build good habits and plan your career." },
];

// Choices in the contact form. A link like /contact/?need=training picks one in advance.
export const needs = [
  { value: "training", label: "Training" },
  { value: "website", label: "A website" },
  { value: "software", label: "Software or an app" },
  { value: "partnership", label: "A partnership" },
  { value: "other", label: "Something else" },
];

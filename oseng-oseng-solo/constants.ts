import { MenuItem, Testimonial, Article, GalleryItem } from './types';

// Images
export const HERO_IMAGE = "https://ik.imagekit.io/tk6ir0e7mng/uploads/2022/05/1652260702462.jpeg";
export const LOGO_IMAGE = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzoef25wu8r-jbSb1ffrKjWsVnQr2Q2Ga3cA&s";

// Contact Information
export const PHONE_NUMBER = "082336966666";
export const WA_LINK = "https://wa.me/6282336966666";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Oseng Mercon Daging",
    description: "Daging sapi pilihan dimasak dengan bumbu pedas khas Solo.",
    price: "Rp 25.000",
    category: "utama",
    image: "https://www.dapurkobe.co.id/wp-content/uploads/oseng-oseng-mercon.jpg",
    isPopular: true
  },
  {
    id: 2,
    name: "Ayam Bakar Madu",
    description: "Ayam kampung bakar dengan olesan madu murni dan rempah.",
    price: "Rp 22.000",
    category: "utama",
    image: "https://img-global.cpcdn.com/recipes/f408cf2e63a88055/1200x630cq80/photo.jpg",
    isPopular: true
  },
  {
    id: 3,
    name: "Nasi Pecel Solo",
    description: "Nasi dengan sayuran segar dan bumbu kacang kental.",
    price: "Rp 12.000",
    category: "vegetarian",
    image: "https://assets.unileversolutions.com/recipes-v2/258082.jpg"
  },
  {
    id: 4,
    name: "Gado-Gado Spesial",
    description: "Salad sayur Indonesia dengan saus kacang mete.",
    price: "Rp 15.000",
    category: "vegetarian",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 5,
    name: "Es Teh Solo Jumbo",
    description: "Teh asli Solo yang wangi, sepat, dan manis.",
    price: "Rp 5.000",
    category: "minuman",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 6,
    name: "Wedang Uwuh",
    description: "Minuman herbal hangat kaya rempah alami.",
    price: "Rp 8.000",
    category: "minuman",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYwon0rreugEoYn7jQewoPwhlgvuHZEZthIw&s"
  },
  {
    id: 7,
    name: "Pisang Goreng Keju",
    description: "Pisang kepok manis digoreng krispi dengan topping keju.",
    price: "Rp 10.000",
    category: "camilan",
    image: "https://media-cdn.tripadvisor.com/media/photo-s/0d/67/e5/80/pisang-goreng-keju.jpg"
  },
  {
    id: 8,
    name: "Tempe Mendoan",
    description: "Tempe goreng tepung setengah matang khas Jawa.",
    price: "Rp 8.000",
    category: "camilan",
    image: "https://assets.unileversolutions.com/recipes-v2/257292.jpg"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Budi Santoso",
    rating: 5,
    comment: "Rasa makanannya otentik banget, serasa pulang kampung. Harganya juga sangat terjangkau.",
    date: "2 Minggu lalu"
  },
  {
    id: 2,
    name: "Siti Aminah",
    rating: 4,
    comment: "Tempatnya nyaman buat makan bareng keluarga. Pelayanannya ramah.",
    date: "1 Bulan lalu"
  },
  {
    id: 3,
    name: "Joko Widodo",
    rating: 5,
    comment: "Oseng merconnya juara! Pedasnya nampol tapi bikin nagih.",
    date: "3 Hari lalu"
  }
];

export const ARTICLES: Article[] = [
  {
    id: 1,
    title: "Sejarah Kuliner Solo",
    excerpt: "Mengulik jejak sejarah cita rasa masakan Solo yang manis dan gurih...",
    date: "12 Oktober 2023",
    image: "https://picsum.photos/600/400?random=10",
    author: "Admin"
  },
  {
    id: 2,
    title: "Manfaat Rempah Indonesia",
    excerpt: "Rempah-rempah tidak hanya melezatkan masakan, tapi juga menyehatkan...",
    date: "05 November 2023",
    image: "https://picsum.photos/600/400?random=11",
    author: "Dr. Herbal"
  },
  {
    id: 3,
    title: "Tips Makan Sehat",
    excerpt: "Cara menjaga pola makan seimbang meski sering jajan di luar...",
    date: "20 Desember 2023",
    image: "https://picsum.photos/600/400?random=12",
    author: "Nutritionist"
  }
];

export const GALLERY_IMAGES: GalleryItem[] = [
  { id: 1, src: "https://picsum.photos/800/600?random=20", alt: "Suasana Restoran" },
  { id: 2, src: "https://picsum.photos/800/600?random=21", alt: "Masakan Spesial" },
  { id: 3, src: "https://picsum.photos/800/600?random=22", alt: "Area Parkir" },
  { id: 4, src: "https://picsum.photos/800/600?random=23", alt: "Penyajian Makanan" },
  { id: 5, src: "https://picsum.photos/800/600?random=24", alt: "Dapur Kami" },
  { id: 6, src: "https://picsum.photos/800/600?random=25", alt: "Acara Gathering" },
];
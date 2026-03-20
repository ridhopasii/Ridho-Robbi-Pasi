import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';

export const seedInitialData = async () => {
  try {
    // Check if data already exists
    const provincesSnap = await getDocs(collection(db, 'provinces'));
    if (!provincesSnap.empty) {
      console.log('Data already seeded');
      return;
    }

    // 1. Seed Provinces
    const provinces = [
      { name: 'Bali', description: 'Pulau Dewata', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4' },
      { name: 'Jawa Timur', description: 'Gunung Bromo & Ijen', image: 'https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6' },
      { name: 'Papua Barat', description: 'Raja Ampat', image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf' }
    ];

    const provinceRefs: any = {};
    for (const p of provinces) {
      const docRef = await addDoc(collection(db, 'provinces'), p);
      provinceRefs[p.name] = docRef.id;
    }

    // 2. Seed Cities
    const cities = [
      { provinceId: provinceRefs['Bali'], name: 'Ubud', description: 'Pusat budaya Bali' },
      { provinceId: provinceRefs['Bali'], name: 'Kuta', description: 'Pantai & Hiburan' },
      { provinceId: provinceRefs['Jawa Timur'], name: 'Malang', description: 'Kota Apel' },
      { provinceId: provinceRefs['Papua Barat'], name: 'Sorong', description: 'Gerbang Raja Ampat' }
    ];

    const cityRefs: any = {};
    for (const c of cities) {
      const docRef = await addDoc(collection(db, 'cities'), c);
      cityRefs[c.name] = docRef.id;
    }

    // 3. Seed Packages
    const packages = [
      {
        name: 'Bali Cultural Experience',
        description: 'Jelajahi keindahan Ubud dan sekitarnya.',
        price: 3500000,
        duration: '3 Hari 2 Malam',
        cityId: cityRefs['Ubud'],
        includes: ['Hotel', 'Makan', 'Transport'],
        excludes: ['Tiket Pesawat'],
        images: ['https://images.unsplash.com/photo-1537996194471-e657df975ab4'],
        status: 'active'
      },
      {
        name: 'Bromo Sunrise Adventure',
        description: 'Melihat matahari terbit di kawah Bromo.',
        price: 2500000,
        duration: '2 Hari 1 Malam',
        cityId: cityRefs['Malang'],
        includes: ['Jeep', 'Makan', 'Guide'],
        excludes: ['Pengeluaran Pribadi'],
        images: ['https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6'],
        status: 'active'
      }
    ];

    for (const pkg of packages) {
      await addDoc(collection(db, 'packages'), pkg);
    }

    // 4. Seed Cars
    const cars = [
      { name: 'Toyota Avanza', type: 'MPV', pricePerDay: 450000, status: 'available', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2' },
      { name: 'Mitsubishi Pajero', type: 'SUV', pricePerDay: 1200000, status: 'available', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf' }
    ];

    for (const car of cars) {
      await addDoc(collection(db, 'cars'), car);
    }

    console.log('Seeding complete!');
  } catch (error) {
    console.error('Seeding failed:', error);
  }
};

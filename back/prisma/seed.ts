import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Clear existing data first
  console.log('🧹 Clearing existing data...');
  await prisma.notification.deleteMany({});
  await prisma.photo.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.user.deleteMany({});

  console.log('✅ Database cleared');

  const hashedPassword = await bcrypt.hash('admin123', 12);

  // Créer un utilisateur admin
  const admin = await prisma.user.create({
    data: {
      email: 'admin@fotoljay.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'FOTOLJAY',
      role: 'ADMIN',
    },
  });

  console.log('✅ Admin user created successfully:', admin.email);

  // Créer un utilisateur modérateur
  const hashedPasswordMod = await bcrypt.hash('moderator123', 12);
  const moderator = await prisma.user.create({
    data: {
      email: 'moderator@fotoljay.com',
      password: hashedPasswordMod,
      firstName: 'Moderator',
      lastName: 'FOTOLJAY',
      role: 'MODERATOR',
    },
  });

  console.log('✅ Moderator user created successfully:', moderator.email);

  // Créer des vendeurs de test
  const seller1Password = await bcrypt.hash('seller123', 12);
  const seller1 = await prisma.user.create({
    data: {
      email: 'vendeur1@fotoljay.com',
      password: seller1Password,
      firstName: 'Jean',
      lastName: 'Dupont',
      phone: '+221771234567',
      role: 'SELLER',
    },
  });

  const seller2Password = await bcrypt.hash('seller123', 12);
  const seller2 = await prisma.user.create({
    data: {
      email: 'vendeur2@fotoljay.com',
      password: seller2Password,
      firstName: 'Marie',
      lastName: 'Martin',
      phone: '+221772345678',
      role: 'SELLER',
    },
  });

  console.log('✅ Sellers created successfully');

  // Créer des produits de test
  const products = [
    {
      title: 'iPhone 13 Pro Max - 256GB',
      description: 'Téléphone en excellent état, débloqué, avec tous les accessoires. Garantie 6 mois.',
      price: 850000,
      status: 'APPROVED' as const,
      isVip: true,
      sellerId: seller1.id,
      publishedAt: new Date(),
      photos: {
        create: [
          { url: 'https://i.ibb.co/placeholder/iphone13-1.jpg', publicId: 'placeholder-iphone13-1' },
          { url: 'https://i.ibb.co/placeholder/iphone13-2.jpg', publicId: 'placeholder-iphone13-2' },
        ],
      },
    },
    {
      title: 'MacBook Pro M1 - 16 pouces',
      description: 'Ordinateur portable professionnel, parfait pour le développement et la création de contenu.',
      price: 1200000,
      status: 'APPROVED' as const,
      isVip: false,
      sellerId: seller1.id,
      publishedAt: new Date(),
      photos: {
        create: [
          { url: 'https://i.ibb.co/placeholder/macbook-1.jpg', publicId: 'placeholder-macbook-1' },
        ],
      },
    },
    {
      title: 'Vélo électrique Trek Verve+',
      description: 'Vélo électrique en très bon état, batterie neuve, autonomie 80km.',
      price: 450000,
      status: 'PENDING' as const,
      isVip: false,
      sellerId: seller2.id,
      photos: {
        create: [
          { url: 'https://i.ibb.co/placeholder/velo-1.jpg', publicId: 'placeholder-velo-1' },
        ],
      },
    },
    {
      title: 'Canapé 3 places en cuir',
      description: 'Canapé confortable en cuir véritable, couleur noire, dimensions 220x90cm.',
      price: 350000,
      status: 'APPROVED' as const,
      isVip: false,
      sellerId: seller2.id,
      publishedAt: new Date(),
      photos: {
        create: [
          { url: 'https://i.ibb.co/placeholder/canape-1.jpg', publicId: 'placeholder-canape-1' },
        ],
      },
    },
    {
      title: 'PlayStation 5 + 2 manettes',
      description: 'Console neuve sous blister avec 2 manettes sans fil et câble HDMI.',
      price: 400000,
      status: 'APPROVED' as const,
      isVip: true,
      sellerId: seller1.id,
      publishedAt: new Date(),
      photos: {
        create: [
          { url: 'https://i.ibb.co/placeholder/ps5-1.jpg', publicId: 'placeholder-ps5-1' },
        ],
      },
    },
  ];

  for (const productData of products) {
    await prisma.product.create({
      data: productData,
    });
  }

  console.log('✅ Products created successfully');

  // Créer des notifications de test
  await prisma.notification.create({
    data: {
      type: 'PRODUCT_APPROVED',
      message: 'Votre produit "iPhone 13 Pro Max - 256GB" a été approuvé et est maintenant visible sur la plateforme.',
      recipientEmail: 'vendeur1@fotoljay.com',
      isRead: false,
    },
  });

  await prisma.notification.create({
    data: {
      type: 'PRODUCT_APPROVED',
      message: 'Votre produit "MacBook Pro M1 - 16 pouces" a été approuvé.',
      recipientEmail: 'vendeur1@fotoljay.com',
      isRead: true,
    },
  });

  await prisma.notification.create({
    data: {
      type: 'GENERAL',
      message: 'Bienvenue sur FOTOL JAY ! Découvrez nos nouvelles fonctionnalités.',
      recipientEmail: 'vendeur2@fotoljay.com',
      isRead: false,
    },
  });

  await prisma.notification.create({
    data: {
      type: 'PRODUCT_APPROVED',
      message: 'Votre produit "Canapé 3 places en cuir" a été approuvé.',
      recipientEmail: 'vendeur2@fotoljay.com',
      isRead: false,
    },
  });

  await prisma.notification.create({
    data: {
      type: 'PRODUCT_APPROVED',
      message: 'Votre produit "PlayStation 5 + 2 manettes" a été approuvé.',
      recipientEmail: 'vendeur1@fotoljay.com',
      isRead: false,
    },
  });

  console.log('✅ Notifications created successfully');

  console.log('\n📋 Résumé des données créées:');
  console.log('================================');
  console.log('Admin: admin@fotoljay.com / admin123');
  console.log('Moderator: moderator@fotoljay.com / moderator123');
  console.log('Seller 1: vendeur1@fotoljay.com / seller123');
  console.log('Seller 2: vendeur2@fotoljay.com / seller123');
  console.log('\n📦 Produits créés: 5');
  console.log('🔔 Notifications créées: 5');
  console.log('\n💡 Note: Les vendeurs publient sans compte!');
  console.log('Les acheteurs consultent sans connexion!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
import { PrismaClient } from '@prisma/client';

// Global prisma instance'ını tanımla (sadece development'ta)
let globalPrisma = null;

// Prisma Client'ı oluşturma fonksiyonu
function createPrismaClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' 
      ? ['query', 'info', 'warn', 'error']
      : ['warn', 'error'],
  });
}

// Prisma instance'ını initialize et
let prisma;

if (process.env.NODE_ENV === 'production') {
  prisma = createPrismaClient();
  
  // Production'da bağlantıyı test et
  prisma.$connect()
    .then(() => {
      console.log('✅ Production Prisma bağlantısı başarılı');
    })
    .catch((error) => {
      console.error('❌ Production Prisma bağlantı hatası:', error.message);
    });
} else {
  // Development: global instance kullan
  if (!globalPrisma) {
    globalPrisma = createPrismaClient();
    
    // Development'da bağlantıyı test et
    globalPrisma.$connect()
      .then(() => {
        console.log('✅ Development Prisma bağlantısı başarılı');
      })
      .catch((error) => {
        console.error('❌ Development Prisma bağlantı hatası:', error.message);
      });
  }
  prisma = globalPrisma;
}

// Bağlantıyı test eden yardımcı fonksiyon
export const testConnection = async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log('✅ Database bağlantısı başarılı');
    return true;
  } catch (error) {
    console.error('❌ Database bağlantı hatası:', error.message);
    
    // Daha detaylı hata analizi
    if (error.code === 'P1001') {
      console.error('❌ Database erişilemez. DATABASE_URL kontrol edin.');
    } else if (error.code === 'P1012') {
      console.error('❌ Prisma schema hatası. Schema dosyasını kontrol edin.');
    }
    
    return false;
  }
};

// Prisma'yı graceful shutdown için hazırla
if (typeof window === 'undefined') {
  // Node.js ortamı (server-side)
  process.on('beforeExit', async () => {
    await prisma.$disconnect();
  });
  
  process.on('SIGINT', async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
  
  process.on('SIGTERM', async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

export default prisma;
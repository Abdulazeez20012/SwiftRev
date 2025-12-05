import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { UsersService } from '../src/modules/users/users.service';
import * as bcrypt from 'bcrypt';
import { UserRole } from '../src/schemas/user.schema';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  try {
    console.log('🌱 Seeding database...');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = await usersService.create({
      name: 'System Admin',
      email: 'admin@healthcare.com',
      phone: '+1234567890',
      role: UserRole.ADMIN,
      password: adminPassword,
    });
    console.log('✅ Admin user created:', admin.email);

    // Create finance user
    const financePassword = await bcrypt.hash('finance123', 10);
    const finance = await usersService.create({
      name: 'Finance Manager',
      email: 'finance@healthcare.com',
      phone: '+1234567891',
      role: UserRole.FINANCE,
      password: financePassword,
    });
    console.log('✅ Finance user created:', finance.email);

    // Create agent user
    const agentPassword = await bcrypt.hash('agent123', 10);
    const agent = await usersService.create({
      name: 'Agent User',
      email: 'agent@healthcare.com',
      phone: '+1234567892',
      role: UserRole.AGENT,
      password: agentPassword,
    });
    console.log('✅ Agent user created:', agent.email);

    console.log('\n📋 Default Credentials:');
    console.log('Admin: admin@healthcare.com / admin123');
    console.log('Finance: finance@healthcare.com / finance123');
    console.log('Agent: agent@healthcare.com / agent123');
    console.log('\n✨ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
  } finally {
    await app.close();
  }
}

bootstrap();

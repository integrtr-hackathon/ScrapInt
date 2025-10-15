import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import PermissionGroup from './models/PermissionGroup.js';
import PermissionRole from './models/PermissionRole.js';

dotenv.config();

const sampleUsers = [
  {
    id: 1,
    name: 'John Smith',
    email: 'john.smith@company.com',
    department: 'Engineering',
    jobTitle: 'Senior Software Engineer',
    location: 'New York',
    country: 'USA'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    department: 'Human Resources',
    jobTitle: 'HR Manager',
    location: 'San Francisco',
    country: 'USA'
  },
  {
    id: 3,
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    department: 'Engineering',
    jobTitle: 'DevOps Engineer',
    location: 'Seattle',
    country: 'USA'
  },
  {
    id: 4,
    name: 'Emily Davis',
    email: 'emily.davis@company.com',
    department: 'Marketing',
    jobTitle: 'Marketing Director',
    location: 'Los Angeles',
    country: 'USA'
  },
  {
    id: 5,
    name: 'David Wilson',
    email: 'david.wilson@company.com',
    department: 'Finance',
    jobTitle: 'Financial Analyst',
    location: 'Chicago',
    country: 'USA'
  }
];

const sampleRoles = [
  {
    id: 1,
    roleName: 'Developer Access',
    description: 'Access to development tools and repositories'
  },
  {
    id: 2,
    roleName: 'HR Admin',
    description: 'Human resources administrative access'
  },
  {
    id: 3,
    roleName: 'Finance Viewer',
    description: 'Read-only access to financial data'
  }
];

const sampleGroups = [
  {
    id: 1,
    groupName: 'Engineering Team',
    userType: 'Employee',
    type: 'Static',
    isRbpOnly: false,
    includeCriteria: [{ category: 'department', value: 'Engineering' }],
    excludeCriteria: []
  },
  {
    id: 2,
    groupName: 'HR Department',
    userType: 'Employee',
    type: 'Dynamic',
    isRbpOnly: false,
    includeCriteria: [{ category: 'department', value: 'Human Resources' }],
    excludeCriteria: []
  },
  {
    id: 3,
    groupName: 'All Employees',
    userType: 'Employee',
    type: 'Dynamic',
    isRbpOnly: false,
    includeCriteria: [],
    excludeCriteria: []
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await PermissionGroup.deleteMany({});
    await PermissionRole.deleteMany({});
    console.log('Cleared existing data');

    // Create roles
    const roles = await PermissionRole.insertMany(sampleRoles);
    console.log(`Created ${roles.length} roles`);

    // Create users
    const users = await User.insertMany(sampleUsers);
    console.log(`Created ${users.length} users`);

    // Create groups and assign members
    for (const groupData of sampleGroups) {
      let members = [];
      
      if (groupData.groupName === 'Engineering Team') {
        members = users.filter(u => u.department === 'Engineering').map(u => u._id);
      } else if (groupData.groupName === 'HR Department') {
        members = users.filter(u => u.department === 'Human Resources').map(u => u._id);
      } else if (groupData.groupName === 'All Employees') {
        members = users.map(u => u._id);
      }

      const group = await PermissionGroup.create({
        ...groupData,
        members,
        activeMembershipCount: members.length,
        relatedPermissionRoles: groupData.groupName === 'Engineering Team' ? [roles[0]._id] : []
      });

      // Update users with group IDs
      await User.updateMany(
        { _id: { $in: members } },
        { $push: { groupIds: group._id } }
      );
    }

    console.log('Created groups and assigned members');
    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample Users:');
    sampleUsers.forEach(u => console.log(`  - ID: ${u.id}, Name: ${u.name}, Department: ${u.department}`));
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

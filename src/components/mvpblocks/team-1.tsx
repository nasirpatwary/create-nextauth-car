'use client';
// changes on line 109
import { cn } from '@/src/lib/utils';
import { GithubIcon, LinkedinIcon, TwitterIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Container from '../shared/Container';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  location?: string;
  id: number;
  socialLinks?: { platform: 'github' | 'twitter' | 'linkedin'; url: string }[];
}


// Default data
const defaultMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Alex Morgan',
    role: 'Founder & CEO',
    bio: '10+ years of experience in product development and team leadership. Passionate about building products that make a difference.',
    imageUrl:
      'https://i.pinimg.com/736x/f7/ac/ae/f7acaee1b3af09cdbdb9768abcf220f7.jpg',
    location: 'San Francisco, CA',
    socialLinks: [
      { platform: 'twitter', url: 'https://twitter.com' },
      { platform: 'github', url: 'https://github.com' },
      { platform: 'linkedin', url: 'https://linkedin.com' },
    ],
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Lead Designer',
    bio: 'Award-winning designer with a passion for creating beautiful, functional interfaces that delight users.',
    imageUrl:
      'https://i.pinimg.com/736x/dc/89/15/dc891595cd2ce0c43677c1efca76430e.jpg',
    location: 'New York, NY',
    socialLinks: [
      { platform: 'twitter', url: 'https://twitter.com' },
      { platform: 'linkedin', url: 'https://linkedin.com' },
    ],
  },
  {
    id: 3,
    name: 'Marcus Johnson',
    role: 'Senior Developer',
    bio: 'Full-stack developer with expertise in React, Node.js, and cloud architecture. Building scalable solutions for complex problems.',
    imageUrl:
      'https://i.pinimg.com/736x/f7/ac/ae/f7acaee1b3af09cdbdb9768abcf220f7.jpg',
    location: 'Berlin, Germany',
    socialLinks: [
      { platform: 'github', url: 'https://github.com' },
      { platform: 'linkedin', url: 'https://linkedin.com' },
    ],
  },
  {
    id: 4,
    name: 'Priya Patel',
    role: 'Product Manager',
    bio: 'Strategic thinker with a track record of launching successful products that users love and businesses value.',
    imageUrl:
      'https://i.pinimg.com/736x/dc/89/15/dc891595cd2ce0c43677c1efca76430e.jpg',
    location: 'London, UK',
    socialLinks: [
      { platform: 'twitter', url: 'https://twitter.com' },
      { platform: 'linkedin', url: 'https://linkedin.com' },
    ],
  },
];

export default function Team() {
  return (
    <section className={cn('py-16 md:py-24')}>
      <Container className="">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Meet Our Team
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl md:text-lg">
            We're a diverse group of passionate individuals working together to build amazing products.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {defaultMembers.map((member) => (
            <TeamMemberCard key={member.name} member={member} />
          ))}
        </div>
      </Container>
    </section>
  );
}

// Team member card component
function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <div className="group bg-card overflow-hidden rounded-xl opacity-100 shadow-sm transition-opacity hover:opacity-75">
        <div className="relative h-72 overflow-hidden">

        <Image

          width={300}
          height={100}

          src={member.imageUrl}

          alt={member.name}

          className="w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"

        />

      </div>
      <div className="flex flex-col p-5">
        {member.location && (
          <div className="text-muted-foreground mb-1 flex items-center text-xs">
            <div className="bg-primary mr-1.5 h-1.5 w-1.5 rounded-full" />
            {member.location}
          </div>
        )}

        <h3 className="mb-1 text-xl font-bold">{member.name}</h3>
        <p className="text-primary mb-2 text-sm font-medium">{member.role}</p>
        <div className="mb-4">
          <p className="text-muted-foreground text-sm">{member.bio}</p>
        </div>
        <div className="mt-auto">
          {member.socialLinks && (
            <div className="flex space-x-3">
              {member.socialLinks.map((link) => (
                <Link
                  prefetch={false}
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground flex h-8 w-8 items-center justify-center rounded-full transition-all"
                >
                  {link.platform === 'github' && (
                    <GithubIcon className="h-4 w-4" />
                  )}
                  {link.platform === 'twitter' && (
                    <TwitterIcon className="h-4 w-4" />
                  )}
                  {link.platform === 'linkedin' && (
                    <LinkedinIcon className="h-4 w-4" />
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { Suspense } from 'react';
import { BentoGrid, BentoCard } from '@/components/BentoGrid';
import HeroCard from '@/components/HeroCard';
import ProfileCard from '@/components/ProfileCard';
import ActivityCard from '@/components/ActivityCard';
import LeaderboardCard from '@/components/LeaderboardCard';
import CourseCard from '@/components/CourseCard';
import CourseSkeleton from '@/components/CourseSkeleton';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getCourses } from '@/lib/supabase';


export const revalidate = 0;

async function CourseList() {
  const courses = await getCourses();

  return (
    <>
      {courses.map((course) => (
        <BentoCard key={course.id}>
          <CourseCard course={course} />
        </BentoCard>
      ))}
    </>
  );
}

function CourseListSkeleton() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) => (
        <BentoCard key={i}>
          <CourseSkeleton />
        </BentoCard>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Header />


      <div className="flex-1 max-w-7xl w-full mx-auto">
        <BentoGrid>

          <BentoCard className="col-span-1 md:col-span-2 lg:col-span-3">
            <HeroCard />
          </BentoCard>

          <BentoCard className="col-span-1">
            <ProfileCard />
          </BentoCard>


          <Suspense fallback={<CourseListSkeleton />}>
            <CourseList />
          </Suspense>


          <BentoCard className="col-span-1 md:col-span-2 lg:col-span-2">
            <ActivityCard />
          </BentoCard>

          <BentoCard className="col-span-1 md:col-span-2 lg:col-span-2">
            <LeaderboardCard />
          </BentoCard>
        </BentoGrid>
      </div>

      <Footer />
    </div>
  );
}

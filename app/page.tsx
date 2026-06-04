import Sidebar from "@/components/Sidebar";
import HroTile from "@/components/HroTile";
import CourseCard from "@/components/CourseCard";
import ActivityTile from "@/components/ActivityTile";
import MotionWrapper from "@/components/MotionWrapper";
import MobileNav from "@/components/MobileNav";
import { supabase } from "@/lib/database";

export default async function Home() {
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center text-white">
        <div className="bg-zinc-900 border border-red-500/30 rounded-3xl p-8">
          <h2 className="text-xl text-red-400 font-semibold">
            Failed to load courses
          </h2>

          <p className="mt-2 text-zinc-400">
            Please check your Supabase connection.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white flex">
      <Sidebar />

      <section className="flex-1 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

          <div className="lg:col-span-2">
            <MotionWrapper delay={0}>
              <HroTile />
            </MotionWrapper>
          </div>

          {courses?.map((course, index) => (
            <MotionWrapper
              key={course.id}
              delay={0.2 + index * 0.15}
            >
              <CourseCard
                title={course.title}
                progress={course.progress}
                iconName={course.icon_name}
              />
            </MotionWrapper>
          ))}

          <div className="lg:col-span-2">
            <MotionWrapper delay={0.8}>
              <ActivityTile />
            </MotionWrapper>
          </div>

        </div>
      </section>

      <MobileNav />
    </main>
  );
}
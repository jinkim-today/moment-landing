"use client";

import { joinWaitlist } from "./action/waitlist";
import { useActionState } from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-[var(--background)]">
          {/* First gradient - moves one way */}
          <div className="absolute inset-0 animate-gradient-move">
            <div className="absolute w-[400px] h-[400px] md:w-[800px] md:h-[800px] rounded-full bg-[radial-gradient(circle,_#c8dad2_0%,_#d4e4dc_30%,_#e5eeea_50%,_transparent_70%)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-90" />
          </div>
          {/* Second gradient - moves independently */}
          <div className="absolute inset-0 animate-gradient-move-2">
            <div className="absolute w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full bg-[radial-gradient(circle,_#d4e8dc_0%,_#e0f0e8_40%,_transparent_70%)] top-1/3 left-2/3 -translate-x-1/5 -translate-y-1/5 opacity-90" />
          </div>
        </div>        
        
        <div className="relative z-10 flex flex-col items-center">
          {/* Circle Logo */}
          <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border-[4px] md:border-[6px] border-[var(--accent)] bg-[var(--white)] mb-6 md:mb-8 transition-transform duration-300 hover:scale-105" />
          
          <h1 className="text-3xl md:text-6xl font-semibold text-[var(--foreground)] tracking-wide">moment</h1>
          <p className="text-[var(--accent)] text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] mt-2 md:mt-4 uppercase font-medium">Be here now</p>
          <p className="text-[var(--muted)] text-sm md:text-lg mt-4 md:mt-6 px-4 text-center">A quiet way to notice where your time goes.</p>
          
          {/* Scroll down button */}
          <button 
            onClick={() => document.getElementById('time-awareness')?.scrollIntoView({ behavior: 'smooth' })}
            className="mt-12 md:mt-20 w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-gray-300 flex items-center justify-center text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors animate-bounce cursor-pointer"
          >
            <ChevronDownIcon className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Time Awareness Section */}
      <section id="time-awareness" className="px-4 md:px-6 py-12 md:py-24 bg-[var(--background)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl md:text-4xl font-semibold text-[var(--foreground)] leading-tight">
            Time awareness, without effort.
          </h2>
          <p className="mt-4 md:mt-6 text-[var(--muted)] text-sm md:text-lg leading-relaxed max-w-2xl mx-auto">
            For minds that move fast, traditional tracking feels rigid. Moment helps
            you overcome time blindness by capturing fleeting thoughts as they
            happen—rebuilding your day without breaking your flow.
          </p>
        </div>
      </section>

      {/* Phone Mockup */}
      <section className="px-4 md:px-6 pb-8 md:pb-12 bg-[var(--background)] flex flex-col items-center">
        <PhoneMockup />
        
        {/* Action text */}
        <div className="mt-6 md:mt-12 flex flex-wrap items-center justify-center gap-2 md:gap-3 text-xs md:text-sm text-[var(--muted)] px-4">
          <span>Tap once</span>
          <span className="text-[var(--accent)]">•</span>
          <span>Speak for 2 seconds</span>
          <span className="text-[var(--accent)]">•</span>
          <span>See your day as a timeline</span>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 md:px-6 py-12 md:py-24 max-w-5xl mx-auto bg-[var(--background)]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 px-4">
          <FeatureWithIcon
            icon={<PlaneIcon className="w-5 h-5 text-[var(--accent)]" />}
            title="Low Friction"
            description="No titles, no categories, no mandatory fields. Just capture and continue living. We removed the admin work so you can focus."
          />
          <FeatureWithIcon
            icon={<LockIcon className="w-5 h-5 text-[var(--accent)]" />}
            title="Privacy First"
            description="Your thoughts are personal. All data is stored locally on your device by default. Your private moments stay exactly that—private."
          />
          <FeatureWithIcon
            icon={<CupIcon className="w-5 h-5 text-[var(--accent)]" />}
            title="Calm Interface"
            description="No streaks, no badges, no red dots. The app waits for you, not the other way around. Designed to reduce anxiety, not create it."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 md:px-6 py-12 md:py-24 bg-[var(--background)]">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-xl md:text-3xl font-semibold text-[var(--foreground)] leading-tight">
            Ready for a quieter mind?
          </h3>
          <WaitlistForm />
          
          {/* Privacy note */}
          {/* <div className="mt-4 md:mt-6 flex items-center justify-center gap-2 text-xs md:text-sm text-[var(--muted)]">
            <LockIcon className="w-3 h-3 md:w-4 md:h-4" />
            <span>Private. Stored on your device.</span>
          </div> */}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 md:px-6 py-6 md:py-8 bg-[var(--background)] border-t border-gray-100">
        <div className="max-w-5xl mx-auto flex flex-row items-center justify-between gap-3 md:gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[var(--background) border-[2px] border-[var(--accent)]" />
            <span className="text-sm font-medium text-[var(--foreground)]">moment</span>
          </div>
          
          {/* Links */}
          {/* <div className="flex items-center gap-8 text-sm text-[var(--muted)]">
            <a href="#" className="hover:text-[var(--foreground)] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[var(--foreground)] transition-colors">Terms</a>
            <a href="#" className="hover:text-[var(--foreground)] transition-colors">Contact</a>
          </div> */}
          
          {/* Copyright */}
          <span className="text-sm text-[var(--muted)]">© 2025 Moment App.</span>
        </div>
      </footer>
    </div>
  );
}

function WaitlistForm() {
  const [state, formAction, isPending] = useActionState(joinWaitlist, null);

  return (
    <div className="mt-6 md:mt-8">
      {state?.success ? (
        <p className="text-[var(--accent)] text-sm md:text-base font-medium">
          {state.message}
        </p>
      ) : (
        <form action={formAction} className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center px-2">
          <input
            name="email"
            type="email"
            placeholder="Enter your email address"
            required
            className="w-full sm:w-80 px-4 md:px-6 py-3 md:py-4 bg-[var(--white)] border border-gray-200 rounded-full text-sm md:text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20 focus:border-[var(--accent)]"
          />
          <button
            type="submit"
            disabled={isPending}
            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-[var(--accent)] text-[var(--white)] text-sm md:text-base font-medium rounded-full hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isPending ? "Joining..." : "Join Waitlist"}
          </button>
        </form>
      )}
      {state?.success === false && (
        <p className="mt-2 text-red-500 text-xs md:text-sm">{state.message}</p>
      )}
    </div>
  );
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function MicIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="22" />
    </svg>
  );
}

function Feature({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h4 className="text-xl font-semibold text-[var(--foreground)] mb-3">{title}</h4>
      <p className="text-[var(--muted)] text-base leading-relaxed">{description}</p>
    </div>
  );
}

function FeatureWithIcon({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div>
      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h4 className="text-lg font-semibold text-[var(--foreground)] mb-2">{title}</h4>
      <p className="text-[var(--muted)] text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function PlaneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function CupIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      <line x1="6" x2="6" y1="2" y2="4" />
      <line x1="10" x2="10" y1="2" y2="4" />
      <line x1="14" x2="14" y1="2" y2="4" />
    </svg>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 bg-gray-50 rounded-2xl text-center">
      <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center text-[#4a7c6f]">
        {icon}
      </div>
      <h4 className="font-semibold text-gray-900 mb-2">{title}</h4>
      <p className="text-gray-500 text-xs leading-relaxed">{description}</p>
    </div>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function BoltIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

function BrainIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
      <path d="M12 18v-5" />
    </svg>
  );
}

function PhoneMockup() {
  return (
    <div className="relative w-[260px] h-[520px] md:w-[320px] md:h-[660px] bg-gray-100 rounded-[2.5rem] md:rounded-[3rem] border border-gray-200 shadow-xl p-2 md:p-3">
      {/* Phone screen */}
      <div className="w-full h-full bg-white rounded-[2rem] md:rounded-[2.5rem] overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-4 md:px-6 pt-4 md:pt-6 pb-4 md:pb-10 text-center">
          <h5 className="text-lg md:text-xl font-bold text-gray-900">Moment</h5>
          <div className="flex items-center justify-center gap-1.5 md:gap-2 mt-1 md:mt-2">
            <CalendarIcon className="w-3 h-3 md:w-4 md:h-4 text-gray-400" />
            <span className="text-[10px] md:text-xs text-gray-400 font-medium tracking-wide">TODAY, OCT 24</span>
          </div>
        </div>
        
        {/* Timeline entries */}
        <div className="flex-1 px-4 md:px-6 overflow-hidden">
          <div className="space-y-4 md:space-y-6">
            <TimelineEntry
              time="09:41 AM"
              text="Remember to call the dentist about the insurance."
            />
            <TimelineEntry
              time="10:15 AM"
              text="Idea for the blog post: blue giraffes."
            />
            <TimelineEntry
              time="01:30 PM"
              text="Pick up almond milk."
            />
            <TimelineEntry
              time="03:45 PM"
              text="Check the mail."
            />
          </div>
        </div>

        {/* Microphone button */}
        <div className="flex-shrink-0 py-3 md:py-5 flex justify-center">
          <div className="w-12 h-12 md:w-16 md:h-16 bg-[var(--accent)] rounded-full flex items-center justify-center shadow-lg">
            <MicIcon className="w-5 h-5 md:w-7 md:h-7 text-[var(--white)]" />
          </div>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 pb-4 md:pb-6 flex items-center justify-center gap-1.5 md:gap-2">
          <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-[var(--accent)] rounded-full" />
          <span className="text-[10px] md:text-xs text-gray-500">Today, 12 moments captured</span>
        </div>
      </div>
    </div>
  );
}

function TimelineEntry({ time, text }: { time: string; text: string }) {
  return (
    <div className="flex gap-2 md:gap-4">
      <div className="flex flex-col items-center">
        <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-[var(--accent)] rounded-full" />
        <div className="w-px h-full bg-gray-200 mt-1" />
      </div>
      <div className="flex-1 pb-1 md:pb-2">
        <span className="text-[10px] md:text-sm text-gray-400">{time}</span>
        <p className="text-xs md:text-sm text-gray-700 mt-0.5 md:mt-1">{text}</p>
      </div>
    </div>
  );
}

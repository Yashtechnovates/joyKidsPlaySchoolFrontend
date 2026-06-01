import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
// eslint-disable-next-line no-unused-vars
import { ArrowLeft, Calendar, Clock3, MapPin, Sparkles, Trophy, Flag, Gift, Heart } from 'lucide-react';

const eventDetails = [
  {
    slug: 'annual-day-rehearsals',
    title: 'Annual Day Rehearsals',
    date: 'June 1, 2026',
    time: '9:00 AM - 1:00 PM',
    venue: 'School Auditorium',
    tag: 'Rehearsal Event',
    subtitle: 'A full-day preparation event with stage practice, costume walkthroughs, and performance polishing.',
    description:
      'Annual Day rehearsals bring our students, teachers, and support team together for a final run-through before the grand celebration. Every child practices with confidence, choreography is refined, and all presentations are synchronized for a flawless show.',
    image: 'https://picsum.photos/id/1019/900/700',
    highlights: [
      'Stage choreography and group coordination',
      'Costume checks and prop rehearsals',
      'Lighting and sound walkthroughs',
      'Parent preview of performance segments',
    ],
    activities: [
      'Morning warm-up and voice practice',
      'Dance and drama run-throughs',
      'Narration and speech refinement',
      'Final rehearsal with costumes',
    ],
  },
  {
    slug: 'yoga-day-celebration',
    title: 'Yoga Day Celebration',
    date: 'June 15, 2026',
    time: '8:00 AM - 12:00 PM',
    venue: 'School Lawn',
    tag: 'Wellness Event',
    subtitle: 'A calming morning of mindful movement, healthy habits, and gentle group exercises.',
    description:
      'Yoga Day Celebration is designed to help children build balance, focus, and inner calm. Gentle exercises, breathing techniques, and playful partner poses make the event both engaging and relaxing.',
    image: 'https://picsum.photos/id/1025/900/700',
    highlights: [
      'Gentle yoga flows for young learners',
      'Breathing and relaxation games',
      'Healthy lifestyle discussion',
      'Group mindfulness activities',
    ],
    activities: [
      'Sun salutation routine',
      'Balance and stretching stations',
      'Mindfulness storytelling',
      'Healthy snack sharing',
    ],
  },
  {
    slug: 'storytelling-competition',
    title: 'Storytelling Competition',
    date: 'July 10, 2026',
    time: '10:00 AM - 2:00 PM',
    venue: 'Activity Hall',
    tag: 'Creative Event',
    subtitle: 'A vibrant showcase of imagination, voice, and expressive storytelling on stage.',
    description:
      'This event invites children to bring stories to life through expression, creativity, and character work. Each participant receives personalized feedback and celebrates the joy of storytelling.',
    image: 'https://picsum.photos/id/1023/900/700',
    highlights: [
      'Creative story presentations',
      'Expression and stage confidence',
      'Character voices and props',
      'Awards for creativity and emotion',
    ],
    activities: [
      'Story selection and rehearsal',
      'Character development workshop',
      'Stage practice with props',
      'Audience appreciation circle',
    ],
  },
  {
    slug: 'independence-day',
    title: 'Independence Day',
    date: 'August 15, 2026',
    time: '8:30 AM - 12:00 PM',
    venue: 'School Grounds',
    tag: 'Patriotic Event',
    subtitle: 'A proud celebration with flag hoisting, cultural performances, and patriotic spirit.',
    description:
      'Independence Day is a vibrant ceremony that celebrates national pride and unity. Students participate in flag hoisting, patriotic songs, and meaningful speeches that honor our country.',
    image: 'https://picsum.photos/id/1039/900/700',
    highlights: [
      'Flag hoisting and pledge ceremony',
      'Patriotic songs and dances',
      'Student speeches and cultural acts',
      'Special guest message and community spirit',
    ],
    activities: [
      'Flag march and salute',
      'Group singing performance',
      'Patriotic artwork display',
      'Community appreciation moment',
    ],
  },
  {
    slug: 'teachers-day-celebration',
    title: 'Teachers Day Celebration',
    date: 'September 5, 2026',
    time: '9:30 AM - 1:00 PM',
    venue: 'School Assembly',
    tag: 'Tribute Event',
    subtitle: 'A heartfelt tribute to teachers with performances, thank-you messages, and joyful recognition.',
    description:
      'Teachers Day Celebration honors the love and guidance of educators. Students present performances, share gratitude messages, and celebrate the caring support teachers provide every day.',
    image: 'https://picsum.photos/id/1043/900/700',
    highlights: [
      'Student performances for teachers',
      'Thank-you messages and cards',
      'Teacher recognition and awards',
      'Joyful celebration of learning',
    ],
    activities: [
      'Musical tribute performance',
      'Poetry and speech sharing',
      'Classroom appreciation ceremony',
      'Group thank-you card activity',
    ],
  },
];

const EventDetail = () => {
  const navigate = useNavigate();
  const { slug } = useParams();
  const event = eventDetails.find((item) => item.slug === slug);

  if (!event) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-20">
        <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Event Not Found</h1>
          <p className="text-gray-600 mb-6">The event you selected is not available right now. Please go back to the cultural events page and choose another celebration.</p>
          <button
            onClick={() => navigate('/cultural-event')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition"
          >
            <ArrowLeft size={18} /> Back to Cultural Events
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <button
            onClick={() => navigate('/cultural-event')}
            className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800"
          >
            <ArrowLeft size={18} /> Back to Cultural Events
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
              <Sparkles size={16} /> {event.tag}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight mb-6 font-serif">
              {event.title}
            </h1>
            <p className="text-lg leading-relaxed text-gray-700 max-w-2xl">
              {event.subtitle}
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
                <div className="flex items-center gap-2 text-slate-500 mb-2">
                  <Calendar size={18} />
                  <span className="text-sm uppercase tracking-wide">Date</span>
                </div>
                <p className="text-lg font-semibold text-slate-800">{event.date}</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
                <div className="flex items-center gap-2 text-slate-500 mb-2">
                  <Clock3 size={18} />
                  <span className="text-sm uppercase tracking-wide">Time</span>
                </div>
                <p className="text-lg font-semibold text-slate-800">{event.time}</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
                <div className="flex items-center gap-2 text-slate-500 mb-2">
                  <MapPin size={18} />
                  <span className="text-sm uppercase tracking-wide">Venue</span>
                </div>
                <p className="text-lg font-semibold text-slate-800">{event.venue}</p>
              </div>
            </div>

            <div className="mt-10 rounded-[2rem] bg-white p-8 shadow-2xl border border-slate-200">
              <div className="flex items-center gap-3 text-slate-600 mb-5">
                <Trophy size={20} className="text-blue-500" />
                <h2 className="text-2xl font-semibold text-slate-900">What Will Happen</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">{event.description}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Activities</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {event.activities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Highlights</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {event.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] h-96 lg:h-[620px] shadow-2xl">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = `https://placehold.co/900x700/94a3b8/ffffff?text=${event.title.replace(/ /g, '+')}`;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm">
              <span className="inline-flex items-center gap-2">
                <Flag size={16} className="text-slate-700" />
                {event.date}
              </span>
            </div>
            <div className="absolute top-8 right-8 rounded-full bg-blue-600/90 px-4 py-2 text-sm font-semibold text-white shadow-lg">
              {event.tag}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EventDetail;

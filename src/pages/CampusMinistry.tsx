import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Heart, Users, Sparkles, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CAMPUS_MINISTRY_DATA } from '../data/universityExtensionsData';

export function CampusMinistry() {
  return (
    <main className="bg-white">
      <PageHero
        label="Spiritual Formation"
        title="Campus Ministry & Chapel of Power"
        subtitle="Nurturing spirit, soul, and body through biblical teaching, vibrant worship, compassionate counselling, and authentic Christian fellowship."
        image="/images/SIDE-VIEW-OF-SAPETRO-LECTURE-THEATRE-1.jpg"
      />

      {/* Philosophy of Holistic Development */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              className="lg:col-span-6"
            >
              <span className="section-label">Our Spiritual Foundation</span>
              <h2 className="text-section font-serif mt-3 mb-5">
                Developing the Whole Person: Spirit, Soul & Body
              </h2>
              <div className="decorative-line-left mb-6" />
              <p className="text-gray-600 leading-relaxed mb-5">{CAMPUS_MINISTRY_DATA.overview}</p>
              <p className="text-gray-600 leading-relaxed mb-5">
                At the Redeemer&apos;s University {CAMPUS_MINISTRY_DATA.chapelName}, we unite staff,
                students, and the campus community to worship God in spirit and in truth, encouraging
                an intimate relationship with Christ (Luke 10:27; John 1:12) and sound biblical
                instruction (2 Timothy 3:16-17).
              </p>
              <p className="text-gray-600 leading-relaxed">
                Alongside corporate worship, the Chaplaincy and Counselling Division offers structured
                group guidance and confidential one-on-one pastoral counselling whenever students need
                personal support, prayer, or mentorship.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-6 grid sm:grid-cols-2 gap-5"
            >
              {[
                {
                  icon: BookOpen,
                  title: 'Scripture-Centered Teaching',
                  desc: 'The Holy Bible serves as our foundation for moral clarity, leadership ethics, and personal purpose.',
                },
                {
                  icon: Heart,
                  title: 'Pastoral & Personal Counselling',
                  desc: 'Dedicated chaplains and trained counsellors walk alongside students through academic and life seasons.',
                },
                {
                  icon: Users,
                  title: 'Vibrant Student Fellowship',
                  desc: 'Choir, drama, prayer units, and campus fellowships build lifelong Christ-centered friendships.',
                },
                {
                  icon: Sparkles,
                  title: 'End-Time Leaders',
                  desc: 'Equipping graduates to carry integrity, compassion, and godly influence into every profession.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#1a365d] text-[#c9a227] flex items-center justify-center mb-4">
                    <card.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-serif font-bold text-[#1a365d] mb-2">{card.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chapel of Power Weekly Worship Schedule */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">Chapel of Power</span>
            <h2 className="text-section font-serif mt-3 mb-4">Weekly Services & Devotions</h2>
            <div className="decorative-line" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAMPUS_MINISTRY_DATA.schedule.map((slot, idx) => (
              <motion.div
                key={slot.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-3xl bg-[#f8fafc] border border-gray-100 p-7 flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9a227] mb-3">
                    <Clock className="w-4 h-4" />
                    {slot.time}
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#1a365d] mb-2">
                    {slot.title}
                  </h3>
                  <p className="text-xs font-semibold text-gray-500 mb-3">{slot.audience}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{slot.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chaplaincy Leadership */}
      <section className="section-padding bg-[#1a365d] text-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label text-[#c9a227]">Chaplaincy & Counselling Division</span>
            <h2 className="text-section font-serif text-white mt-3 mb-4">Ministry Leadership</h2>
            <div className="w-16 h-1 bg-[#c9a227] mx-auto" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAMPUS_MINISTRY_DATA.chaplaincyTeam.map((member) => (
              <div
                key={member.name}
                className="glass-dark rounded-2xl p-6 border border-white/10"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-[#c9a227] mb-1">
                  {member.role}
                </div>
                <h3 className="text-lg font-serif font-bold text-white">{member.name}</h3>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/campus-life" className="btn-secondary">
              Explore Campus Life
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

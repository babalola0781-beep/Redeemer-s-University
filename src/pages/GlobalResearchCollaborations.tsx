import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, Search, Handshake, Landmark, ArrowRight, FlaskConical, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  GLOBAL_RESEARCH_ORGANISATIONS,
  filterResearchOrganisations,
  type ResearchOrgRole,
} from '../data/universityExtensionsData';

export function GlobalResearchCollaborations() {
  const [roleFilter, setRoleFilter] = useState<'All' | ResearchOrgRole>('All');
  const [query, setQuery] = useState('');

  const filteredOrgs = useMemo(
    () => filterResearchOrganisations(GLOBAL_RESEARCH_ORGANISATIONS, roleFilter, query),
    [roleFilter, query]
  );

  const stats = [
    { value: '86', label: 'Unique Global Organisations', icon: Globe },
    { value: '64', label: 'Research Collaborators', icon: Handshake },
    { value: '30', label: 'International Funding Partners', icon: Landmark },
  ];

  return (
    <main className="bg-white">
      <PageHero
        label="Research Without Borders"
        title="Global Research Collaborations"
        subtitle="Building high-impact scientific alliances across Africa, Europe, North America, and Asia to solve pressing global health, environmental, and developmental challenges."
        image="/images/research-lab.jpg"
      />

      {/* Metrics Strip */}
      <section className="py-12 bg-[#f8fafc] border-b border-gray-100">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center gap-5"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#1a365d] text-[#c9a227] flex items-center justify-center shrink-0">
                  <stat.icon className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-3xl font-serif font-bold text-[#1a365d] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Searchable Partner Directory */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="section-label">Partner Directory</span>
              <h2 className="text-section font-serif mt-2">
                Collaborators & Funding Partners
              </h2>
              <p className="text-gray-600 mt-2 max-w-2xl">
                Explore the universities, biomedical institutes, multilateral agencies, and foundations
                advancing genomics, infectious disease surveillance, water security, and translational research with RUN.
              </p>
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search organisation, project, or lead..."
                aria-label="Search research organisations"
                className="w-full pl-11 pr-10 py-3 rounded-xl border border-gray-200 bg-[#f8fafc] text-sm text-gray-800 focus:outline-none focus:border-[#1a365d] focus:bg-white transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Role Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-gray-100">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'All', label: 'All Organisations (86)' },
                  { id: 'Collaborator', label: 'Research Collaborators (64)' },
                  { id: 'Funder', label: 'Funding Partners (30)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRoleFilter(tab.id)}
                  className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    roleFilter === tab.id
                      ? 'bg-[#1a365d] text-white shadow-md'
                      : 'bg-[#f8fafc] text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-500 tabular-nums">
              Showing <span className="font-semibold text-[#1a365d]">{filteredOrgs.length}</span> of{' '}
              {GLOBAL_RESEARCH_ORGANISATIONS.length} partners
            </p>
          </div>

          {/* Grid */}
          {filteredOrgs.length === 0 ? (
            <div className="text-center py-16 bg-[#f8fafc] rounded-2xl border border-gray-100">
              <FlaskConical className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-serif font-semibold text-[#1a365d] mb-2">
                No matching partner found
              </h3>
              <p className="text-sm text-gray-600 mb-5">
                Try another university name, country, or research focus keyword.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setRoleFilter('All');
                }}
                className="btn-outline py-2 px-5 text-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredOrgs.map((org) => (
                <motion.article
                  key={org.index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border border-gray-100 bg-[#f8fafc] hover:bg-white hover:shadow-lg transition-all duration-300 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#c9a227]">
                        {org.types.join(' / ')}
                      </span>
                      <span className="text-xs font-mono text-gray-400 tabular-nums">
                        #{String(org.index).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="text-lg font-serif font-bold text-[#1a365d] leading-snug mb-2">
                      {org.name}
                    </h3>
                    {org.project && (
                      <p className="text-xs font-semibold text-gray-700 mb-2">
                        {org.project}
                      </p>
                    )}
                    {org.scope && (
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {org.scope}
                      </p>
                    )}
                  </div>
                  {org.contacts.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-gray-200/70 text-xs text-gray-500">
                      Key Lead: <span className="text-gray-700 font-medium">{org.contacts.join(', ')}</span>
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 cta-gradient text-white">
        <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="section-label text-[#c9a227]">Institutional Partnerships</span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mt-2">
              Partner with Redeemer&apos;s University Research Centres
            </h2>
            <p className="text-white/80 text-sm mt-2 max-w-xl">
              Connect with our Directorate of International Relations & Protocol or explore our peer-reviewed research publications.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/dirp" className="btn-secondary">
              Contact DIRP
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/research" className="btn-outline border-white text-white hover:bg-white hover:text-[#1a365d]">
              Research & Journals
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

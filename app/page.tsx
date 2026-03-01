import Hero from '@/components/Hero';
import DialogueBlock from '@/components/DialogueBlock';
import StatCallout from '@/components/StatCallout';
import Timeline from '@/components/Timeline';
import SectionDivider from '@/components/SectionDivider';
import FurtherReading from '@/components/FurtherReading';
import ProgressBar from '@/components/ProgressBar';
import ScrollFadeIn from '@/components/ScrollFadeIn';
import Accordion from '@/components/Accordion';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-bg text-cream">
      <ProgressBar />
      <Hero />

      {/* ── ESSAY ─────────────────────────────────────────────── */}
      <article id="essay-start" className="max-w-3xl mx-auto px-6 py-24">

        {/* ── META ACCORDIONS ────────────────────────────────── */}
        <ScrollFadeIn className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-8 bg-gold/40" />
            <span className="font-inter text-[10px] tracking-[0.35em] uppercase text-gold/50">
              Before You Begin
            </span>
          </div>

          <Accordion title="Preface — The Reason We Wrote This">
            <p className="mb-4">
              People like to say crazy shit on the Internet. This isn&apos;t that.
            </p>
            <p className="mb-4">
              Over the past several weeks, our collective discourse on the possibilities of an
              AI-shaped future has been shaken by speculative fiction in several forms.
            </p>
            <p className="mb-4">
              The recent piece from Citrini Research imagining a &ldquo;2028 Global Intelligence
              Crisis&rdquo; rocked financial markets, wiped hundreds of billions in market
              capitalization from software and payments stocks, and was signal-boosted by everyone
              from Michael Burry to TechCrunch. Before that, Matt Shumer&apos;s viral essay
              &ldquo;Something Big Is Happening&rdquo;&mdash;now likely north of 100 million
              views&mdash;compared the AI moment to the weeks before COVID lockdowns and warned that
              virtually all knowledge work could be automated within one to five years. And before
              that, we had &ldquo;AI 2027,&rdquo; a doomer take so bleak it likely inspired a surge
              in orders for end-of-the-world bunkers.
            </p>
            <p className="mb-4">
              The discourse has been wild and, frankly, ungrounded. These essays and the &ldquo;AI
              is all hype&rdquo; response from others offer a false binary in which either AI is
              about to annihilate the economy, or it&apos;s all a bubble and nothing will change.
            </p>
            <p className="mb-4">
              We believe both framings are dangerously wrong, and the discussion leaves too many of
              us ill-prepared for what is actually happening.
            </p>
            <p className="font-semibold">
              We are, in our view from the frontlines, entering a profound paradigm shift that will
              touch every aspect of how we structure ourselves as a species. But the outcome
              doesn&apos;t need to be doom. There are real signs that a lot of it&mdash;not all of
              it, but a lot of it&mdash;might go very, very right.
            </p>
          </Accordion>

          <Accordion title="Why We Are Releasing This Anonymously (For Now)">
            <p className="mb-4">
              This document is signed by &ldquo;William &amp; Mary,&rdquo; which conveniently are
              the two authors&apos; real first names. Our signature is also a nod to the Glorious
              Revolution of 1688, when authoritarian power gave way to a more balanced constitution.
              A permanent reframing of power without the blood of a civil war.
            </p>
            <p>
              This article is presented as a dialogue between the two of us, with the hope of
              inspiring more discussion, debate, and action from the artists, musicians, and culture
              creators we serve&mdash;as well as the AI industry and the policymakers we are calling
              on to work together to drive better policy.
            </p>
          </Accordion>

          <Accordion title="Who We Are">
            <p className="mb-4">
              We are the cofounders of a cultural technology company operating across multiple U.S.
              cities. For the past two years, in stealth, we have been building a
              technology-enabled, culture-first company with the simple mission to &ldquo;connect
              people meaningfully.&rdquo;
            </p>
            <p>
              We work with local restaurants, nightclubs, galleries, and bars to bring more people
              and energy into their establishments&mdash;enlivening their spaces with artists and
              performers from our network while simultaneously bringing the audience. We specialize
              in reawakening distressed spaces and forgotten locations that just need some love.
            </p>
          </Accordion>

          <Accordion title="Who Is This For?">
            <p className="mb-4">
              This essay is for artists, musicians, creators, and culture workers who are watching
              the AI transition with fear or confusion and want a grounded perspective from people
              operating inside it right now.
            </p>
            <p className="mb-4">
              It&apos;s also for founders, operators, and investors who want to understand what it
              actually looks like to build a company in this new era&mdash;not the speculative
              future, but the operational present.
            </p>
            <p>
              And it&apos;s for policymakers and thinkers who recognize that the transition ahead
              will be rough, and want a framework for making it less so.
            </p>
          </Accordion>
        </ScrollFadeIn>

        <StatCallout
          number="78%"
          label="of organizations used AI in 2024, up from 55% in 2023"
        />

        <ScrollFadeIn>
          <p className="mb-6">
            And with a little forethought, and a lot of action, the biggest beneficiaries of this
            shift might just be arts and culture. That&apos;s our hot take. While many creators are
            bemoaning or even protesting the transition, we want to invite you to consider the
            opposite view.
          </p>
        </ScrollFadeIn>

        <SectionDivider />

        {/* ── PART ONE ─────────────────────────────────────────── */}
        <ScrollFadeIn className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-gold/40" />
            <span className="font-inter text-[10px] tracking-[0.35em] uppercase text-gold/50">
              Part One
            </span>
          </div>
          <h2 className="font-cormorant text-4xl md:text-5xl text-cream font-light">
            The World Has Changed
          </h2>
        </ScrollFadeIn>

        <DialogueBlock speaker="william">
          <p className="mb-4">
            For the past two years, in stealth, our team has been building a technology-enabled,
            culture-first company with the simple mission to &ldquo;connect people
            meaningfully.&rdquo;
          </p>
          <p className="mb-4">
            We work with local restaurants, nightclubs, galleries, and bars to bring more people
            and energy into their establishments&mdash;enlivening their spaces with artists and
            performers from our network while simultaneously bringing the audience. We specialize in
            reawakening distressed spaces and forgotten locations that just need some love.
          </p>
        </DialogueBlock>

        <DialogueBlock speaker="mary">
          <p className="mb-4">
            In the previous era, we&apos;d be a classic seed-stage startup. We have real revenue,
            real customers, and an early product. This is the stage when small companies like ours
            typically go on the VC tour, looking to raise a few million dollars.
          </p>
          <p>
            We aren&apos;t doing that. The tools available to us have made the company so much more
            efficient, and the venture capital model is so far out of sync with our goals and the
            culture of the communities we serve, that we feel confident we can scale the business to
            profitability without ever jumping on the venture hamster wheel.
          </p>
        </DialogueBlock>

        <StatCallout
          number="100M"
          label="tokens per day — our current AI usage, up from hundreds of thousands per week six months ago"
          suffix=" tokens/day"
        />

        <ScrollFadeIn className="mb-8 mt-16">
          <h3 className="font-cormorant text-2xl md:text-3xl text-cream font-light">
            How We Built Our Company from the Ground Up with AI
          </h3>
        </ScrollFadeIn>

        <DialogueBlock speaker="mary">
          <p className="mb-4">
            As of now, all of our low-level knowledge work is handled by agents: answering member
            emails, designing decks, managing ticketing, handling bookkeeping, the first tier of
            legal, sales, and publicity, and&mdash;most significantly&mdash;developing and
            connecting various technology tools to our custom platform.
          </p>
          <p>
            The jump in capability over the past four months has enabled us to cover the full span
            of this work with roughly 80% fewer knowledge workers than we would have needed even
            twelve months ago.
          </p>
        </DialogueBlock>

        <StatCallout
          number="80-95%"
          label="of our back-office and knowledge work operations are now handled by agents"
        />

        <DialogueBlock speaker="william">
          <p className="mb-4">
            This year, we will save hundreds of thousands of dollars on developers, low-level
            writers, designers, back-office workers, and customer service representatives. In the
            years to come, we expect those savings to increase to millions and, eventually, we hope,
            tens of millions.
          </p>
          <p>
            I&apos;m certain that we aren&apos;t an outlier&mdash;we are an early indicator of the
            massive shift that is coming.
          </p>
        </DialogueBlock>

        <DialogueBlock speaker="mary">
          <p>
            But contrary to the assumptions of many concerned commentators, we aren&apos;t putting
            that money into a vault. We&apos;re putting it directly into the communities we
            activate&mdash;in a way that we believe will be more economically, culturally, and
            locally productive than the centralized, salaried knowledge work of the past era.
          </p>
        </DialogueBlock>

        <StatCallout
          number="$1.17T"
          label="arts and cultural economic activity in 2023 — roughly 4.2% of GDP"
        />

        <ScrollFadeIn className="mt-8 mb-4">
          <p>
            The demand for culture, experience, and human presence isn&apos;t shrinking.
            It&apos;s growing, with the potential of explosive growth in the years to come. And the
            savings from AI are letting us feed that demand directly.
          </p>
        </ScrollFadeIn>

        <SectionDivider />

        {/* ── PART TWO ─────────────────────────────────────────── */}
        <ScrollFadeIn className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-gold/40" />
            <span className="font-inter text-[10px] tracking-[0.35em] uppercase text-gold/50">
              Part Two
            </span>
          </div>
          <h2 className="font-cormorant text-4xl md:text-5xl text-cream font-light">
            The End of Bullshit Jobs
          </h2>
        </ScrollFadeIn>

        <DialogueBlock speaker="william">
          <p className="mb-4">
            Early in my time on the East Coast, I got to meet and become friends with the late,
            great David Graeber. His writings on Bullshit Jobs constitute one of the more important
            takes on work, employment, economics, and sociology of our time.
          </p>
          <p>
            Graeber&apos;s core argument was simple and devastating: a huge proportion of the
            modern workforce is employed in jobs that even the workers themselves secretly believe
            are pointless.
          </p>
        </DialogueBlock>

        <StatCallout
          number="37%"
          label="of British workers felt their jobs didn't contribute meaningfully to the world"
        />

        <DialogueBlock speaker="mary">
          <p className="mb-4">
            The thing is, it&apos;s not like these bullshit jobs&mdash;the email forwarding, the
            meeting scheduling for meetings that should have been emails&mdash;are what we&apos;re
            supposed to be doing. They are not our natural state.
          </p>
          <p>
            What AI is doing&mdash;right now, in our company, and in thousands of
            others&mdash;is not eliminating meaningful work. It&apos;s eliminating the busywork
            that accreted around meaningful work like barnacles on a hull.
          </p>
        </DialogueBlock>

        <StatCallout
          number="57%"
          label="of time spent communicating (meetings, email, chat) vs. 43% actually creating"
        />

        <SectionDivider />

        {/* ── PART THREE — TIMELINE ────────────────────────────── */}
        <Timeline />

        <SectionDivider />

        {/* ── PART FOUR ────────────────────────────────────────── */}
        <ScrollFadeIn className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-gold/40" />
            <span className="font-inter text-[10px] tracking-[0.35em] uppercase text-gold/50">
              Part Four
            </span>
          </div>
          <h2 className="font-cormorant text-4xl md:text-5xl text-cream font-light">
            What Culture Gets Back
          </h2>
        </ScrollFadeIn>

        <DialogueBlock speaker="william">
          <p className="mb-4">
            Think about what happens when the barnacles are scraped away. When the bullshit jobs
            evaporate, something else rushes in to fill the time. Not necessarily
            leisure&mdash;though that too&mdash;but creation. Making things. Playing music.
            Starting a restaurant. Running a gallery.
          </p>
          <p>
            The arts have always been economically precarious in an era of expensive, centralized
            infrastructure. What changes when that infrastructure becomes cheap?
          </p>
        </DialogueBlock>

        <DialogueBlock speaker="mary">
          <p className="mb-4">
            Everything. A musician who once needed a label, a distributor, a publicist, and a
            booking agent can now handle all of those functions with a small team and a set of
            agents.
          </p>
          <p>
            The deflationary effect of AI on knowledge work is real. What doesn&apos;t deflate is
            presence. The irreplaceable warmth of a room with live music, shared food, and real
            people&mdash;that becomes more valuable, not less.
          </p>
        </DialogueBlock>

        <SectionDivider />

        {/* ── PART FIVE ────────────────────────────────────────── */}
        <ScrollFadeIn className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-gold/40" />
            <span className="font-inter text-[10px] tracking-[0.35em] uppercase text-gold/50">
              Part Five
            </span>
          </div>
          <h2 className="font-cormorant text-4xl md:text-5xl text-cream font-light">
            What Might Come Next
          </h2>
          <p className="mt-4 text-cream/50 italic font-cormorant text-xl">
            Since everyone is making predictions, we&apos;ll add our fuel to the fire.
          </p>
        </ScrollFadeIn>

        <div className="space-y-5 mb-12">
          {[
            {
              n: '01',
              title: 'Venture Capital Disrupts Itself',
              body: 'Deep tech will always need capital, but the rest of us? Maybe not. Consumer-facing companies can leave that hamster wheel behind.',
            },
            {
              n: '02',
              title: 'A Million Start-ups Bloom',
              body: "The next decade might be a fertile garden of people starting companies to solve problems big and small, with small teams empowered by agents.",
            },
            {
              n: '03',
              title: 'People Pursue Passions Again',
              body: 'If deflationary effects take hold, a huge amount of previously "uneconomic work" might become viable—music, arts, local businesses, even parenthood.',
            },
            {
              n: '04',
              title: 'Deep Research Becomes a Core Pillar',
              body: 'If ad-targeting work can be turned over to AI, deep research can attract hearts, minds, and financing, supported by frontier tools.',
            },
          ].map((pred, i) => (
            <ScrollFadeIn key={pred.n} delay={i * 0.08}>
              <div
                className="p-6 md:p-8 rounded-lg"
                style={{
                  background: 'rgba(13,11,8,0.6)',
                  border: '1px solid rgba(201,165,92,0.10)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                }}
              >
                <div className="flex gap-5 items-start">
                  <span className="font-cormorant text-3xl text-gold/20 font-light leading-none flex-shrink-0 select-none">
                    {pred.n}
                  </span>
                  <div>
                    <h3 className="font-cormorant text-xl md:text-2xl text-gold font-light mb-2">
                      {pred.title}
                    </h3>
                    <p className="font-inter text-sm text-cream/60 leading-relaxed">{pred.body}</p>
                  </div>
                </div>
              </div>
            </ScrollFadeIn>
          ))}
        </div>

        <ScrollFadeIn>
          <p className="text-center text-cream/60 italic font-cormorant text-xl mb-8">
            We believe there is a greater chance of this positive cycle outcome than a negative one.
          </p>
        </ScrollFadeIn>

        <SectionDivider />

        {/* ── PART SIX ─────────────────────────────────────────── */}
        <ScrollFadeIn className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-gold/40" />
            <span className="font-inter text-[10px] tracking-[0.35em] uppercase text-gold/50">
              Part Six
            </span>
          </div>
          <h2 className="font-cormorant text-4xl md:text-5xl text-cream font-light leading-tight">
            A Better World Is Possible
            <br />
            <span className="text-cream/45 text-3xl">but Transition Will Be Rough</span>
          </h2>
        </ScrollFadeIn>

        <ScrollFadeIn className="mb-10">
          <h3 className="font-cormorant text-2xl text-cream font-light mb-5">
            What Government Needs to Do
          </h3>
          <div className="space-y-4">
            {[
              {
                label: 'Extend and strengthen unemployment insurance',
                detail: 'Maximum eligibility to 12 months with significantly increased payouts.',
              },
              {
                label: 'Consider wage insurance',
                detail: 'Pays workers a supplement if they take a new job at lower pay.',
              },
              {
                label: 'Invest in education and retraining',
                detail: 'Continue to provide and decrease the cost of education.',
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start py-4 border-b border-gold/[0.07]">
                <div className="w-1.5 h-1.5 rounded-full bg-gold/50 mt-[0.45rem] flex-shrink-0" />
                <div>
                  <p className="font-cormorant text-lg text-gold font-light">{item.label}</p>
                  <p className="font-inter text-sm text-cream/45 mt-1">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollFadeIn>

        <ScrollFadeIn className="mb-10">
          <h3 className="font-cormorant text-2xl text-cream font-light mb-4 mt-10">
            What Private Enterprise Needs to Do
          </h3>
          <p className="mb-4 essay-body">
            As AI saturates our working systems, productivity will rise and profits will follow.
            But we need to find a way for those gains to translate into deflation in consumer
            prices, not just margin expansion for shareholders.
          </p>
          <p className="essay-body">
            The best thing large companies can do is not lobby for regulatory moats that protect
            them from the very disruption that would benefit consumers.
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn className="mb-12">
          <h3 className="font-cormorant text-2xl text-cream font-light mb-5 mt-10">
            What Individuals Can Do
          </h3>
          <div className="space-y-6">
            {[
              {
                n: 'First',
                title: 'Learn these tools',
                body: "No matter what, fluency with AI is going to be essential. Don't just use it as a search engine. Push it into your actual work.",
              },
              {
                n: 'Second',
                title: 'Meet your neighbors',
                body: "This is a time to build community. If AI is going to make more things efficient, the inefficient, irreplaceable warmth of human connection becomes more valuable, not less.",
              },
              {
                n: 'Third',
                title: 'Follow your passions',
                body: 'This is a time when you can create things at a level and at a scale that was never before possible in human history. Take advantage of it early and often.',
              },
            ].map((item) => (
              <div key={item.n} className="flex gap-5 items-start">
                <span className="font-cormorant text-sm tracking-[0.2em] uppercase text-gold/40 flex-shrink-0 mt-0.5">
                  {item.n}
                </span>
                <div>
                  <p className="font-cormorant text-xl text-cream font-light mb-1">{item.title}</p>
                  <p className="font-inter text-sm text-cream/50 leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollFadeIn>

        <SectionDivider />

        {/* ── CONCLUSION ───────────────────────────────────────── */}
        <ScrollFadeIn className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-gold/40" />
            <span className="font-inter text-[10px] tracking-[0.35em] uppercase text-gold/50">
              Conclusion
            </span>
          </div>
          <h2 className="font-cormorant text-4xl md:text-5xl text-cream font-light">
            What If It All Goes Right?
          </h2>
        </ScrollFadeIn>

        <ScrollFadeIn>
          <div className="space-y-5 mb-8 essay-body">
            <p>
              We are not techno-evangelists, nor are we doomers. We are just relating what we are
              seeing in real life, right in front of us.
            </p>
            <p>
              What we see is, without question, one of the greatest shifts humanity is going to
              experience. Life on the other side of this will be profoundly different from life
              before&mdash;whether that&apos;s a 5-, 10-, or 50-year transition, we&apos;re not
              sure. But it&apos;s happening now, and it&apos;s accelerating.
            </p>
            <p className="font-semibold" style={{ color: 'rgba(245,240,232,0.95)' }}>
              We firmly believe this transition can be a net positive.
            </p>
            <p>
              And this is most true for artists and creators who embrace the shift instead of
              fearing it. We believe we&apos;re going to see an era of opportunity unlike anything
              in human history.
            </p>
            <p>
              But the structural transitional challenges are real too, and there&apos;s a good
              chance they&apos;re going to be dramatic. Let&apos;s dial back the hyperventilation.
              Let&apos;s resist the urge to make reactionary policy out of speculative Substack
              fiction. And let&apos;s get to work&mdash;the new kind of work&mdash;because these
              next few years might be defining for many, many generations to come.
            </p>
          </div>
        </ScrollFadeIn>

        <SectionDivider />

        {/* ── FURTHER READING ─────────────────────────────────── */}
        <FurtherReading />

        {/* ── CLOSING SIGNATURE ───────────────────────────────── */}
        <ScrollFadeIn delay={0.2}>
          <div className="py-24 text-center">
            <div className="flex justify-center gap-10 mb-10">
              {(['william', 'mary'] as const).map((person) => (
                <div key={person} className="flex flex-col items-center gap-3">
                  <div
                    className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden"
                    style={{
                      boxShadow: '0 0 0 1px rgba(201,165,92,0.2), 0 0 30px rgba(201,165,92,0.08)',
                    }}
                  >
                    <Image
                      src={`/images/${person}.jpg`}
                      alt={person === 'william' ? 'William' : 'Mary'}
                      fill
                      className="object-cover"
                      style={{ filter: 'invert(1) brightness(0.9) sepia(0.25) hue-rotate(10deg)' }}
                    />
                  </div>
                  <span className="font-cormorant text-sm text-gold/50 tracking-[0.2em] uppercase">
                    {person === 'william' ? 'William' : 'Mary'}
                  </span>
                </div>
              ))}
            </div>

            <p className="font-cormorant text-3xl md:text-4xl text-gold italic">
              &mdash; William &amp; Mary
            </p>

            <div className="mt-8 mx-auto h-px w-32 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          </div>
        </ScrollFadeIn>

      </article>
    </main>
  );
}

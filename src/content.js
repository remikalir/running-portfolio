// AUTHORED CONTENT — Remi's voice and curated race records.
// Safe to hand-edit. NOT touched by tools/build_data.py.

export const CONTENT = {
  featured: [
    {
      id:"asheville",gpx:"22249863855",title:"Asheville Marathon",subtitle:"Sub-3:00 · BQ · 3rd Masters",
      date:"March 21, 2026",location:"Asheville, NC",distance:"26.2 mi (42.2 km)",
      time:"2:59:27",pace:"6:51/mi",
      photo:"/photos/asheville.jpg",
      photoCaption:"Enjoying downtown Asheville on my way to a 2:59:27 finish",
      segments:[],
      goals:["Break 3:00:00","Boston Marathon qualifier","Masters Division podium"],
      results:["2:59:27 — sub-3 by 33 seconds","BQ time achieved (qualifying standard: 3:05:00)","3rd place, Masters Division"],
      narrative:"The goal was sub-3:00 and I cleared it with 33 seconds to spare — also qualifying for Boston and placing third in the Masters Division. This was my road marathon debut in North Carolina, built on a foundation of ultra training including the Frosty 50K in January (7:44/mi) and months of volume. The Asheville course is net downhill (−220 ft) but features punchy climbs totaling 941 ft of gain. I ran the entire race at threshold — 79% of the time in HR zone 5, peaking at 188 bpm. My 6:51/mi average pace was pretty consistent throughout the race. My last long run — a 21-miler at 6:52/mi — came 20 days before, and race week was a classic taper to 19 miles.",
    },
    {
      id:"fonta-flora",gpx:"20795217749",title:"Fonta Flora 50K",subtitle:"First ultramarathon · Sub-5:00",
      date:"October 25, 2025",location:"Burke County, NC",distance:"32.38 mi (52.1 km)",
      time:"4:48:12",pace:"8:54/mi",
      photo:"/photos/fontaflora.jpeg",
      photoCaption:"On the Fonta Flora trail in the Blue Ridge foothills",
      segments:[
        {n:1,mi:9.4,min:85,pace:"9:01",note:"Controlled start through rolling hills"},
        {n:2,mi:4.9,min:40,pace:"8:01",note:"Fastest segment — found a rhythm"},
        {n:3,mi:6.7,min:55,pace:"8:13",note:"Holding steady through the middle"},
        {n:4,mi:5.7,min:47,pace:"8:11",note:"Last comfortable segment"},
        {n:5,mi:2.2,min:21,pace:"9:36",note:"Fatigue sets in, pace drops"},
        {n:6,mi:1.8,min:18,pace:"10:10",note:"Grinding through the final miles"},
        {n:7,mi:0.6,min:6,pace:"9:48",note:"Short rolling segment"},
        {n:8,mi:0.8,min:8,pace:"10:04",note:"Push to the finish"},
      ],
      goals:["Complete first ultramarathon","Break 5:00:00"],
      results:["Finished in 4:48:12 — sub-5 by nearly 12 minutes","32.38 miles with 3,523 ft of climbing on trail"],
      narrative:"My first ultra — 50 kilometers through the Blue Ridge foothills in Lake James State Park. The course featured relentless rolling terrain with 3,523 ft of climbing through winding single-track, beautiful woods, mountain bike trails, and the lakefront. I went out conservatively, holding 8:00–8:13/mi through the first four segments (26.8 miles), then slowed to 9:36–10:10/mi as fatigue set in over the final 5.6 miles. Heart rate stayed high — 92% of the race in zones 4–5 — and cadence dropped from 84 to 82 spm as stride shortened. The 6-week build peaked at 45 miles in week -4, tapering to 19 miles race week. Nearly 47,000 steps and 15,500 calories — the biggest day in the dataset by a wide margin.",
    },
    {
      id:"mistletoe",gpx:"17710808922",title:"2024 Mistletoe Run",subtitle:"Half marathon PR · 1st Masters · 8th overall",
      date:"December 7, 2024",location:"Winston-Salem, NC",distance:"13.23 mi (21.3 km)",
      time:"1:18:55",pace:"6:01/mi",
      photo:"/photos/mistletoe.png",
      photoCaption:"My finisher certificate from the 2024 Mistletoe Run",
      segments:[],
      goals:["Masters Division podium","Target sub-1:20"],
      results:["1:18:55 — half marathon PR by 6 seconds","1st place, Masters Division","8th place overall"],
      narrative:"After 31 half-marathon-distance runs across 7 years, I finally broke through the 1:19 barrier at the Mistletoe Run in Winston-Salem — winning the Masters Division and placing 8th overall. The 6:01/mi average was my fastest ever over 13+ miles, 6 seconds quicker than my previous best set during a training run in Cambridge two years earlier. Biomechanics were dialed: 88 spm cadence and a 1.52 m stride, both distance bests. The course has moderate hills through my neighborhood and Wake Forest's campus (492 ft gain), and cold December conditions were ideal (it was about 20 degrees when we started). A sharp taper — 47 miles six weeks out, dropping to just 12 miles two weeks before on account of a minor injury — left me fresh.",
    },
    {
      id:"salem-lake",gpx:"17152917951",title:"Salem Lake 30K",subtitle:"3rd place overall",
      date:"September 28, 2024",location:"Winston-Salem, NC",distance:"18.90 mi (30.4 km)",
      time:"2:02:00",pace:"6:33/mi",
      photo:"/photos/salemlake.jpg",
      photoCaption:"Award tile featuring original artwork from a participant at Monarch's Studio 651",
      segments:[],
      goals:["Complete first Salem Lake 30K","Compete for a podium finish"],
      results:["2:02:00 finish time","3rd place overall","VO2 max reading of 69 — season peak"],
      narrative:"My first Salem Lake 30K — a hilly loop course around Salem Lake in Winston-Salem with 1,686 ft of climbing over 18.9 miles. I was pleasantly surprised to place third overall at a 6:33/mi pace, which at the time was my fastest race effort at any distance beyond a half marathon. The course is demanding — the elevation profile never lets up — and my max pace hit 5:24/mi on the downhills. Heart rate averaged 156 with a max of 174, and Garmin recorded a VO2 max of 69, my peak for the year. This race marked the beginning of my move into longer race distances, setting the stage for the Fonta Flora 50K and the Asheville Marathon that followed.",
    },
  ],
  photos: {
    frosty: "/photos/frosty50.jpg",
  },
  homeNotes: {
    "Denver, CO": "7 years at altitude, City Park loops",
    "Cambridge, MA": "11 months along the Charles",
    "Winston-Salem, NC": "Ultra & marathon training base"
  },

  // ── PHASE 4 ADDITIONS ──────
  // Editorial voice lines: exactly one Fraunces-italic line per view, in your
  // voice. These are placeholders; rewrite each as the graph's topic sentence.
  voiceLines: {
    overview: "curating a running ledger, a decade of data from my years as a runner",
    mileage: "lacing up forty pairs of shoes, give or take",
    pace: "finding rhythm with heat, rain, snow, toddler in stroller, illness, injuries, recovery, goals",
    geography: "enjoying seven years at altitude, a sabbatical along the Charles, and my new home base",
    timeline: "training across my three home bases, with some selected wandering",
    trails: "visualizing groundtruth—a mix of familiar and singular trails",
    records: "celebrating my personal records from both races and training",
    featured: "featuring four recent races—two road, two trail—around North Carolina",
    log: "\"all that raw land that rolls... and all that road going...\"",
    training: "designing and learning from my bespoke training system",
  },

  // ── TRAINING (a preview of the private training system) ──────
  // Your words. The images in public/training/ are invented data drawn by the
  // private training site in its preview mode (running-training repo:
  // tools/demo_data.py, checked by tools/demo_check.py); no real data. Cards
  // render in this order; a card with two figures stacks them.
  training: {
    intro: "Drawing from a decade of quantitative data, this portfolio curates, synthesizes, and visually presents stories about my life as a runner. As I detail in the [About section](#about), I collaborated with Claude to produce this portfolio. I am also using Claude, almost every day, to analyze how I now run, to improve how I’m training, and to gain insight about trends in my fitness as I make measured progress toward long-term goals like the 131st Boston Marathon next spring. Whereas this public portfolio tells stories from summative data, my private training system is attuned to an accumulating dataset that knows my heart rate bands and actual lactate threshold, that includes a library of my real running routes, and that enables me to compare efficiency across specific segments of road or trail. This system far surpasses analytic insight available from Garmin Connect (the service synced to my watch), and Claude and I have also designed it to be more individually responsive than training platforms like Intervals or RUNALYZE. Because this private system includes all kinds of personal information (such as geographic and temporal data, performance and health metrics, and my qualitative notes), the data presented here are illustrative: what you see in this section are data from invented runs on real routes through Cambridge and Boston (I chose this area because our family lived in Cambridge for about a year). Every number, date and plan is made up for illustrative purposes; no map, date, route or measurement from the real system appears. This public running portfolio and my private training system are two complementary designs.",
    diagram: {
      eyebrow: "Two complementary designs",
      title: "A public portfolio, a private system",
      note: "No data, real or invented, flows from the training system to the portfolio; only these images do.",
    },
    cards: [
      { eyebrow: "This week", title: "Did the week go as planned?", figures: [
        { src: "/training/1-this-week.webp",
          alt: "One invented week: plan against actual for each day, with distance bars toned by heart-rate band",
          caption: "An invented weekly schedule, with planned runs against completed. Each bar is a day's distance, toned by the time spent in each heart-rate band; the moss tick is the planned distance. The ledger at left sums the week. One flag from analysis: Saturday spent six minutes above the easy-day ceiling on a warm morning." }
      ] },
      { eyebrow: "The build", title: "Where am I in the block?", figures: [
        { src: "/training/2-the-build.webp",
          alt: "Week 5 of a ten-week block: weekly miles against the plan and each phase's outline, with tests and races marked",
          caption: "Week 5 of a hypothetical ten-week training block toward a spring half marathon. Weekly miles against the plan (moss ticks) and each phase's outline (pale bands), with the threshold test, a tune-up 10K and the goal race marked above; below, the longest run of each week." }
      ] },
      { eyebrow: "Run", title: "What happened today, against the plan's ceiling?", figures: [
        { src: "/training/3a-run-steady.webp",
          alt: "One steady run: a ledger of the run beside heart rate, pace and elevation over time, with the steady stretch shaded",
          caption: "A synthetic steady Tuesday along the Charles River. The shaded stretch runs between two presses of the lap button; inside it, heart rate holds the plan's target band, under the ceiling, while pace settles near 7:00. The ledger at left summarizes the run." }
      ] },
      { eyebrow: "Trends", title: "Is efficiency moving?", figures: [
        { src: "/training/4a-trends-efficiency.webp",
          alt: "Efficiency on each of four routes over fifteen weeks, one dot per easy or long run",
          caption: "Efficiency, speed per heartbeat, on four generic routes in and around Cambridge: one dot per easy or long run over fifteen weeks. Each route is compared only with itself, so the ground stays constant; the slow rise of about 3% is aerobic fitness. The low last dot on the Emerald Necklace is that warm Saturday." },
        { src: "/training/4b-trends-decoupling.webp",
          alt: "Heart-rate drift from the first to the second half of each easy run, all below five percent",
          caption: "Decoupling: how far heart rate drifts from the first half of an easy run to the second. Long runs sit highest; none reaches the 5% line." }
      ] },
      { eyebrow: "Compare", title: "Same ground, two days", figures: [
        { src: "/training/5-compare.webp",
          alt: "Two three-lap runs at Fresh Pond six weeks apart, compared segment by segment and folded onto one lap",
          caption: "Three laps of an invented Fresh Pond run, six weeks apart. Above, each quarter of the loop, lap by lap, compared between the two days (ink: more efficient on the later day; the first two passes fall inside the first five minutes and are left out). Below, both runs folded onto one lap, one line per lap." }
      ] },
      { eyebrow: "Track", title: "Is the speed coming?", figures: [
        { src: "/training/6a-track-ladder.webp",
          alt: "Seven sessions of 1600 meter repeats, each rep's time, faster higher",
          caption: "Seven synthetic sessions of 1600 m repeats at Downes Field, with every rep's time (faster is higher), from just over 6:00 to about 5:50; the mean rest below." },
        { src: "/training/6b-track-inside-reps.webp",
          alt: "Heart rate in each quarter of each rep of the latest session, against threshold",
          caption: "Inside each rep of the latest session: heart rate by quarter of the distance, against threshold." }
      ] },
    ],
    closing: {
      before: "All data on this Training page are synthetic and are intended as illustrative of the real system I use on a daily basis. If you would like to learn more about this system, ",
      link: "please contact me",
      href: "https://remikalir.com/contact/",
      after: ".",
    },
  },

  // ── LOG (microblog) ──────
  // Weekly-ish authored notes about training, recovery, events, and races.
  // Pipeline never touches this. The renderer sorts newest-first, so add an
  // entry anywhere in the array (each is { date: "YYYY-MM-DD", body: "…" }).
  // NOTE: these notes may mention runs that post-date the last Garmin export,
  // so they intentionally aren't reflected in the portfolio totals until the
  // next data refresh — see microblogNote.
  microblog: [
    { date: "2026-11-30", body: "Week of Nov 23: 32 miles during a cut-back week of mostly easy runs over the Thanksgiving holiday. Tuesday included a 30-min steady session as my only hard effort, though my efficiency was poor likely on account of strong winds that contributed to mismanaging HR rise on hill climbs. Both short runs this weekend-7 on Saturday, 10 on Sunday-were relaxing, focused, and generally efficient without any notable decoupling. I'm feeling ready for a 47-mile week that will include the Mistletoe Half next Saturday, which I won't race but will hold near the top of my steady HR band as a trial to see how I pace (I'll also complete the one-mile fun run with my son for the second year in a row). Over the long weekend, I added a new section to this public portfolio, my first notable technical iteration since July, and visitors can now read the Training section which describes and visually illustrates (using synthetic data) the private training system I now use after every run to analyze performance, trends, and progress."},
    { date: "2026-11-23", body: "Week of Nov 16: 47 miles during a solid week of training, including two hard days, one with a 30-min steady session inside Tuesday's 8-mile run, and Thursday's track session with 7x800s (avgeraged 2:39s with 90-sec rest), hadn't done that type of speed work in a long time and my legs felt it. Easy Saturday 9 followed by a lovely 14 yesterday at Salem Lake (here's Claude's take on my measured efficiency: 'a calm loop 1 let you run loop 2 faster without fading, even in warm, humid air at the end of a 47-mile week. It also matches the flat decoupling. You didn't fade. You just ran faster.'). Plus more iteration to my private training system, including improved comparisons, map views, and segment-by-segment analysis. I'm considering how I might show some preview of this on this portfolio."},
    { date: "2026-11-16", body: "Week of Nov 9: 44 miles, legs felt good, this past week included a 4x1600 session at the track (5:46, 37, 32, 28), and a lovely Sunday 13-mile run with average HR at 142 at an average pace of 7:34 mile, nice to see those numbers on an easy run that included nearly 2,000 feet of climb. Heading into a third straight week of build, with 47 miles planned, before a cut-back during the week of Thanksgiving. My private training, analytics, and data visualization system is now fully designed with Claude, it far surpasses in detail and utility any platform I've used before, whether Garmin Connect or Strava. I've started a new chapter as a runner, I'm more informed, more attuned to my data, and more confident about how to plan and progress."},
    { date: "2026-11-09", body: "Week of Nov 2: Ran just shy of 40 miles, one track workout (5 x 1Ks), 92% of 5+ hours of running was aerobic, with about a six-mile increase over last week’s mileage. Legs felt good but sleep was generally meh. Most impressed by Saturday morning 9-mile through the Wake CC trails, an early run at 6:15 that started in the dark, with crisp fall air, and I just locked into a meditative flow as the sun rose, ending with 8:03 avg pace at avg HR of 123. Also, Claude and I are making very good progress building out my private analytics and training system."},
    { date: "2026-10-29", body: "Ran a proper lactate threshold test today at my local track for the first time, ever. As I rebuild from surgery and focus on fall training, the need to plan around accurate HR data motivated this decision. After a warmup running to the track, I started the 30-minute test, with the first 10 minutes working to find a rhythm and the last 20 min digging into pace without concern for HR or drift. I ended up running about 5.2 miles, with splits of 5:57, 5:48, 5:44, 5:41, and 5:37. Nice to see a negative split, maybe could have run harder but it was a solid effort. Heading into the test, my analysis with Claude used a provisional LTHR of 171; post-test measurement placed my LTHR at 175. With LTHR measured, Claude and I adjusted the HR ceilings of various runs with easy and long runs at 0.85 LTHR of 149, and light runs at 135 bpm. Forward."},
    { date: "2026-10-12", body: "Week of Oct 5: A solid 30 miles as I rebuild some foundation following the 30K race. Lots of low HR, plus I needed to swap a longer Saturday (10) with a much shorter and atypical Sunday (5) because of all the messy rain from Isais. Saturday was the highlight: 10 miles, held a very relaxing 9 min pace, with only twenty-one seconds above 145 HR over the ninety-one minute run. Here's Claude with an HR analysis of that run: 'heart rate by mile: 118, 120, 129, 131, 129, 126, 128, 129, 129, 128, 119. From mile three onward it sits in a five-beat band across eight miles-while pace swings from 8:36 to 9:33 depending on whether you're on road, muddy trail, or wood path. That's running by effort, executed about as cleanly as it can be.' As a complement to my running, I'm now building a private training platform using Claude Code that will provide insight and interaction well-beyond the standard analysis provided by Garmin's Connect app and platform. Exciting to pair my progress running with my interest in building useful AI-enabled systems. More to come."},
    { date: "2026-10-01", body: "I shared this on LinkedIn, reflecting on my acceptance into the Boston Marathon: Whatever meaning I derive from running is wholly associated with my ability to embrace this practice as a learner. I'm learning to recover from bilateral hernia surgery, just three short months ago. I'm learning to breathe more calmly and better settle my heart rate as I ease back into longer distances. Quite to my surprise, I'm also learning to train as aided by AI, and I'm working to understand the benefits of sharing data and discussing analytics with an algorithm (kind of weird, kind of amazing). And I'm learning to really privilege sleep and rest so that I'm more focused and efficient when I do lace up my shoes and put in the miles."},
    { date: "2026-09-29", body: "I got into Boston! 'Congratulations! Your entry into the 131st Boston Marathon presented by Bank of America on Monday, April 19, 2027 has been accepted.'"},
    { date: "2026-09-27", body: "I completed the Salem Lake 30K yesterday. 2:14:44, finished fifth of 122 runners, placed second in the Masters division, won my age group (40-44), and ran 7:14 average mile pace. I was twelve minutes off my 2024 PR on this course, though I did so fourteen weeks after abdominal surgery to repair a bilateral inguinal hernia. I'll take that. It was a beautiful morning, about 50 degrees, mist on the lake, the sun just beginning to rise on a clear sky. I haven't even run 18 miles since my surgery back in June, much less race a 30K, and I was prepared to ditch the race and DNF for any number of reasons-my stomach could give out, my focus could collapse, my heart rate might drift beyond control. Yet, as I often tell my seven-year old son, I listened to my body, I calmed myself, I found a flow. I was quite conservative with pacing and HR monitoring through the first eight miles, completing my first loop of the lake before I realized I could negative split and start competing with the field. I'm particularly proud of my efficiency factor, and here's that analysis according to Claude: 'Decoupling of 0.5% across 18.7 miles. You got fifty seconds per mile faster while heart rate rose nineteen beats, and the ratio between them held essentially constant. That's not drift-that's a controlled progressive effort where every extra beat bought its proportional share of speed, all the way to the line. Thirds tell the same story: 0.05455, 0.05232, 0.05338, with the final third the second-most efficient... There's no moment where this came apart. Not a single mile where heart rate rose and pace didn't follow. Decoupling of half a percent is the physiological signature of an effort that was inside your capacity the whole way, not one you got away with.' In mid-August I consulted an algorithm to analyze my running data and more accurately inform a tailored recovery and training plan. It appears to have helped. A controlled taper, clean diet, plenty of sleep, and conversations with Claude-it all contributed to an enjoyable race that reestablished my confidence heading into the fall. More miles to come."},
    { date: "2026-09-14", body: "Week of September 7: Ran just shy of 29 miles on a taper guided by Claude's ongoing data analysis and emphasis on low HR. Saturday 6 allowed me to compare Sept 12 with Aug 22 and improvements included lower HR and better efficiency toward the end of the run with a faster pace on the same hills. Sunday 12 was quite interesting because my self-assessment really diverged from the data; despite feeling pretty meh about the effort, I was able to hold 135-145 across much of the one-hour and forty-five minutes, without HR drift and a better efficiency factor with comparable climbs. Also began to adjust my electrolyte protocol during the week to favor plasma expansion post-run and better manager what has been a terribly hot September (a very high HR on Tuesday's run, which I then cut short, led to this decision). Really curious how this training build and taper will prepare me for the 30K in less than two weeks."},
    { date: "2026-09-07", body: "Week of Aug 31: My second week guided by Claude's approach to Z2 training, I easily completed 41 miles and, more importantly, hit all my HR marks across five runs despite a late-summer heat wave. Tuesday 8 was 134 avg HR and I closed the hill deficit on in-run beat recovery, Wednesday I ran my typical treadmill 4 control at the Y early in the morning, Thursday 5 helped to determine the heat tax on my efficiency, and Saturday was an easy 8 at 120 avg HR and better efficiency across my final few miles. Sunday was 16 and, by far, my most focused run because I eliminated HR drift across 149 minutes running hilly trails around Salem Lake, with nearly two hours within a six-beat band (134-140) and my final avg at 136. Because of the heat, my pace across these runs settled in around 9 min miles, which was quite enjoyable and really helped with my confidence. I'm also noticing my resting HR overnight consistently below 40, which is a good sign of my overall fitness. So now Claude is going to guide a two-week taper. Forward."},
    { date: "2026-08-31", body: "Week of Aug 24: 36 miles guided by Claude's data analysis. After last week's frustration, I shared a whole bunch of running metrics and routes with Claude to better assess how I should approach my training build. In Claude's analysis, I needed to better control my HR, efficiency factor, and aerobic decoupling. The goal for Tuesday's 7 was HR under 145 and I came in at 136 avg while running 8 min avg pace, Wednesday early 4 miles on the treadmill came in at 121 avg HR, and Thursday was 5 shakeout miles at 131. Saturday morning early was a very slow 7 at 119 with negative decoupling (proud of that), and Sunday I managed a focused 13 miles at 137 avg HR while running almost exactly at 9 min avg pace. Better breathing. Better in-run recovery. More time in productive HR bands focused on my durability. So I'll just run really slowly, especially when it's really hot and humid. It's very strange having an algorithm coach me through data-informed running recovery, but comparing this week's comfortable 36 miles to last week's unfulfilling 29 miles, and all with no pain, I'm going to stick with Claude-as-analyst for another few weeks as I head toward the 30K at Salem Lake."},
    { date: "2026-08-24", body: "Week of Aug 17: 29 miles and mostly a disappointing realization that my aerobic ceiling is much lower two months post surgery, my durability at zone 2/3 comfortable HR has been compromised at about an hour, and that my cardiovascular drift (pace/HR) is real in this August heat and humidity. VO2 max is decreasing and I'm struggling to settle into a recovery rhythm that allows me to train, fuel with consistency, and enjoy the journey. This was the first of a three week rebuild into longer mileage and it felt pretty terrible with a dose of meh."},
    { date: "2026-08-17", body: "Week of Aug 10: Ran another 25 miles last week, settled into some easy runs including a low HR treadmill session that provided good comparative HR data with week before, plus a little speed, and some time in the pool. Sunday at the lake was probably a little fast at 6:30/40s given the heat, but I limited that run to only 8 miles. Now I start a three-week training build to get past 40-miles a week and prep for the Salem Lake 30K."},
    { date: "2026-08-09", body: "stretched out a slow-ish 9 on the WFU cross country trails, I’m tired but totaled 25 miles this week as I rebuild, I'll take that."},
    { date: "2026-08-07", body: "7 in the neighborhood and Reynolda, picked up the pace to get my HR slightly higher, mostly focused."},
    { date: "2026-08-05", body: "what a gift to enjoy a boring run without pain, 5:30a at the Y, 4 easy on the treadmill, mostly zone 2 HR, rest tomorrow."},
    { date: "2026-08-04", body: "5.1 modified Tuesday in the neighborhood, got my HR up, pace down a tad, no abdominal pain, almost kind of felt like a runner for a moment."},
    { date: "2026-08-02", body: "calm Sunday morning at Salem Lake, light rain, first time running here since my surgery. If I can do one loop now with no pain, I can do four during next year's 50k."},
    { date: "2026-07-31", body: "left food said good morning with some brief pangs but more importantly, no ab dullness or core pain, easy 4.7 out-and-back to Reynolda with calm-ish HR and relaxed pace, off tomorrow, I need to stretch."},
    { date: "2026-07-29", body: "this is the kind of recovery run that builds my confidence, set the treadmill at 7 mph and relaxed into 5 miles, focused entirely on breath and settling my heart rate, pleased to see avg HR at 131 in low zone 3. A little dull ache in left abs around mile 3, faded as with other runs. Rest tomorrow."},
    { date: "2026-07-28", body: "4.1 in the neighborhood, no pain including in lower abdominal and that's a first since I started running, felt very comfortable and could feel my pace increasing and focus sharpening. I've got an engine and I could finally feel it dormant beneath the surface today. 7:47 avg, 140 HR, goal tomorrow is low HR on treadmill to shake out." },
    { date: "2026-07-26", body: "after a day of rest and lots of stretching ran 6 through Reynolda village (first run outdoors post-op), minor pain and hard stiffness in lower right abdominal around mile 4 (similar to mesh feeling on last two runs), but that dissipated and I was generally relaxed, legs felt fine at 8:12 avg pace, HR a little high at the start but I'll take the 149 avg for the run." },
    { date: "2026-07-24", body: "long stretch and a mile walk then 3.5 on the indoor track at the Y, higher HR compared to yesterday but I felt as relaxed as could be, no pain. some stiffness on left side morning after, doc mentioned I might feel the mesh as I get back into physical activity, presume this is what she meant." },
    { date: "2026-07-23", body: "had my one-month post-op yesterday, cleared to start light physical activity and running, doc noted that pain would be my indicator if I was pushing too hard, should listen to my body. Walked a mile first then 3.1 on the treadmill at the Y, very slow pace, breathing only through my nose, no pain, some stiffness on right side. No pain later in the day or next morning." },
  ],
  microblogNote: "My notes log runs as they happen. The totals elsewhere in this portfolio reflect the last Garmin export (updated Oct 10, 2026), so my runs mentioned here aren't counted in total miles, runs, and hours yet - these data will fold in at the next refresh.",

  // Timeline "trips away" for the Geography → When ribbon.
  //   Home BANDS come from data.js `homes` (generated).
  //   These TRIPS are authored curation — which trips to show, how to label them.
  //   `frac`  = position on the decade axis (year + fraction of year).
  //   `lane`  = readability stagger for the label (0 = short/low … 2 = tall/high),
  //             so adjacent trips don't collide. Retune by editing these numbers.
  //   Dates transcribed from the Phase 3 mockup — please confirm months/years.
  timeline: {
    trips: [
      // Vancouver ’17 and Sachuest Point ’23 dates/fracs are GPX-confirmed
      // (activity_1679709996 → Apr 9 2017; activity_10589223658 → Feb 24 2023).
      // The 2017–2019 cluster packs four trips whose labels all overlap in x, so
      // it needs a fourth tier — Vancouver ’17 rides lane 3 (highest) to clear
      // the ’19 Vancouver tick that shares its column of the timeline.
      { label: "Vancouver",         date: "Apr ’17", frac: 2017.27, lane: 3 }, // Stanley Park
      { label: "Toronto",           date: "May ’18", frac: 2018.37, lane: 2 },
      { label: "Niagara Falls",     date: "Oct ’18", frac: 2018.79, lane: 0 },
      { label: "Vancouver",         date: "Nov ’19", frac: 2019.87, lane: 1 },
      { label: "Camden-Wyoming",    date: "Sep ’22", frac: 2022.40, lane: 2 },
      { label: "Sachuest Point",    date: "Feb ’23", frac: 2023.15, lane: 1 }, // RI, during the Cambridge band
      { label: "Shanghai + Suzhou", date: "Mar ’25", frac: 2025.20, lane: 2 },
      { label: "Fort Worth",        date: "Jun ’26", frac: 2026.45, lane: 0 },
    ],
  },

  // Records ladder for the Records view — authored curation, mile → 50K.
  //   Which runs count as "the record," the training-vs-official distinction,
  //   the locations and race context are all your calls, not computed values.
  //   `official: true` earns the moss anchor (an official race result).
  //   Values drafted from the Phase 3 mock — please confirm, especially the
  //   10K and the stroller 5K (mile/5K echo data.js; half/marathon echo
  //   the featured races; 50K updated to Frosty 50). Times are the record; pace is the average for it.
  records: [
    { dist: "mile",                 time: "5:20",    pace: "5:20 / mi", note: "Denver · training-run best",                   official: false },
    { dist: "5K",                   time: "16:53",   pace: "5:26 / mi", note: "Winston-Salem · training-run best",            official: false },
    { dist: "5K · jogging stroller",time: "21:15",   pace: "6:50 / mi", note: "2020 Mama Goose (virtual) · Denver City Park", official: true },
    { dist: "10K",                  time: "33:58",   pace: "5:28 / mi", note: "2014 GSAFE Run for Safe Schools · Madison · 1st place", official: true },
    { dist: "15K",                  time: "53:44",   pace: "5:46 / mi", note: "2014 UW Running Club Fall 15K · 2nd place",    official: true },
    { dist: "half marathon",        time: "1:18:55", pace: "6:01 / mi", note: "2024 Mistletoe Run · 1st Masters",             official: true },
    { dist: "30K",                  time: "2:02:00", pace: "6:33 / mi", note: "2024 Salem Lake Trail Races · 3rd place",      official: true },
    { dist: "marathon",             time: "2:59:27", pace: "6:51 / mi", note: "2026 Asheville · sub-3 · Boston qualifier",    official: true },
    { dist: "50K",                  time: "4:00:09", pace: "7:44 / mi", note: "2026 Frosty 50 · second ultra",                official: true },
  ],

  // Atlas — which places the anchor-and-spread map features and labels.
  //   Home bases come from data.js `homes` (filled, sized by runs).
  //   `visits` is your curated narrative selection — coordinates and run counts
  //   are looked up from data.js `geo` by exact name (so these strings must match
  //   the resolved city labels, e.g. the overrides "Altadena/Pasadena",
  //   "Camden-Wyoming", "Sachuest Point"). Add or remove places freely.
  //   `abroad` places (far off the North-America frame) show in the inset row.
  atlas: {
    visits: ["Altadena/Pasadena", "Vancouver", "Toronto", "Sachuest Point", "Camden-Wyoming"],
    abroad: [
      { country: "Ireland", cities: "Dublin · Galway" },
      { country: "China",   cities: "Shanghai · Suzhou" },
    ],
  },

  // Trails atlas — the 18 curated "favorite grounds." Each maps a Garmin
  //   activity id to its authored label, note, terrain, and year; the route
  //   geometry (path shape) and GPS distance come from routes.js by id.
  //   To add a route: export its GPX to raw/gpx/, run parse_gpx.py, then add a
  //   row here with the new activity id. Order here is the display order.
  trails: [
    { id: "1824675899",  place: "Ann Arbor",      note: "Huron River · Argo, Bandemer, Barton",  terrain: "rolling",   year: "’17" },
    { id: "1740323724",  place: "Galway",         note: "Mutton Island Causeway · North Atlantic", terrain: "flat",      year: "’17" },
    { id: "1748658838",  place: "Dublin",         note: "Out to Dublin Bay",                     terrain: "flat",      year: "’17" },
    { id: "18609562872", place: "Shanghai",       note: "East Bund Riverside Bike Path",         terrain: "flat",      year: "’25" },
    { id: "1980903070",  place: "NYC",            note: "Central Park loop",                     terrain: "flat",      year: "’17" },
    { id: "14672924307", place: "Denver",         note: "Cherry Creek & South Platte trails",    terrain: "flat",      year: "’24" },
    { id: "1605507551",  place: "Boulder",        note: "Betasso Preserve into the foothills",   terrain: "hilly",     year: "’17" },
    { id: "3055180062",  place: "Littleton",      note: "Mary Carter to Chatfield Reservoir",    terrain: "flat",      year: "’18" },
    { id: "10919210731", place: "Cambridge",      note: "Along the Charles River",               terrain: "flat",      year: "’23" },
    { id: "11374446598", place: "Jamaica Pond",   note: "Boston's Emerald Necklace",             terrain: "flat",      year: "’23" },
    { id: "9970252465",  place: "Boston",         note: "2022 Boston Half Marathon",             terrain: "flat",      year: "’22" },
    { id: "16596850271", place: "Eaton Canyon",   note: "Up to Henninger Flats · burned Jan ’25", terrain: "big climb", year: "’24" },
    { id: "16596819851", place: "Altadena",       note: "Altadena Crest Trail · burned Jan ’25", terrain: "big climb", year: "’24" },
    { id: "1679709996",  place: "Stanley Park",   note: "Seawall Path from downtown Vancouver",  terrain: "rolling",   year: "’17" },
    { id: "4261307475",  place: "Vancouver",      note: "Pacific Spirit Regional Park",          terrain: "rolling",   year: "’19" },
    { id: "22810120046", place: "Pilot Mountain", note: "Birthday climb · near WSNC",            terrain: "hilly",     year: "’26" },
    { id: "21432674282", place: "Frosty 50K",     note: "4 loops around Salem Lake · WSNC",      terrain: "big climb", year: "’26" },
    { id: "19792144959", place: "Ridley Creek",   note: "Ridley Creek State Park · near Philly", terrain: "rolling",   year: "’25" },
  ],
};

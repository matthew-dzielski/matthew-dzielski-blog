// Article content and dialog behavior for Matt Dzielski's blog.
// No dependencies; plain vanilla JS.

var SIGNOFF = '<p class="signoff">&mdash; Matt<br>(219) 356-6565 &middot; matt@bangarealty.com</p>';

var ARTICLES = {
  "article-1": {
    tag: "Buying",
    color: "#E07A2E",
    title: "Before we tour homes, here\u2019s the conversation I want us to have",
    body: [
      "<p>Before we commit to weekends of showings, I like to spend twenty minutes together that can save us months of wandering. This is that conversation.</p>",
      "<h3>Decide what \u2018home\u2019 has to do</h3>",
      "<p>Ask what a day in the new place needs to include \u2014 work, school runs, the people you help care for. Once we know what your routine requires, the search gets narrower and smarter.</p>",
      "<h3>Know your buying range, not just a wish</h3>",
      "<p>Talk with a lender about what you can borrow and what payment feels comfortable, then keep the two apart. I\u2019d rather tour homes that fit your life than homes that stretch it.</p>",
      "<h3>Pick your must-haves and your nice-to-haves</h3>",
      "<p>Write the short list separately. When a house checks every must-have and a few nice-to-haves, we can move quickly \u2014 and I\u2019ll remind you which is which when the excitement kicks in.</p>",
      "<h3>Set your communication ground rules</h3>",
      "<p>Tell me how you want updates \u2014 text, call, email \u2014 and how quickly you\u2019ll reply when a showing window opens. In a moving market, the best home often goes to the clearest communicator.</p>",
      "<h3>Agree on how we\u2019ll decide together</h3>",
      "<p>We can use a simple scorecard or a yes/no list after each tour. It keeps decisions about your home from turning into decisions about my opinion.</p>",
      "<h3>Talk through money beyond the price</h3>",
      "<p>The offer is only the first number. We should cover earnest money, closing costs, taxes, insurance, and what inspections typically cost here before anything is signed.</p>",
      "<h3>Decide what to do when a house is almost right</h3>",
      "<p>Almost-right houses are where buyers get stuck. If we agree in advance on what we\u2019ll do \u2014 move on, offer with a condition, or sleep on it \u2014 the weekend tours stay fun.</p>",
      "<h3>Put it in writing together</h3>",
      "<p>Once we\u2019ve talked it through, I\u2019ll send a short recap so we both remember what we decided. It takes two minutes to write and saves hours of second-guessing.</p>",
      "<p>If you\u2019re planning to buy in Northwest Indiana in the next year, this is the best first step we can take.</p>",
      SIGNOFF
    ]
  },
  "article-2": {
    tag: "Home inspection",
    color: "#2A9DB8",
    title: "What an inspection report is really telling you",
    body: [
      "<p>Inspection reports read like bad news. Every house has one, and most of the news in yours will be ordinary.</p>",
      "<h3>An inspection is a snapshot, not a verdict</h3>",
      "<p>The report lists everything the inspector could see on one day. Some notes are about safety today; most are about maintenance over time. I read it that way with you.</p>",
      "<h3>What actually needs fixing</h3>",
      "<p>We separate the handful of items that affect safety, structure, or water from everything else. Those are the ones I take to the other side.</p>",
      "<h3>What to ask the seller to address</h3>",
      "<p>Not every item belongs in a request. I help you pick the few that are reasonable and defensible, and we leave the cosmetic list for your weekend plans.</p>",
      "<h3>When to bring in a specialist</h3>",
      "<p>If the generalist flags the roof, the electrical panel, or the foundation, we call the right expert before we negotiate. An estimate beats a guess every time.</p>",
      "<h3>What to plan for as a homeowner</h3>",
      "<p>The rest of the report becomes your first maintenance list. Filters, caulk, grading, gutters \u2014 small jobs that keep a good house good.</p>",
      "<h3>When the right move is to walk away</h3>",
      "<p>Sometimes the report tells us the house needs more than you should take on. I\u2019ll tell you when I think that\u2019s the case, even if it costs us the deal.</p>",
      "<p>An inspection should make you more confident about a house, not more afraid of it.</p>",
      SIGNOFF
    ]
  },
  "article-3": {
    tag: "Choosing a town",
    color: "#5AAF6B",
    title: "How I\u2019d help you compare NWI towns without chasing a \u201cbest\u201d one",
    body: [
      "<p>I don\u2019t think there\u2019s one \u2018best\u2019 place to live in Northwest Indiana. Highland, Munster, Hammond, Griffith, Dyer, Schererville, Merrillville, and Crown Point each fit a daily routine differently. I\u2019d rather help you find the place that works for yours.</p>",
      "<h3>Show me your real weekday</h3>",
      "<p>Where do you work? Who do you help care for? Which trips happen every week? We can map those drives and test the route when you\u2019d actually use it \u2014 not just when traffic is light.</p>",
      "<h3>Drive it before you decide</h3>",
      "<p>If I-94, Cline Avenue, or US-30 will be part of your routine, try that trip at the right hour. A route that looks easy on a map may feel different on a Monday morning.</p>",
      "<h3>Compare the whole monthly cost</h3>",
      "<p>The list price is only one line. Put property taxes, insurance, utilities, possible association fees, and expected maintenance next to it. I want you comparing homes on the same honest basis.</p>",
      "<h3>Come back at another time</h3>",
      "<p>A quiet Sunday afternoon won\u2019t show you a weekday evening. Visit again. Notice the traffic, lighting, noise, sidewalks, parking, and how you feel on the route in and out.</p>",
      "<h3>Verify the details that matter</h3>",
      "<p>Check school boundaries with the district, property taxes with the county, flood information with official maps, and development plans with the town or city. I won\u2019t ask you to make an important decision on hearsay.</p>",
      "<h3>Score the same five priorities</h3>",
      "<p>Pick five things that matter to you and rate every area against the same list. It keeps one beautiful kitchen from quietly changing the location decision we worked out together.</p>",
      "<p class=\"fine-print\">Neighborhood information changes. Verify details that matter to your decision with the responsible official source.</p>",
      SIGNOFF
    ]
  },
  "article-4": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "What I\u2019d tell my neighbor about buying in Northwest Indiana with rates back over 7%",
    body: [
      "<p>Indiana\u2019s 30-year mortgage rate is back over 7.3%. It was about 7.3% on October 1st, up about two-tenths of a point in a single week. Back in July, the Indiana Association of Realtors was talking about rates around 6.25%.</p>",
      "<p>So yes \u2014 rates moved. And yes, that changes your monthly payment. On a $277,000 home, which is right around Northwest Indiana\u2019s median price, the difference between 6.25% and 7.3% is roughly $190 a month. That\u2019s real money.</p>",
      "<p>Here\u2019s what I tell people anyway: don\u2019t let the rate talk you out of buying.</p>",
      "<p>Every year I watch buyers sit on the sidelines waiting for some magic number, and every year the houses they liked get bought by somebody who ran the math and decided it worked. The Indiana Association of Realtors found that most of this year\u2019s buyers were already homeowners \u2014 people who sold one place and bought the next, rolling their equity into the move. That\u2019s 3,797 closed sales in Northwest Indiana in the first half of this year, up 2% from last year. The market didn\u2019t stop. It never does here.</p>",
      "<p>The rate isn\u2019t permanent. You can refinance when \u2014 if \u2014 rates come down. But the price you paid is forever, and so is the equity you build while everyone else is waiting.</p>",
      "<p>My one piece of real advice: get pre-approved before you browse a single listing. In a 7.3% market, the difference between \u201cI\u2019m thinking about it\u201d and \u201cI\u2019m pre-approved at X\u201d is the difference between getting the house in Highland or Munster and watching it go pending on Sunday night. Sellers and their agents take pre-approved offers seriously. Casual browsers get passed over.</p>",
      "<p>If you\u2019re selling, the message is different but just as simple: price it right the first time. Buyers today know exactly what your asking price costs them per month. Overprice it and you\u2019ll watch it sit while the well-priced homes \u2014 the ones in that $250k to $750k range \u2014 get snapped up three times faster.</p>",
      "<p>October isn\u2019t a bad time to be in this market. It\u2019s just an honest one.</p>",
      SIGNOFF
    ]
  },
  "article-5": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "Homes Are Sitting Longer in NWI \u2014 And That\u2019s Not the Bad News You Think",
    body: [
      "<p>I keep hearing the same worry from people thinking about buying: \u201cShould I just wait?\u201d</p>",
      "<p>Fair question. Let me give you the September numbers and you tell me.</p>",
      "<p>Porter County just closed September with a median sold price of $364,953. That\u2019s up 5.8% from last year. Listing prices are at $413,030. In Valparaiso, sold homes hit a median of $415,500 \u2014 up 28.6% from this time last year. And here\u2019s the number I actually want you to pay attention to: homes sat an average of 53 days on the market. That\u2019s 18% longer than a year ago.</p>",
      "<p>Meanwhile, mortgage rates crossed 7% in September. So money\u2019s expensive, prices are up, and homes are sitting. Sounds terrible, right?</p>",
      "<h3>We\u2019re not in a falling market. We\u2019re in a thinking market.</h3>",
      "<p>Sellers who price at the number they saw in spring headlines are watching their listing collect days on market. Sellers who price to the last 90 days of actual sold comps are moving homes. The difference between a 53-day sale and a 15-day sale around Highland, Munster, and Hammond right now is almost never the house \u2014 it\u2019s the price tag.</p>",
      "<h3>For buyers, 53 days is a gift</h3>",
      "<p>This is the part nobody says out loud. You get a second showing without losing the house. You can negotiate repairs. You can ask for seller concessions \u2014 closing cost credits that were fantasy during the bidding-war years. The Indiana Association of Realtors\u2019 midyear report showed NWI moving 3,797 homes in the first half of the year, up 2% from last year. The buyers are still buying. They\u2019re just buying smarter.</p>",
      "<h3>My honest takeaway</h3>",
      "<p>If you\u2019re buying in Northwest Indiana this fall: get pre-approved now, while competition is thin, and don\u2019t be shy about making the offer. A reasonable offer on a home that\u2019s been sitting 50 days is not an insult \u2014 it\u2019s a conversation. And if you\u2019re selling: price to where homes are actually closing today, not where your neighbor\u2019s house sold in May. The first 14 days determine everything.</p>",
      "<p>The fall market has always been the grown-up\u2019s market around here. Fewer lookers, more serious movers. Nothing about these numbers tells me to panic \u2014 and nothing tells me to sit out, either.</p>",
      SIGNOFF
    ]
  },
  "article-6": {
    tag: "Buying",
    color: "#E07A2E",
    title: "Indiana Will Help Pay Your Down Payment. Most First-Time Buyers Have No Idea.",
    body: [
      "<p>Ask a renter in Northwest Indiana what\u2019s stopping them from buying, and you won\u2019t hear about interest rates first. You\u2019ll hear about the down payment.</p>",
      "<p>The math is honest. Around here the median home runs about $277,000. A 3.5% FHA down payment on that is roughly $9,700 \u2014 and that\u2019s before closing costs. Saving that while paying rent is brutal. I get why people assume ownership is years away.</p>",
      "<p>But Indiana has programs built exactly for this, and most first-time buyers I talk to have never heard of them. So here\u2019s the plain-English version.</p>",
      "<h3>Up to 6% of the purchase price \u2014 with no monthly payment</h3>",
      "<p>The Indiana Housing and Community Development Authority \u2014 IHCDA, the state\u2019s housing agency \u2014 offers down payment assistance in all 92 counties, including ours. The main program, First Step, covers up to 6% of the purchase price. It\u2019s structured as a second mortgage with zero interest and no monthly payments, and it\u2019s forgiven over time if you stay in the home. On that $277,000 house, 6% is over $16,000 \u2014 more than the entire FHA down payment.</p>",
      "<h3>Buying again? There\u2019s a program for that too</h3>",
      "<p>Next Home offers 2.5% to 3.5% in assistance and is open to people who\u2019ve owned before, with forgiveness after just a few years. There\u2019s also a Mortgage Credit Certificate that shaves up to $2,000 a year off your federal taxes for the life of the loan. And if you\u2019re a first-generation homebuyer, the HomeBoost program offers up to $25,000 as an outright grant \u2014 not a loan, nothing to pay back.</p>",
      "<h3>The fine print</h3>",
      "<p>You have to work with an IHCDA-approved lender \u2014 not every lender qualifies. Income limits run roughly $88,000 to $141,000 depending on your household size and county. You\u2019ll need about a 640 credit score, and you\u2019ll take a homebuyer education course (a few hours, usually online). Programs like these change \u2014 funding rounds open and close, rules get tweaked. A good lender who does these regularly will know what\u2019s live right now. If you want a name, I know people. That\u2019s part of the job.</p>",
      "<p>Here\u2019s the part that bothers me: the Indiana Association of Realtors found that only about one in five renter households statewide earns enough to comfortably buy at $250,000 or more. Some of those households are closer than they think \u2014 they\u2019re just missing the down payment piece, and the state literally has money set aside to fill it.</p>",
      "<p>If you\u2019ve been renting in Highland, Munster, Hammond, Schererville, or anywhere around here and assumed the down payment puts buying five years out \u2014 it might not. Run your numbers against these programs before you decide.</p>",
      "<p>Questions about any of this? Call or text me. This is the stuff I actually like talking about.</p>",
      SIGNOFF
    ]
  },
  "article-7": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Someone Could Sell Your House Without You Knowing. Here\u2019s How to Stop It.",
    body: [
      "<p>Let me start with the part that got my attention.</p>",
      "<p>A survey of 245 title professionals, released last month, found that 59% of title companies saw at least one seller impersonation fraud attempt last year. Two years earlier, that number was 28%. It\u2019s more than doubled. And the FBI issued a public warning about it in September.</p>",
      "<h3>Here\u2019s how the scam works</h3>",
      "<p>Criminals search public property records \u2014 which anyone can look at \u2014 and find homes owned free and clear. No mortgage means no lender involved in a sale, which means nobody to flag anything suspicious. Then they forge the documents, invent the identity, and try to sell YOUR house to a buyer who has no idea the seller is fake.</p>",
      "<p>The favorite targets tell you exactly who\u2019s at risk: vacant land first, then properties owned free and clear (the survey said 68% of title firms named those), rental properties, and even primary residences. Sometimes the real owner doesn\u2019t find out for months. Or years. And once it happens, getting your ownership back can take serious time and serious money \u2014 half of the firms that paid a claim on this reported costs over $100,000.</p>",
      "<h3>Why I\u2019m writing about this on a realtor\u2019s blog</h3>",
      "<p>Around here in Northwest Indiana, a lot of people fit the target profile. Retirees in Highland and Munster who paid their house off years ago. Investors holding rental properties in Hammond and Gary. Anyone sitting on vacant land in Hebron or Cedar Lake. The scam doesn\u2019t care what your house is worth. It cares that there\u2019s no lender standing between a forger and your deed.</p>",
      "<h3>Four things you can actually do</h3>",
      "<p>First, if you own vacant land or a property you don\u2019t visit often, drive by it now and then. Some of these scams get caught because a neighbor notices a stranger selling a house they know is occupied or owned by someone else.</p>",
      "<p>Second, check whether your county offers a property fraud alert \u2014 a free notification if anything gets recorded against your property. Lake and Porter counties both have recording offices where you can check what free alert options exist.</p>",
      "<p>Third, look yourself up on the public records once in a while. Verify your name is the one on the deed and nothing\u2019s been recorded that you didn\u2019t sign.</p>",
      "<p>Fourth, if you bought your home without owner\u2019s title insurance \u2014 or you\u2019re not sure \u2014 ask about it. New policy endorsements announced last year specifically cover forgery of a deed or mortgage even after your policy was issued. It used to be something most buyers treated as optional. I\u2019d look at it differently now.</p>",
      "<p>I\u2019ll be honest with you: I\u2019m a Realtor, not a security expert. But I deal with property every day, and protecting your ownership is the same conversation as buying and selling it. If you\u2019re not sure what\u2019s recorded against your place, or you inherited a property and have no idea what\u2019s on the paperwork, that\u2019s worth 20 minutes of your time.</p>",
      "<p>You worked too hard for your equity to lose it to a forged signature.</p>",
      SIGNOFF
    ]
  },
  "article-8": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "500 Jobs Are Coming to Crown Point \u2014 Here\u2019s What That Means for Northwest Indiana Housing",
    body: [
      "<p>Amazon signed a lease a couple of weeks ago for a 1.2 million square foot fulfillment center at Venture Park 65 in Crown Point. It\u2019s right off I-65 with easy access to US 30. The headline number is about 500 jobs.</p>",
      "<p>I get asked all the time whether news like this actually affects home prices. My answer is yes \u2014 but not the way most people think.</p>",
      "<p>It doesn\u2019t make every house in Crown Point worth $20,000 more overnight. What it does is tighten everything underneath the market. Five hundred workers need a place to live. Some will rent. Some will buy. A bunch will bring families, which means more demand for three-bedroom homes in Crown Point, Winfield, Schererville, Merrillville, and Cedar Lake \u2014 the whole ring around that I-65 corridor.</p>",
      "<h3>Here\u2019s what that looks like on the ground</h3>",
      "<p>Rental listings get a little scarcer. Landlords get a little pickier. Starter homes that sat for 45 days start going pending in two weeks. I\u2019ve watched it happen with every big employer move in this area, and it\u2019s boring and predictable: demand goes up, supply doesn\u2019t, and the buyers who were \u201cthinking about it\u201d end up paying more than the ones who moved early.</p>",
      "<p>Amazon\u2019s also building a $100 million robotics manufacturing hub down in Greenwood, with 300 jobs expected to average close to $100,000 a year. Different side of the state, but it tells you something about how Amazon sees Indiana: over $40 billion invested here since 2008, more than 27,000 people employed. This isn\u2019t a one-off. Companies keep betting on this state, and Northwest Indiana keeps catching the spillover.</p>",
      "<h3>So what do you actually do with this information?</h3>",
      "<p>If you\u2019re a buyer: if you\u2019ve been circling Crown Point or anywhere within 15 minutes of Venture Park 65, this is the kind of news that raises the cost of waiting. Get pre-approved, know your number, and be ready to move on a house you like instead of \u201csleeping on it\u201d for a week. The sleeping-on-it window is about to get shorter.</p>",
      "<p>If you\u2019re a seller near that corridor: your buyer pool just grew. That doesn\u2019t mean you can name your price \u2014 overpriced homes still sit, even in a hot spot. But a well-priced, move-in-ready home near new employer demand is about as safe a bet as this market gets.</p>",
      "<p>If you\u2019re a landlord: vacancy risk near Crown Point just went down. You might not need to rush a rent increase, but you can afford to be more selective about tenants, because demand is coming.</p>",
      "<p>My take: Northwest Indiana\u2019s biggest housing advantage has always been that you can still afford a good life here. Every round of job news like this protects that advantage a little less. If you\u2019re on the fence about getting into this market, the fence is getting more expensive to sit on.</p>",
      SIGNOFF
    ]
  },
  "article-9": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "Indiana Is the #1 Housing Market in America. Here\u2019s What That Means in Northwest Indiana.",
    body: [
      "<p>Let me share some news I\u2019m genuinely proud of.</p>",
      "<p>Earlier this year, Realtor.com released its 2026 state report cards on housing \u2014 grading every state on two things: keeping homes within reach of everyday earners, and building enough new homes to meet demand. Indiana went from No. 4 to No. 1 in the country. Top of the class.</p>",
      "<p>And this week, Builder Magazine published its October outlook on our state, and the long-term picture keeps getting stronger. Indiana has attracted roughly $380 billion in manufacturing-related investment \u2014 among the top states nationally. The piece also made a point I\u2019ve been making for a while: compared to most major U.S. metros, Indiana is still genuinely attainable.</p>",
      "<p>Now here\u2019s where it gets local. I don\u2019t need a national report to tell me builders believe in Northwest Indiana \u2014 I can watch it happen at the plan commission.</p>",
      "<p>At the end of September, Crown Point approved PreservePoint phase one: about 214 new single-family homes on 127 acres, with park land, trails, and ponds built in. Same round of approvals included new townhomes on South Main Street, replats in Beacon Hill, and a Fairfield Inn going up at Delaware Parkway. And Lennar \u2014 one of the biggest builders in the country \u2014 is working through annexation of 112 acres in Crown Point for another single-family subdivision, with construction potentially starting soon.</p>",
      "<p>Builders don\u2019t do that on a hunch. They do it because the jobs, the population, and the math all point the same direction.</p>",
      "<p>So what does the #1 ranking actually mean for you, sitting in Highland or Munster or Hammond?</p>",
      "<p>If you\u2019re buying: this is one of the few markets in America where a regular income still buys a real house. New construction coming online in Crown Point also means something we haven\u2019t had much of lately \u2014 options. When there are more homes to choose from, buyers get negotiating room back. That\u2019s a good time to be shopping.</p>",
      "<p>If you\u2019re selling: the #1 ranking is a tailwind \u2014 demand for Indiana is real and growing. But here\u2019s the honest part: new construction near your neighborhood is competition. A well-priced, move-in-ready resale can absolutely beat a new build on value. An overpriced one can\u2019t. The sellers who win in a building boom are the ones who price to where homes are actually closing, not where they wish they were.</p>",
      "<p>One more thing worth saying. The national conversation about housing is mostly doom and gloom \u2014 prices too high, supply too short, young buyers locked out. Indiana is the counterexample. We kept building. We stayed affordable. And Northwest Indiana \u2014 with the lake, the mills, the I-65 corridor, and towns people actually want to live in \u2014 is the best version of that story.</p>",
      "<p>That\u2019s not hype. That\u2019s the data. And I plan to keep saying it.</p>",
      SIGNOFF
    ]
  },
  "article-10": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "First-Time Buyers Aren\u2019t Gone. They Just Got Smarter.",
    body: [
      "<p>The headlines want you to believe first-time buyers are finished. Down to 21% of the market \u2014 the lowest ever recorded, says the National Association of Realtors.</p>",
      "<p>Here\u2019s what the headlines skip: the 21% who are buying figured out a better playbook.</p>",
      "<p>They stopped fighting bidding wars in the obvious towns. They started looking one exit over. They talked to a lender before they fell in love with a house. They shopped the monthly payment instead of panicking over the sticker price. None of it is glamorous. All of it works.</p>",
      "<p>And here\u2019s the part that matters if you live here: Northwest Indiana is one of the last places where that playbook still wins big.</p>",
      "<p>Our median is $277,000. The state association had us as Indiana\u2019s second-busiest market \u2014 3,797 closings, up 2% last year. In one recent week, 210 NWI homes went under contract. Median 24 days on market. Things move here.</p>",
      "<p>The money towns for first-timers: Hobart, Portage, Griffith, Hammond, Highland. That\u2019s where $250K\u2013$300K buys a real house in a real neighborhood \u2014 not a teardown, not a money pit. A house.</p>",
      "<p>I\u2019ll be straight about the squeeze. Most buyers this year were existing homeowners rolling equity. Only one in five Indiana renter households earns enough to buy at $250K with 10% down. And rates just hit 7.49% \u2014 the highest in nearly three years.</p>",
      "<p>But here\u2019s the thing nobody says: people buy in every rate environment. Marriages, babies, job changes, rent hikes \u2014 life doesn\u2019t wait for 5%.</p>",
      "<p>So if you\u2019re renting in NWI and thinking about 2027, here\u2019s the unglamorous move that actually works: call a lender this week. Not when you find the house \u2014 now. Get your real monthly number. Then go look at the towns one exit over from where you started.</p>",
      "<p>The buyers winning right now aren\u2019t waiting for perfect. They\u2019re showing up with a plan.</p>",
      SIGNOFF
    ]
  },
  "article-11": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "87 New Homes Might Be Coming to Merrillville \u2014 Priced for Real People",
    body: [
      "<p>At a recent Merrillville Plan Commission workshop, a developer named Wayne Welter proposed building 87 new single-family homes on 30 acres in Savannah Ridge \u2014 the established subdivision between 73rd Avenue and US 30, where five dead-end streets currently sit. The idea is to tie them all into Grant Street.</p>",
      "<p>Ranches and Cape Cods. Priced in the low-to-mid $200,000s.</p>",
      "<p>Read that price twice. In a market where the Northwest Indiana median is $277K and buyers are stretched thin, somebody is proposing brand-new construction \u2014 never lived in \u2014 under the median price. That\u2019s not nothing.</p>",
      "<p>I talk to buyers every week who are stuck between two bad options: overpay for a resale that needs $30K of work, or keep renting and watch prices climb. This is the third option people keep asking me about. And it matters most for first-time buyers, who \u2014 as I wrote yesterday \u2014 now make up just 21% of buyers nationally. Only one in five Indiana renter households can even afford a $250K home right now.</p>",
      "<p>Is it a done deal? No. Not even close.</p>",
      "<p>The Plan Commission liked the concept, but they flagged two things: parks and drainage. The parks director said Savannah Ridge Park can\u2019t handle 87 more families \u2014 it\u2019s a small neighborhood park that, in her words, doesn\u2019t even have a swing set. And one of the commissioners, who lives in Savannah Ridge himself, said the drainage system already can\u2019t handle what it\u2019s got.</p>",
      "<p>That\u2019s actually a healthy sign. When the town pushes a developer on parks and drainage, the process is working. Sloppy approvals are how neighborhoods get burned.</p>",
      "<p>Same meeting, a second proposal: 275 studio and one-bedroom apartments for young professionals in the Broadfield subdivision off 93rd Avenue \u2014 scaled down from 458 units that were approved but never built. More rental options along the US 30 corridor is a quiet win for people who work in the area and aren\u2019t ready to buy.</p>",
      "<p>My take: watch this one. If Welter\u2019s homes get built anywhere near the low $200s, they will not sit. New construction at that price in Lake County has a waiting list written all over it.</p>",
      "<p>The actionable part: if you want in on something like this, get pre-approved now. When projects like this break ground, the early buyers always get the best lots and the best prices. The people who wait are the ones choosing from what\u2019s left.</p>",
      SIGNOFF
    ]
  },
  "article-12": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Your Assessment Went Up. Your Tax Bill Might Not Have To.",
    body: [
      "<p>Every spring and fall, I get the same call from a homeowner in Highland or Munster or Griffith: \u201cMatt, the county says my house is worth fifteen percent more than last year. Am I about to get crushed on taxes?\u201d</p>",
      "<p>Fair question. Let me walk through how this actually works in Lake County, because the system is confusing on purpose and most people never get the full picture.</p>",
      "<p>First, the guardrail. Indiana\u2019s constitution caps your property tax bill: 1% of assessed value for your primary residence, 2% for other residential property like rentals, 3% for commercial. So on a $250,000 assessed home you live in, your bill can\u2019t exceed $2,500 before deductions \u2014 and deductions like the homestead standard ($48,000 off assessed value) and the supplemental homestead deduction push it lower.</p>",
      "<p>Second, the part nobody explains. Your tax bill isn\u2019t just your assessment times a rate. It\u2019s your share of what your local taxing units \u2014 schools, the city or town, the county, the library, the township \u2014 decided to spend. When every home\u2019s assessed value rises 15% together, those units can lower the tax rate and still collect the same or more. That\u2019s why your bill can climb even in a year the rate \u201cwent down.\u201d The rate is not the story. The budgets are.</p>",
      "<p>Third \u2014 and this is the actionable part \u2014 you can fight the assessment itself. If the county says your house is worth $280,000 but three comparable homes on your street sold for $240,000 to $250,000 this year, that\u2019s an appeal. You file Form 130 with the Lake County Assessor\u2019s office, and you generally have 45 days from the date on your assessment notice. Bring the comps. Be specific. The people who show up with real comparable sales do far better than the people who just show up angry.</p>",
      "<p>A few things I\u2019d tell you if we were sitting at my kitchen table:</p>",
      "<p>Don\u2019t confuse assessed value with market value. The county\u2019s number is a mass-appraisal estimate, not what a buyer would pay. It\u2019s often high after a hot market year because the data lags.</p>",
      "<p>Check your deductions. The homestead deduction isn\u2019t automatic in every situation \u2014 if you bought recently and never filed, you might be leaving money on the table. One form, filed once, saves you every year.</p>",
      "<p>And if you\u2019re buying: always look at the tax history, not just the current bill. A house with a low bill because the seller is 80 and gets every exemption might reassess hard once you buy it. I pull tax records on every home I show my buyers, because a $200-a-month surprise in escrow kills more deals than a bad inspection.</p>",
      "<p>Here\u2019s my takeaway: the assessment notice is not a bill, and it\u2019s not final. Read it, compare it to actual sales near you, and if the number\u2019s wrong, appeal it. Forty-five days goes fast.</p>",
      SIGNOFF
    ]
  },
  "article-13": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "The October Checklist That Saves NWI Homeowners Thousands",
    body: [
      "<p>Every October, I have the same conversation with homeowners in Highland, Munster, and Griffith. It goes like this: \u201cMatt, should I really bother with all that fall maintenance stuff?\u201d And every January, somebody calls me about a burst pipe or a dead furnace and I think \u2014 yeah. Yeah, you should\u2019ve bothered.</p>",
      "<p>Here\u2019s the truth about Northwest Indiana winters: the most expensive repairs are almost always the preventable ones. A $100 furnace tune-up in October beats a $400 emergency service call at midnight in January. Draining a hose bib takes ten minutes; a burst pipe in a crawl space costs thousands plus your insurance deductible.</p>",
      "<p>So here\u2019s my actual checklist. Not the Pinterest version \u2014 the version that matters here.</p>",
      "<p><strong>Clean your gutters.</strong> Our freeze-thaw cycles are brutal. Clogged gutters fill with ice, the ice backs up under your shingles, and water finds its way inside. Ice dams are one of the most common winter damage claims in Lake County. Ladder, gloves, an hour \u2014 done.</p>",
      "<p><strong>Service the furnace.</strong> If your furnace is more than a few years old and hasn\u2019t been looked at since last winter, get a tech out now. They\u2019ll catch the cracked heat exchanger or dying ignitor before it fails on the coldest night of the year. The good HVAC companies in NWI book up fast in October \u2014 call this week.</p>",
      "<p><strong>Shut off and drain exterior hose bibs.</strong> This is the big one. Every winter I hear about burst pipes, and nine times out of ten it\u2019s an outside faucet that never got shut off. Turn off the interior valve, open the outside spigot, let it drain. Ten minutes. Do it this weekend.</p>",
      "<p><strong>Check your weatherstripping.</strong> Close your front door and look for daylight around the edges. If you see it, your heat is going straight outside and your furnace is working overtime. A $15 roll of weatherstripping from the hardware store fixes it.</p>",
      "<p><strong>Test the sump pump.</strong> Pour a bucket of water into the pit. If the pump doesn\u2019t kick on, you want to know now \u2014 not during the March thaw when your basement\u2019s filling up. If you don\u2019t have a battery backup and your power goes out in a storm, that\u2019s the upgrade worth making.</p>",
      "<p><strong>Replace smoke and CO detector batteries.</strong> Heating season is carbon monoxide season. If your detectors are more than ten years old, replace the whole unit, not just the battery.</p>",
      "<p>None of this is exciting. That\u2019s the point \u2014 boring October maintenance is what keeps January from being a disaster. Take a Saturday, work through the list, and go into winter knowing your house is ready.</p>",
      SIGNOFF
    ]
  },
  "article-14": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "5 Questions to Ask at Every Open House in Northwest Indiana",
    body: [
      "<p>Most people tour an open house like tourists. They drift room to room, admire the staging, and leave knowing nothing. The buyers who win? They interrogate the house.</p>",
      "<p>Here are the five questions I want every buyer asking \u2014 because the answers tell you more than the listing ever will.</p>",
      "<p><strong>1. \u201cWhy are they selling?\u201d</strong></p>",
      "<p>Job relocation and divorce are neutral \u2014 life happens. But \u201cwe\u2019ve just decided it\u2019s time\u201d after four months on the market is not neutral. A motivated seller with a timeline is a negotiating opportunity. A seller testing the market at an aspirational price is a waiting game. You want to know which one you\u2019re dealing with before you write the offer.</p>",
      "<p><strong>2. \u201cHow old are the roof, furnace, and water heater?\u201d</strong></p>",
      "<p>These are the big-ticket three, and in Northwest Indiana\u2019s housing stock \u2014 a lot of 1950s\u20131970s ranches and bungalows \u2014 they matter enormously. A 22-year-old roof isn\u2019t a dealbreaker. It\u2019s a negotiating chip. A 25-year-old furnace limping into October is a $5,000 surprise waiting for January. Get the ages, then price the replacements into your offer.</p>",
      "<p><strong>3. \u201cHas there ever been water in the basement?\u201d</strong></p>",
      "<p>Ask it exactly like that, and watch the reaction \u2014 not just the answer. Then verify against the seller\u2019s disclosure, which Indiana requires in writing. Our high water table and spring thaws make basements the #1 surprise in NWI transactions. Fresh paint on one basement wall? That\u2019s a follow-up question, not a coincidence.</p>",
      "<p><strong>4. \u201cWhat are the property taxes \u2014 and have they been reassessed lately?\u201d</strong></p>",
      "<p>Lake County reassessments can swing your monthly payment by hundreds of dollars. A house that looks affordable at the listing price can become unaffordable once the tax bill catches up to the sale price. Always run the numbers on the <em>future</em> tax bill, not just the current one.</p>",
      "<p><strong>5. \u201cWhat\u2019s the neighborhood like at night?\u201d</strong></p>",
      "<p>The street at 2 PM on a Sunday tells you nothing. Drive by on a Friday evening. Are people out? Is it quiet? Ten minutes of evening reconnaissance beats a hundred listing photos.</p>",
      "<p><strong>My bonus habit:</strong> open every window and every closet. Windows painted shut, closets that smell like mildew \u2014 the house tells on itself if you let it.</p>",
      "<p>None of these questions is rude. They\u2019re due diligence. The listing agent expects them from serious buyers, and the answers separate the houses worth pursuing from the ones worth walking away from.</p>",
      "<p>Touring this fall? Bring the list. And if you want someone asking the hard questions with you, that\u2019s literally what I\u2019m here for.</p>",
      SIGNOFF
    ]
  },
  "article-15": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "The 3 AM Spiral Every Homebuyer Has (and What I Tell Them at 8 AM)",
    body: [
      "<p>Every buyer I\u2019ve ever worked with has had the 3 AM spiral.</p>",
      "<p>It goes like this. You tour the house on Saturday. You love the kitchen, the yard\u2019s big enough, the price works. You write the offer Sunday and feel great at dinner. Then 3 AM Monday you\u2019re staring at the ceiling doing math you already did twice.</p>",
      "<p>Did we offer too much? What if the inspector missed something? What are the neighbors like \u2014 really like? What if the furnace quits in January and we\u2019re eating the cost in February?</p>",
      "<p>I\u2019ve watched this happen with first-time buyers in Hammond and with move-up buyers in Munster who\u2019ve done this three times before. Experience doesn\u2019t exempt you. Buying a house is the biggest check most of us ever write, and your brain is going to audit it at the worst possible hour.</p>",
      "<p>So here\u2019s what I tell every buyer at 8 AM, and I\u2019m telling you now:</p>",
      "<p><strong>Trust the awake version of you.</strong> You ran the monthly payment numbers in daylight, with coffee, thinking clearly. The 3 AM version of you has no new information \u2014 just less sleep. The math didn\u2019t change overnight.</p>",
      "<p><strong>That\u2019s what the inspection is for.</strong> That specific fear \u2014 what if something\u2019s wrong with the house \u2014 has a specific answer: a licensed inspector is going to walk the roof, the basement, the electrical panel, and the furnace and hand you a report. You\u2019re not buying on faith. You\u2019re buying with a professional\u2019s eyes on it.</p>",
      "<p><strong>Go see the street at night.</strong> Listing photos are taken at golden hour on the prettiest day of the year. Drive by on a Tuesday evening. Are people out walking dogs? Is it quiet? Is the street lit? Ten minutes of real life tells you more than forty photos.</p>",
      "<p>And here\u2019s the part nobody says: nobody feels 100% sure. Not the first-timers, not the investors, not me when I bought my place. The buyers who do well aren\u2019t the confident ones. They\u2019re the prepared ones \u2014 pre-approved, inspected, eyes open.</p>",
      "<p>If you\u2019re in the spiral right now, here\u2019s my number: (219) 356-6565. Talking it through for fifteen minutes beats staring at the ceiling until sunrise. That\u2019s not a sales pitch. It\u2019s just the fastest way I\u2019ve found to get you back to sleep.</p>",
      SIGNOFF
    ]
  },
  "article-16": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "That House That's Been Sitting Since July Just Cut Its Price \u2014 Here's What That Actually Means",
    body: [
      "<p>You\u2019ve seen that house.</p>",
      "<p>It\u2019s been sitting since July. You drove past it in August, then again in September, and now \u2014 finally \u2014 the price dropped. Maybe $10,000. Maybe $20,000.</p>",
      "<p>And your first thought was probably one of two things: \u201cSomething must be wrong with it,\u201d or \u201cTime to lowball them.\u201d</p>",
      "<p>I\u2019ve watched buyers make both mistakes. Both leave money on the table.</p>",
      "<p>Here\u2019s what a price cut usually means: the seller priced the house for June, and the market answered. That\u2019s it. Not a haunted basement. Not a cracked foundation. A seller who aimed too high and just got the message.</p>",
      "<p>And that\u2019s exactly where the good deals live.</p>",
      "<p>If you\u2019re a buyer looking at a house like that, here\u2019s how I want you to read it.</p>",
      "<p><strong>First, look at the days on market and the size of the cut.</strong> A small cut after 30 days is a nudge \u2014 the seller is testing the water. A big cut after 90 days is a seller who\u2019s ready to talk. Those are very different conversations.</p>",
      "<p><strong>Second, don\u2019t punish the seller for the old price.</strong> The July number is gone. Your offer should be based on what the house is worth today \u2014 what similar homes in Highland, Munster, or Griffith actually sold for lately, not what someone hoped for three months ago.</p>",
      "<p><strong>Third, check the stuff that actually matters</strong> before you assume the cut is hiding something. Roof, furnace, basement. Get the inspection. A price cut is a pricing story until the inspection says otherwise \u2014 don\u2019t invent a horror story before you\u2019ve seen the report.</p>",
      "<p>Now the other side of it, because sellers need to hear this too.</p>",
      "<p>The market is not dead. In the last week alone, 210 homes went under contract across Northwest Indiana, with a median of just 24 days on market. Lake County\u2019s median sale price is still up from a year ago. Homes priced for today\u2019s market are moving.</p>",
      "<p>The ones sitting? They\u2019re the ones priced for last spring.</p>",
      "<p>I get it. You saw what your neighbor\u2019s house sold for in March. You remember the bidding wars. But the buyer pool changed \u2014 rates are over 7% now, the highest in a year and a half, and buyers are doing real math again. Pricing $20,000 high and cutting later doesn\u2019t get you the $20,000. It gets you 90 days of showings, a stale listing, and then the cut anyway \u2014 except now every buyer in town knows you\u2019ve been sitting.</p>",
      "<p>Price it right the first week, and you get the buyers who are actually ready. Price it for nostalgia, and you get the price cut.</p>",
      "<p>So if there\u2019s a house on your street that\u2019s been sitting since summer and just cut its price \u2014 don\u2019t write it off, and don\u2019t get greedy. Read it for what it is: a seller who\u2019s ready to deal, and a house that might be the best value on the block right now.</p>",
      "<p>That\u2019s the kind of house my buyers end up happiest in. Not the one they won a bidding war for. The one they bought smart.</p>",
      SIGNOFF
    ]
  },
  "article-17": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Indiana Just Rewrote Your Property Tax Bill \u2014 Here\u2019s What It Actually Means for Your Wallet",
    body: [
      "<p>Those assessment notices landing in mailboxes? That was just the opening act.</p>",
      "<p>While everyone was staring at their assessed value, Indiana passed SEA 1 \u2014 a full rewrite of the property tax system. And what it does to your wallet is more complicated than \u201ctaxes went down.\u201d</p>",
      "<p>Here\u2019s the plain-English version.</p>",
      "<p>The state capped and cut property taxes, which means local governments collect less. How much less? Lake County is projected to lose about $33 million in property tax revenue next year, and $37 million the year after. That\u2019s not an abstract budget line \u2014 that\u2019s police, fire, roads, and schools.</p>",
      "<p>Cedar Lake just showed everyone what that looks like up close. At their October 6 budget hearing, town officials said they\u2019re dipping into cash reserves to cover the shortfall from SEA 1. The town\u2019s tax levy is dropping, the growth funding they used for public safety is gone, and they\u2019re openly talking about a local income tax to fill the gap.</p>",
      "<p>Gary\u2019s controller put a number on it too: roughly $16 million in lost property tax relief starting in 2029.</p>",
      "<p>So here\u2019s the tradeoff nobody\u2019s explaining clearly. Yes, your property tax bill might go down. But the same law lets counties raise the local income tax cap from 2.5% to 2.9% starting in 2027 to make up what they lost. Your property tax drops and your paycheck shrinks. Same wallet, different pocket.</p>",
      "<p>I\u2019m not writing this to tell you whether the law is good or bad. I\u2019m writing it because \u201cmy property taxes went down\u201d is not the whole story, and anyone making money decisions on half the story gets burned.</p>",
      "<p>If you\u2019re buying right now, run your affordability on both taxes \u2014 not just the property tax line on the listing sheet. If you already own, watch what your town does next. The towns that handle this well will protect services without reaching deeper into your paycheck. The ones that don\u2019t will do both: cut services AND raise the income tax.</p>",
      "<p>One thing I\u2019ll be watching: which Lake County towns move first on the income tax. That decision will tell you everything about how your total tax bill looks in 2027.</p>",
      SIGNOFF
    ]
  },
  "article-18": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Your Town Just Bet Millions on Itself \u2014 Here\u2019s What That Means for Your House",
    body: [
      "<p>Hobart just made a bet. A $6.6 million one.</p>",
      "<p>The park board approved a not-to-exceed $6.6 million bond issue to redo Festival Park \u2014 the 14-acre park on Lake George with the bandshell and the community center. They handed the project to an Indianapolis development firm, and the improvements should be in place by next fall.</p>",
      "<p>Then there\u2019s the Brickie Bowl. Eighty-six years old. Hobart\u2019s upgrading the turf, redoing the electricity, maybe adding pickleball courts. The mayor wants it done by next fall too.</p>",
      "<p>And Gary\u2019s airport just secured a $10 million federal grant for a new control tower to replace the one that\u2019s been running since 1972. About 115 skilled trade workers will build it. Done by late 2027.</p>",
      "<p>Here\u2019s why I\u2019m writing about this on a real estate blog: money like this doesn\u2019t just show up. Towns spend it where they see a future.</p>",
      "<p>Think about it. Two identical houses in Hobart, same price. One sits two blocks from a park the town just poured $6.6 million into. The other is nowhere near anything improving. Which one are you picking? Which one is your buyer picking five years from now when you sell?</p>",
      "<p>I\u2019ve watched this pattern for years. Towns that invest in themselves pull buyers in. Parks get busier. Businesses follow. The neighborhood feels like it\u2019s going somewhere. And \u201cgoing somewhere\u201d is exactly what supports home values.</p>",
      "<p>The reverse is true too. A town that\u2019s not spending anything, not fixing anything, not planning anything \u2014 that\u2019s a town telling you something.</p>",
      "<p>So here\u2019s my takeaway, and it\u2019s simple: when you\u2019re shopping for a house, drive the town, not just the block. Look for the construction fences. The new playground equipment. The projects with a timeline. That\u2019s where the town\u2019s money is going, and money is the most honest signal there is.</p>",
      "<p>I\u2019m keeping an eye on Hobart. If they finish by next fall like the mayor wants, that\u2019s a neighborhood worth watching.</p>",
      SIGNOFF
    ]
  },
  "article-19": {
    tag: "Investors",
    color: "#8E44AD",
    title: "Your Next Renter Might Not Be Real",
    body: [
      "<p>AI is now faking rental applications.</p>",
      "<p>Landlords are seeing pay stubs that look perfect, employer letters on real-looking letterhead, even IDs \u2014 all generated. The Indianapolis Business Journal just flagged it: applicants using AI to create false identities and fabricated documents to secure housing.</p>",
      "<p>Here\u2019s the thing. I talk to small landlords all the time around Hammond, Highland, East Chicago \u2014 folks renting out a house or a duplex \u2014 and most of them are still screening like it\u2019s 2015. One phone call to the number on the application. A glance at the pay stub. Good enough.</p>",
      "<p>It\u2019s not good enough anymore.</p>",
      "<p>Here\u2019s what I\u2019d actually do before handing over keys:</p>",
      "<p>Call the employer yourself. Not the number printed on the pay stub \u2014 look the business up independently and call that number. If the \u201cmanager\u201d answers on the first ring at 9 PM and can\u2019t tell you the company\u2019s address, you have your answer.</p>",
      "<p>Run your own screening. Background and credit through your own service, every single time. Never accept a report the applicant hands you \u2014 that\u2019s the easiest thing in the world to fake now.</p>",
      "<p>Meet them. AI can fake paper all day long. It\u2019s much worse at faking a person across a kitchen table. Trust the in-person read.</p>",
      "<p>Verify money with the bank, not a screenshot. A two-minute call to the bank\u2019s listed number beats a perfect PDF every time.</p>",
      "<p>I know this sounds paranoid. But run the math: one bad tenant, one eviction \u2014 in Indiana that process drags on for months and can wipe out a full year of rent. A vacant month stings. A bad tenant ruins your year.</p>",
      "<p>The tools changed. The screening has to change with them.</p>",
      SIGNOFF
    ]
  },
  "article-20": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "What I'd tell my neighbor about Dyer's $243 million transit project",
    body: [
      "<p>Dyer just landed one of the biggest development announcements the Region has seen in a while. The Northwest Indiana Regional Development Authority backed a $243 million project in Dyer\u2019s Transit Development District \u2014 a 70-acre development called Central Park Commons, sitting right next to the new Munster/Dyer South Shore station.</p>",
      "<p>Here\u2019s what\u2019s actually going in: 363 two- and three-story townhomes, 199 senior housing units (independent living, assisted living, and memory care), a grocery store, a fitness center, a Hilton hotel, plus shops and restaurants. All told, more than 1.2 million square feet of residential and commercial space.</p>",
      "<p>I\u2019ll say what I always say when one of these lands: the train redraws the map. Hammond already pulled a $30 million station-area project, and Michigan City landed a $103 million one. The West Lake Corridor is the engine behind all of it \u2014 eight miles of new South Shore track running from Hammond down to Dyer, with four new stations: Hammond Gateway, South Hammond, Munster Ridge Road, and Munster/Dyer Main Street.</p>",
      "<p>This is the pattern I\u2019ve watched play out for years. When money like this lands next to a station, the surrounding towns don\u2019t sit still. Dyer, Munster, Schererville \u2014 demand shifts, builders follow, and home values in the corridor feel it over time. I\u2019m not telling you values double overnight. I\u2019d stake my reputation on this though: the next five years look very different for south Lake County than the last five did.</p>",
      "<p>So here\u2019s my takeaway if you\u2019re thinking about buying or selling in south Lake County in the next year or two: drive the corridor. See where the stations are going and what\u2019s going up around them. Then talk to me before you fall in love with a house \u2014 timing around projects like this matters, and I\u2019d rather you buy with the full picture than find out later.</p>",
      SIGNOFF
    ]
  },
  "article-21": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "Downtown Gary Is Finally Tearing It All Down \u2014 Here\u2019s What I\u2019m Watching",
    body: [
      "<p>Downtown Gary is having its demolition week.</p>",
      "<p>Not one building. Four major ones, all at once. The Genesis Convention Center on Adams Street. The old Gordon\u2019s Department Store on Broadway. City Methodist Church on Washington Street. St. Mary\u2019s Mercy Hospital on Tyler Street. Crews with excavators, water spray for dust, road closures on Adams and Washington \u2014 the whole thing is real and happening now.</p>",
      "<p>The city of Gary, the Northwest Indiana Regional Development Authority, and McDonagh Demolition are running it as one coordinated push. Mayor Eddie Melton put it plainly: \u201cwe are protecting downtown and public safety, and making room for new housing, local businesses, and modern civic spaces.\u201d</p>",
      "<p>That\u2019s the part worth paying attention to \u2014 what\u2019s going on the cleared land. New housing. Retail. A civic plaza. A public safety facility. And an upgraded Gary Metro Center, the downtown transit hub.</p>",
      "<p>Zoom out and the scale gets serious. This sits inside an $80 million blight-elimination campaign targeting roughly 7,000 abandoned structures across the city. The Wall Street Journal called it Gary betting millions on itself, and honestly that\u2019s exactly what it looks like.</p>",
      "<p>I\u2019ve worked the Region long enough to know how this usually goes. A teardown nobody believes in is just a hole in the ground. But a coordinated teardown with funded plans behind it \u2014 that\u2019s how a downtown starts turning. And when a downtown turns, the neighborhoods around it don\u2019t wait for permission. Investors are already active in Hammond and East Chicago. The blocks near Broadway and the Metro Center move first.</p>",
      "<p>My takeaway, and it\u2019s the same advice I\u2019d give a neighbor: don\u2019t sleep on this. If you\u2019ve been curious about NWI investment \u2014 or you\u2019re a buyer who\u2019s been priced toward the edges \u2014 watch what\u2019s happening downtown over the next year. The cheapest time to be near a turnaround is while the bulldozers are still running.</p>",
      SIGNOFF
    ]
  },
  "article-22": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "Downtown Hammond Just Greenlit 150 New Homes — Here’s What It Means for Your House",
    body: [
      "<p>Something big is happening in downtown Hammond.</p>",
      "<p>Mayor Tom McDermott announced the city approved a 150-unit downtown housing development. The official announcement is still coming — the council signed off about a week before he said anything publicly — but the project is real and moving.</p>",
      "<p>That’s not all. There’s an active request for proposals for transit-oriented development around the Gateway Station on the South Shore Line. Put the two together and you’re looking at roughly 200 new downtown housing units in the pipeline — about 50 already announced, and 150 more on the way.</p>",
      "<p>Here’s the part I respect: the mayor said the city will “spike” any proposal that doesn’t meet expectations. Translation: no cutting corners, no mediocre development. Cities don’t always hold that line, and as someone who watches this market every day, I take it as a sign Hammond is serious about getting downtown right.</p>",
      "<p>So what does this mean for your house?</p>",
      "<p>If you own in Hammond, Hessville, or Robertsdale, pay attention. New downtown housing brings people. People bring foot traffic. Foot traffic brings retail, restaurants, and services. And real transit investment at the Gateway Station turns Hammond into a genuine commuter town — the kind of place where buyers pay a premium to live within walking distance of the train.</p>",
      "<p>I’ve seen this pattern before. When a downtown starts filling in with housing and transit, the surrounding blocks move first. Not overnight, and not everywhere equally — but the blocks closest to downtown and the station see the strongest demand. That’s how a city’s tax base and its home values climb together.</p>",
      "<p>Timing matters, too. This news is still under the radar — the big announcement hasn’t dropped yet. The cheapest time to be near a turnaround is before everyone knows it’s happening. Last week’s Gary teardown story was the same lesson from a different angle.</p>",
      "<p>My takeaway, and it’s the same advice I’d give a neighbor over the fence: if you’ve been thinking about buying in Hammond, start watching now. And if you’ve been thinking about selling, this is the kind of news that changes your timeline. I’d rather own in a neighborhood with momentum behind it than in front of it.</p>",
      SIGNOFF
    ]
  },
  "article-23": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Halloween Night Is the Best Free Neighborhood Tour in Northwest Indiana",
    body: [
      "<p>Halloween is 10 days away, and I’ll say something that might sound strange coming from a Realtor: if you’re thinking about buying a home anywhere in Northwest Indiana, Halloween night is the most useful evening of your whole search.</p>",
      "<p>Here’s why. A listing can tell you square footage and school districts. It cannot tell you whether the neighbors know each other. Halloween can. The streets where every porch light is on, where people decorate, where parents are standing in driveways talking — that’s not seasonal. That’s a block that takes care of itself the other 364 days too. Drive it on October 31 and you’ll know in ten minutes whether you’d want to live there.</p>",
      "<p>First, the basics. Trick-or-treat is Saturday, October 31. Highland runs 5 to 7. Schererville 5 to 7. Dyer goes longest, 4 to 8. Cedar Lake and Lowell are 4 to 7, and Winfield is 5 to 7.</p>",
      "<p>Now the fun stuff. Downtown Highland is doing a Haunted Restaurant Crawl on Tuesday, October 27, starting at 4 p.m., with a Trunk or Treat for the kids lining Highway Avenue that same evening. Zandstra’s Farm and Greenhouse on Kennedy Avenue brings back Homegrown Hoosier Haunts October 29 through 31 — an outdoor walk-through where local actors bring the Region’s creepy tales to life, with shows at 7 and 7:30. And if you want the heavyweight displays, make the drive to Lakes of the Four Seasons: there’s a walk-in pirate ship on Greenville Drive, a full walk-through haunt on Walnut Hill Circle, and a headless horseman setup on East Lake Shore Drive that’s best seen after dark.</p>",
      "<p>Downtown Valparaiso gets an early start, too — businesses hand out candy Friday, October 23 from 4 to 6, with a family movie in Central Park Plaza after.</p>",
      "<p>My takeaway, and it’s the same advice I’d give my own family: pick two or three neighborhoods you’re serious about and just drive them on Halloween night. Watch where the crowds gather. Notice which streets feel alive and which ones are dark by 6:30. That feeling is data — the kind no app will ever give you.</p>",
      "<p>And if you’re the one handing out candy this year, porch light on. You’re part of why somebody falls in love with your street.</p>",
      SIGNOFF
    ]
  },
  "article-24": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "Big Tech Is Moving to Northwest Indiana — Here's What It Means for Your Home",
    body: [
      "<p>When I first heard Microsoft was building a data center in La Porte, my reaction was simple: jobs. My second reaction: all those people are going to need a place to live.</p>",
      "<p>That just got a lot more real. Last week, Microsoft signed a 20-year power agreement with NiSource to run its data center campus in La Porte — power flowing in 2028, backed by about 1,100 megawatts of new generation. Microsoft’s original plan put the investment at $1 billion, spread across roughly 489 acres at Radius Industrial Park. Six data centers and a substation. This isn’t some back-office warehouse.</p>",
      "<p>And La Porte isn’t alone. Wylie Capital just got preliminary approval for a $600 million data center campus in Merrillville — up to six buildings around Broadway, 93rd Avenue and Georgia Street. Amazon’s name keeps surfacing in Portage. Province Group has a $500 million proposal on the table in Merrillville too, and Hobart’s plan commission already green-lit one from an unnamed developer.</p>",
      "<p>So what does this have to do with housing? Everything, if you follow the pattern. The construction phase brings hundreds of workers renting locally. Then the permanent jobs land — network engineers, IT staff, support people earning six figures — and those are the folks who buy homes, settle kids into schools, and put down roots. Merrillville’s own council president said it out loud: the town’s Liberty Estates development is 1,000 new housing units, and they need people to move in and buy them.</p>",
      "<p>If you own a home in La Porte, Merrillville, Hobart, or Portage, more demand is never bad news. It doesn’t guarantee prices jump overnight — but a wave of well-paid buyers moving into a market tends to push starter homes and rentals first, then everything else.</p>",
      "<p>If you’re a buyer, pay attention to neighborhoods near these corridors now, before the demand wave shows up. The people who buy ahead of the crowd usually do better than the ones who wait until every listing has five offers.</p>",
      "<p>One question I keep hearing: would I buy right next to a data center? My honest answer — it depends on the house and the price. But these are quiet, fenced, modern buildings. No smokestacks. No freight trains running through your backyard. I’d take a data center next door over a vacant lot any day.</p>",
      "<p>The takeaway is this: Northwest Indiana is getting noticed by the biggest companies on earth. If you’ve been sitting on the fence about buying here, this is the kind of news that pushes home values up over the next few years — not down.</p>",
      "<p>Thinking about buying near La Porte, Merrillville, or Hobart before the crowd shows up? Call or text me: (219) 356-6565.</p>",
      SIGNOFF
    ]
  },
  "article-25": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "What $250K Actually Buys You: Highland vs. Hammond vs. Crown Point",
    body: [
      "<p>Here’s a question I get all the time: “Matt, what’s my budget actually worth around here?” So this week I did the experiment for real. I took a $250K budget — no games, no “starting at” fine print — and shopped it in three towns I work in every week: Highland, Hammond, and Crown Point.</p>",
      "<p>Same money. Three very different answers.</p>",
      "<p>Highland first, since I live here. Right now $250K in Highland buys something like the 3-bed, 1.5-bath 1½-story on 81st St — $245,900, 2,165 square feet, remodeled kitchen, furnace and AC from 2021. That’s a lot of house for the money. There’s also a smaller 3-bed ranch on Hart Rd at $239,000. The catch? Highland’s median list price is around $294K, so homes at $250K are the value picks — they don’t sit. When one hits, you need to be ready.</p>",
      "<p>Hammond is where your dollar stretches the furthest. $250K there buys a fully renovated 3-bed, 2-bath on Truman St at $249,900 — granite counters, stainless appliances, four-season room. Or a brick 3-bed on 169th St for $244,900. If you want the most house for the money and you don’t care about a Highland or Crown Point zip code, Hammond wins, no contest.</p>",
      "<p>Crown Point is the interesting one. $250K there doesn’t get you the big single-family homes the town is known for — those run well above $300K. What it does get you is a 2-3 bed ranch in Liberty Park near the Downtown Square, or a 2015-built 2-bed, 1.5-bath townhome for the same money. Smaller footprint. But Crown Point keeps growing, the Square keeps filling up, and values there have a way of marching north.</p>",
      "<p>So what’s my take? If you want space, look at Hammond. If you want a balanced town with good schools and parks and you can move fast, Highland is quietly one of the best values in the Region right now. If you want long-term appreciation and you can live with less square footage, Crown Point.</p>",
      "<p>The bigger lesson: at $250K, the town you pick matters more than the house. Same budget, three different lives. Pick the life first, then find the house.</p>",
      "<p>Thinking about buying in Northwest Indiana? Call or text me: (219) 356-6565.</p>",
      SIGNOFF
    ]
  },
  "article-26": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "What I'd Tell My Neighbor About Winterizing Before the First Freeze",
    body: [
      "<p>Here’s the thing about late October in Northwest Indiana: you get a 70-degree Saturday, you start thinking winter is still a long way off, and then one cold night reminds you it isn’t. The first frost around here usually shows up in late October. The houses that get hurt are the ones nobody prepped.</p>",
      "<p>I see the same repairs every winter, and almost all of them were avoidable. So here’s my list — the stuff I’d tell my own neighbor to do this weekend.</p>",
      "<p>First, the furnace. Turn it on now, before you actually need it. Let it run for twenty minutes. If it smells like dust, that’s normal for the first run. If it sounds wrong or won’t kick on, that’s a service call you want to make this week, not in January when every HVAC tech in Lake County is booked solid. Swap the filter while you’re at it. It’s a five-dollar job that keeps the whole system breathing.</p>",
      "<p>Second, the outdoor faucets. This is the big one, especially in the older houses around Highland and Hammond. Shut off the interior valve, open the outside faucet to drain it, disconnect the hoses and coil them up in the garage. A burst hose bib doesn’t announce itself — you find out in spring when you turn the water back on and the basement wall is wet. I’ve seen it more than once.</p>",
      "<p>Third, the gutters. The leaves are coming down fast right now. If your gutters are full, water backs up, freezes, and you’ve got an ice dam pushing water under your shingles. A ladder, a pair of gloves, and an hour on a Saturday beats a roof leak in February.</p>",
      "<p>Fourth, the drafts. Walk the house on a windy evening and hold your hand near the doors and windows. If you feel cold air, weatherstripping or a tube of caulk fixes most of it. Your furnace will run less, your house will feel warmer, and your January gas bill will be smaller. That’s real money back in your pocket every single month.</p>",
      "<p>Two things people always forget: your outdoor AC unit — clear the leaves off it and cover the top, not the whole thing, so moisture can still escape. And if you have a sump pump, check the discharge line outside. If it’s clogged with leaves or frozen, the pump has nowhere to send the water.</p>",
      "<p>None of this is hard. None of it is expensive. It’s a Saturday morning, and it’s the difference between a house that shrugs off winter and a house that hands you a repair bill in January.</p>",
      "<p>Takeaway: do the furnace, the faucets, the gutters, and the drafts this weekend — before the first frost does the deciding for you.</p>",
      "<p>Thinking about buying or selling in Northwest Indiana? Call or text me: (219) 356-6565.</p>",
      SIGNOFF
    ]
  },
  "article-27": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "What I'd Tell a Veteran Neighbor About Buying a Home in NWI",
    body: [
      "<p>Veterans Day is two weeks away, and I'll be honest with you — this is the post I wish more people would read before they talk themselves out of buying a home.</p>",
      "<p>If you served, you probably have a homebuying benefit sitting there that you haven't used. It's called a VA loan, and it's the best mortgage deal out there. I don't say that lightly. Here's what it actually means in plain English.</p>",
      "<p>First: $0 down. Not 3%, not 5% — zero. On a typical brick ranch here in Highland or Hammond, that's tens of thousands of dollars you don't have to save before you can start looking. The thing that stops most first-time buyers — the down payment — just isn't in the way.</p>",
      "<p>Second: no monthly PMI. That's private mortgage insurance, the extra monthly charge most low-down-payment loans tack onto your payment until you build up 20% equity. With a VA loan, it doesn't exist. Not reduced, not temporary — it just isn't part of the loan. That's real money staying in your pocket every single month, for as long as you own the home.</p>",
      "<p>Now, the honest part: there is one fee to know about. It's called the funding fee, a one-time charge at closing — 2.15% of the loan for first-time use with no down payment. It can be rolled into the loan, so you don't have to bring extra cash to the table. And here's the part a lot of veterans don't know: if you receive VA disability compensation, the fee is waived entirely. Gone. On a $250,000 home, that's over $5,000 you don't pay.</p>",
      "<p>A few things worth knowing before you start. The home has to be your primary residence — it's not for investment properties. The VA appraisal looks at safety and soundness, so a house with a failing roof or exposed wiring will need fixes before closing. And the benefit is reusable: use it, sell down the road, and your entitlement can come back for the next home.</p>",
      "<p>Here's what I'd actually do if I were you. Get your Certificate of Eligibility — most VA-experienced lenders can pull it for you in minutes. Talk to a lender who does VA loans regularly, not one who does one a year. And then go look at houses in Highland, Munster, Hammond, Crown Point — wherever feels like home. You don't need 20% saved. You need a conversation.</p>",
      "<p>Takeaway: if you served, you already earned the best mortgage benefit available. Don't let a down payment myth keep you renting.</p>",
      "<p>Thinking about buying or selling in Northwest Indiana? Call or text me: (219) 356-6565.</p>",
      SIGNOFF
    ]
  },
  "article-28": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "What I'd tell my neighbor about house-hacking a duplex in Hammond",
    body: [
      "<p>I get asked a lot what I'd do if I were buying my first property in Northwest Indiana right now. My honest answer: I'd look hard at a duplex in Hammond or East Chicago, live in one side, and rent out the other.</p>",
      "<p>Here's why. Rent is not getting cheaper. Two-bedroom rentals in East Chicago are listing around $895–$1,000 a month right now. So if you own both sides of a duplex and one side brings in, say, $950 a month, that's $950 coming in against your mortgage every single month while you live in the other unit. You're not a landlord in some far-off town. You're right there, you know the place, and you can keep an eye on it.</p>",
      "<p>There's a quick gut-check investors use called the 1% rule: monthly rent should land near 1% of the purchase price. Run it on that example. If both sides rent near $950, that's $1,900 a month total, which points to a price near $190,000. That's not a promise — it's a filter. If the numbers are nowhere near that, you walk away. If they're close, you dig in: taxes, insurance, the roof, the furnace, the water heater. The unglamorous stuff is where house-hacks succeed or fall apart.</p>",
      "<p>And here's the part people skip: living next door to your tenant is a lifestyle choice, not just a money choice. You hear the other unit. You share a wall, a yard, sometimes a driveway. Some people love it — the tenant becomes a neighbor, not a stranger. Some people hate it. Be honest with yourself about which one you are before you buy, because no rent check is worth dreading your own front porch.</p>",
      "<p>A few things I'd check before making an offer on any duplex around here:</p>",
      "<p>First, can both units actually rent at the number you're counting on? Don't guess — look at what's actually listed in that neighborhood, not what a listing agent hopes for.</p>",
      "<p>Second, what's the condition of the side you won't live in? Tenants will live with a lot, but a bad roof or a failing furnace becomes your emergency, not theirs.</p>",
      "<p>Third, do the taxes and insurance still leave you ahead after repairs? Budget for the stuff that breaks. It always breaks.</p>",
      "<p>House-hacking isn't a shortcut to rich. It's a way to make your first home do double duty — a place to live and a first step toward owning more. In Hammond and East Chicago, where the entry prices are still within reach for a lot of first-time buyers, it's one of the most practical paths I know.</p>",
      "<p>If you're curious whether the numbers work on a specific duplex, that's exactly the conversation I like having. No pressure, just the math.</p>",
      "<p>Thinking about buying or selling in Northwest Indiana? Call or text me: (219) 356-6565.</p>",
      SIGNOFF
    ]
  },
  "article-29": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "Tour a house like a buyer, not a guest",
    body: [
      "<p>Most people walk through a house like guests at a dinner party. They admire the kitchen, peek in the living room, say something nice about the paint, and leave. Then they write an offer on a place they've barely looked at.</p>",
      "<p>Don't do that. Tour it like you might have to pay for everything you missed.</p>",
      "<p>Here's how I tell buyers to walk a house in Northwest Indiana — whether it's a brick ranch off Kennedy Avenue in Highland or a two-story in Munster:</p>",
      "<p>Open every closet. Not one. Every one. Closets tell you how people actually lived in the house, and whether there's anywhere to put your stuff.</p>",
      "<p>Run the taps. All of them, hot and cold. Flush the toilets. Weak water pressure and slow drains are small annoyances until they're your Saturday and your plumber's invoice.</p>",
      "<p>Look under the sinks. Water stains, warped wood, that musty smell — that's the house telling you something leaked. Believe it.</p>",
      "<p>Check the electrical panel. Is it labeled, or is every breaker a mystery? An old panel with fuses isn't a dealbreaker by itself, but you want to know what you're buying before the inspector tells you.</p>",
      "<p>Stand in the basement and listen. Seriously. Stand still for a minute. Do you hear water? A humming sump pump working overtime? Feel the walls. Dampness down there is a Northwest Indiana classic, and it's a lot cheaper to notice it now than after your boxes are in.</p>",
      "<p>Look at the windows, too. Open a couple. If they stick, or the locks don't catch, that's real life in January when the wind comes off the lake.</p>",
      "<p>Then leave — and come back at night. Drive the street after dark. See who's parked where, how loud it is, whether the streetlights actually work. A neighborhood at 2 p.m. on a Saturday and a neighborhood at 9 p.m. on a Tuesday are two different places. You want to meet both of them before you offer.</p>",
      "<p>None of this replaces a home inspection. The inspector is still going to find things you won't. But this walk-through does something an inspection can't: it stops you from falling in love with the pretty stuff before you've seen the boring stuff.</p>",
      "<p>The pretty stuff is paint and staging. The boring stuff is the roof, the furnace, the panel, the basement, the water. The boring stuff is what costs you money.</p>",
      "<p>So next time you tour, slow down. Take your time in the rooms nobody photographs. Ask the awkward questions. Open the thing you're not supposed to open. That's not rude. That's buying a house.</p>",
      "<p>If you want a second set of eyes on a tour around here, that's what I'm for. Bring me along — I'll open the closets with you.</p>",
      "<p>Thinking about buying or selling in Northwest Indiana? Call or text me: (219) 356-6565.</p>",
      SIGNOFF
    ]
  },
  "article-31": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "You Don't Have to Waive the Inspection to Win the House",
    body: [
      "<p>Here's a question I get from buyers in Northwest Indiana: should I waive the inspection to make my offer stronger?</p>",
      "<p>I get why people ask. When you love a house and you're afraid someone else will grab it, waiving the inspection feels like showing the seller you're serious.</p>",
      "<p>My answer is almost always no. Don't waive it. Make the rest of your offer so clean the seller says yes anyway.</p>",
      "<p>An inspection is the one look under the hood you get before the house is yours. And around here, that look matters. A brick ranch in Highland can look perfect from the curb and still have a roof at the end of its life. A two-story in Munster can have a furnace that's been limping along for years. A basement in Hammond can stay damp every time it rains hard, and you won't smell it on a sunny Saturday showing. None of that makes it a bad house. You just need to know what you're buying — and what it'll cost you in the first year.</p>",
      "<p>So how do you win without waiving? You give the seller certainty in every other part of the offer.</p>",
      "<p>First, shorten the inspection window. Instead of the usual ten days, offer five or seven, and mean it. Get your inspector booked the day the offer is accepted.</p>",
      "<p>Second, tell the seller what the inspection is for. Put it plainly: you'll only ask for repairs on the big stuff — roof, foundation, furnace, water coming in. The squeaky door, the loose handle, the scuffed paint? That's yours. You're not looking for reasons to renegotiate. You're looking for deal-breakers.</p>",
      "<p>Third, clean up everything else. A real pre-approval from a lender who actually checked your paperwork — not a quick online estimate. Proof you can cover your down payment. A closing date that works for the seller. If they need an extra two weeks to move, give it to them if you can. That flexibility is worth a lot to many sellers, and it costs you nothing but patience.</p>",
      "<p>I've seen buyers waive the inspection and win the house, then spend their first winter paying for a roof they didn't know was failing. I've also seen buyers keep the inspection, offer a five-day window, and win anyway — because the seller picked the offer that felt most certain to close, not the one that took the most risk.</p>",
      "<p>That's the real contest. Sellers don't pick the bravest offer. They pick the one they're most sure will close.</p>",
      "<p>Takeaway: keep the inspection, make it fast, limit it to the big stuff, and make the rest of your offer the easiest yes on the table.</p>",
      "<p>That's how you win the house and still sleep at night.</p>",
      SIGNOFF
    ]
  },
  "article-32": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "Moving from Illinois to Indiana? Here's What Actually Changes",
    body: [
      "<p>I talk to Chicago-area buyers every week who are eyeing Northwest Indiana, and they all ask me the same thing: what actually changes when you cross the state line?</p>",
      "<p>Here's the honest answer, from someone who shows houses on this side of the line every day.</p>",
      "<p>The money part comes first, because it's the part that usually tips the decision. Indiana caps a primary home's property tax at 1% of its gross assessed value. That's written into the state constitution — it's a ceiling, not a target. Illinois has nothing like it, and Cook County's effective rate runs close to 2%. So on the same-priced house, you can be looking at a meaningfully smaller tax bill every single year you own it. That's real money back in your pocket, month after month.</p>",
      "<p>But the tax bill isn't the whole story, and I won't pretend it is. Your commute changes. If you're used to hopping on the expressway from the south suburbs, you'll want to actually drive your new route at rush hour before you buy — the Borman and I-94 don't care about your Zillow estimate. Same for the South Shore Line if you're a train person. A house that looks perfect on a Saturday open house can feel very different at 7 a.m. on a Tuesday.</p>",
      "<p>Your schools change, too, and that's where I tell people to slow down. Lake Central, Munster, Highland, Crown Point — these are different districts with different feels, and the right one depends on your kids, not a ranking list. Drive the neighborhoods. Walk them in the evening. See who's out, what's quiet, what feels like home.</p>",
      "<p>Then there's the paperwork, and this is the part people forget until it costs them. New plates and registration. A new Indiana license. And once you close, file for Indiana's homestead deduction — that's how you actually get the tax break, and it doesn't happen automatically. Put it on the list for closing week, not “someday.”</p>",
      "<p>One more thing nobody tells you: the pace is different here, and I mean that as a compliment. People wave. Neighbors talk over fences. In Highland, where I'm based, you can still find a solid brick ranch on a quiet street without paying a premium for the privilege of a yard.</p>",
      "<p>So here's my takeaway, plain as I can say it: don't move for the tax bill alone. Move because the house, the commute, and the town all fit — and let the lower tax bill be the bonus that makes the whole thing work better.</p>",
      "<p>If you're thinking about the jump, call me. I'll drive the neighborhoods with you and tell you straight what I'd tell my own neighbor.</p>",
      SIGNOFF
    ]
  },
  "article-33": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "Condo or House? What I'd Tell a First-Time Buyer in Northwest Indiana",
    body: [
      "<p>If you're buying your first place in Northwest Indiana, sooner or later you hit the same fork in the road: a condo, or a single-family house?</p>",
      "<p>I get this question constantly, and here's the thing — there's no right answer. There's a right answer for you, and it depends on how you actually live your life.</p>",
      "<p>Let's start with the condo. The biggest draw is simple: it usually costs less to get into, and it asks less of you once you own it. No lawn to mow. No roof to replace. No gutters to clean in November when you'd rather be anywhere else. The association handles the outside, and you handle your own four walls. If you work long hours, travel a lot, or just don't want your weekends eaten by yard work, that is a real quality-of-life win — not a compromise.</p>",
      "<p>The trade-offs are real, too, and I won't gloss over them. There's a monthly HOA fee, and it goes up over time. There are rules about what you can change, who can live there, sometimes even what color your door can be. And you share walls. If your neighbor's idea of a good Saturday morning is power tools at 7 a.m., that's your Saturday morning, too.</p>",
      "<p>Now the house. A single-family place costs more up front, and nobody's coming to mow your lawn for you. But what you get is space — your own yard, your own garage, your own decisions. Want a garden? Plant one. Want a dog that needs room to run? There's the yard. Want to paint the front door bright red on a Tuesday? Nobody's stopping you.</p>",
      "<p>And here's something I tell my first-time buyers all the time: in towns like Highland, Munster, and Crown Point, a solid starter ranch is one of the steadiest buys in Northwest Indiana. These aren't flashy houses. They're brick, they're well-built, and they've been holding their value for decades because people always want them. If you can stretch to one without maxing out your budget, it's hard to go wrong.</p>",
      "<p>So how do you actually decide? I give my buyers three questions.</p>",
      "<p>One: what does your week look like? If you're gone 50 hours a week and home mostly to sleep, a condo's low upkeep is worth more than a yard you'll never use.</p>",
      "<p>Two: what's your real monthly number? Not the mortgage — the mortgage plus taxes, insurance, and the HOA fee. A condo with a $350 HOA fee and a house with no fee can end up in the same place. Run the full number before you fall in love with either one.</p>",
      "<p>Three: where are you in five years? A condo is a great first step, but if a family and a dog are in the near future, you might outgrow it fast — and moving again in three years eats into everything you saved.</p>",
      "<p>Here's my takeaway, plain as I can say it: buy the life you actually live, not the one you think you should want. The cheapest payment in the world isn't a bargain if you resent the place a year later. And the biggest yard in Lake County isn't worth it if you're never home to enjoy it.</p>",
      "<p>If you're weighing this right now, call me. We'll walk through both kinds of places, run the real numbers, and figure out which one actually fits your life.</p>",
      SIGNOFF
    ]
  },
  "article-34": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "New Build vs. Existing in NWI: What I'd Actually Compare Before You Choose",
    body: [
      "<p>New build or existing home? I get asked this almost every week, and I get why. Drive through Crown Point or St. John and the new subdivisions look perfect — fresh paint, clean sidewalks, nobody else's problems. Then you tour a brick ranch in Highland or Munster with a big yard and real trees, and that feels like home too.</p>",
      "<p>Here's how I actually talk buyers through it.</p>",
      "<p>A new build buys you newness. New roof, new furnace, new water heater, and a builder warranty behind it all. Right now there's another reason to look: builders are dealing. A national builder survey from September had two-thirds of builders offering incentives, and nearly four in ten cutting prices, by about 6% on average. If you've been priced out of new construction before, this is the moment to at least run the numbers.</p>",
      "<p>But new costs more, and the state numbers back that up. The Indiana Association of REALTORS® put the median new single-family home at $380,000 in 2025, against $275,000 for all Indiana homes sold in the first half of 2026 — and $277,000 here in Northwest Indiana. Part of that gap is size and finishes, part of it is just newness. And the price on the model home sign is rarely the price you end up at. Upgrades add up fast, and so do HOA dues in a brand-new subdivision. Ask for the all-in monthly number before you get attached.</p>",
      "<p>An existing home buys you a neighborhood you can see. The trees are grown. The neighbors are real people, not a rendering. You can look up the actual tax bill instead of guessing at one. And you usually get more house for the money, plus room to negotiate — a seller with a roof that's ten years old knows it, and that shows up in the price.</p>",
      "<p>What you give up is certainty. That furnace might have five good years left or five bad months. The roof might be fine or it might be your first big check after closing. That's why I push my buyers to get a real inspection and real quotes, not just a guess. A $12,000 roof you know about is a negotiating point. A $12,000 roof you find out about in February is a problem.</p>",
      "<p>So here's my takeaway, and it's the same one I give in person: don't compare sticker prices. Compare what each house costs you to own. Take the new build's price plus upgrades, HOA, and taxes, and put it next to the existing home's price plus the roof, furnace, and updates it actually needs. Whichever number is lower — and whichever house fits the life you live — that's your answer.</p>",
      "<p>Still torn? Call me and tell me the two houses you're looking at. I'll run the comparison with you, straight, no sales pitch.</p>",
      SIGNOFF
    ]
  },
  "article-35": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "How to Read Indiana's Seller's Disclosure (Before You Fall in Love With the House)",
    body: [
      "<p>Before you fall in love with a house in Indiana, there's one document you need to read slowly: the seller's disclosure.</p>",
      "<p>In Indiana, the seller fills out State Form 46234 and delivers it to you before you make an offer. It's not marketing. It's the seller, in writing, telling you what they know about the house — the roof, the foundation, water problems, the furnace and air conditioning, plumbing, and any other defects they're aware of.</p>",
      "<p>Most buyers skim it. Don't. Here's how I walk my buyers through it.</p>",
      "<p>Start with water. Any mention of basement leaks, a sump pump, past flooding, or water stains tells you more about the house than the listing photos do. Water is the one problem that touches everything — foundation, mold, flooring, resale value. If the disclosure mentions it, that's not a reason to walk away. It's a reason to get a serious inspection and a real quote for the fix before you offer.</p>",
      "<p>Next, the ages. Roof age, furnace age, water heater age. A disclosure that says the roof is 22 years old is telling you a $12,000–$15,000 bill is coming, and that belongs in your offer math, not in your surprise column after closing.</p>",
      "<p>Then read for what's missing. A disclosure on a 60-year-old house that says \"no known defects\" across every line isn't necessarily a lie — but it means the seller either doesn't know or isn't saying, and your inspection has to work harder. I'd rather see an honest list of problems than a blank page. Problems you know about can be priced, inspected, and negotiated. Problems you don't know about just show up later.</p>",
      "<p>Here's what the disclosure is not: a guarantee, and not a substitute for an inspection. It only covers what the seller knows. A seller who lived there two years may genuinely not know the basement leaks in a hard spring rain. That's why the disclosure and the inspection work as a pair — one tells you what to look at, the other tells you what's actually true.</p>",
      "<p>My takeaway, plain as I can say it: read the disclosure before you write the offer, not after. Bring it to your inspection. Ask your inspector about every line that made you pause. And if something in it scares you, that's useful — it tells you exactly what to negotiate, whether that's a repair, a credit, or a price that reflects the work ahead.</p>",
      "<p>If you're looking at a house and the disclosure has you unsure, call me. We'll go through it line by line and figure out what it actually means for your offer.</p>",
      SIGNOFF
    ]
  },
  "article-36": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "What I'd tell my neighbor about touring houses now that it's dark at 5",
    body: [
      "<p>The clocks fell back Sunday. That means it's dark by 5 now, and if you're house-hunting in Northwest Indiana, that changes the showing game.</p>",
      "<p>I had a buyer last fall who loved a house on an evening tour. The kitchen looked great under the lights. The living room felt cozy. We went back in daylight and saw a different house — a yard that sloped toward the foundation, gutters pulling away from the roof, and a driveway that held water. None of that showed up at night.</p>",
      "<p>So here's my rule now: daylight for the house, nighttime for the neighborhood.</p>",
      "<p>In daylight, start outside. Walk the yard. Look at how the ground slopes — does water run away from the house or toward it? Around here, with our clay soil and flat lots in places like Highland and Griffith, that matters more than most buyers realize. Look at the roof lines, the gutters, the siding, and the windows. You can see the real condition of all of it when the sun is out.</p>",
      "<p>Inside, flip on every light, but also look at the windows themselves. Do they feel drafty? Is there condensation between the panes? Run the furnace if it's cold out — you want to hear it, not just trust that it works.</p>",
      "<p>Then, separately, do an evening drive-by. Don't even go inside. Just drive the block after dark. Are the streetlights on? Is parking a fight once everyone is home? Can you hear the main road from the backyard? Is the block actually quiet, or did it just seem quiet at 2 in the afternoon?</p>",
      "<p>A house can pass one of those tests and fail the other. You want both.</p>",
      "<p>One more thing: if a seller or listing only offers evening showings, ask for a daylight slot before you write an offer. A good listing can handle the sunlight. If someone pushes back on that, that's information too.</p>",
      "<p>Here's your takeaway for this week: never make your only visit to a house after dark. See it in daylight, then see the neighborhood at night, and you'll know a lot more than the photos ever told you.</p>",
      SIGNOFF
    ]
  },
  "article-37": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "Rates dipped. Here's what I'd actually do with that.",
    body: [
      "<p>Two months. That's how long mortgage rates climbed or just sat there. Then last week, Freddie Mac's weekly survey finally moved the other way: the 30-year fixed came in at 7.32%, down from 7.40%.</p>",
      "<p>Some context on that number. 7.40% was the 2026 high — two straight weeks there, the highest since late 2023. This is the first weekly drop since late August. Freddie Mac's chief economist called it \"some relief to prospective homebuyers,\" and that's about the right size for it. Relief, not a rescue.</p>",
      "<p>Here's the math, honestly. On a $300,000 loan, the difference between 7.40% and 7.32% is about $16 a month. I'm not going to pretend that's life-changing money. But direction matters. After two months of up or flat, the number finally moved the way buyers want it to, and if you've been sitting on the sidelines, that break is worth noticing.</p>",
      "<p>Now the other honest number: a year ago, the same loan was 6.19%. We're still more than a full point above that. The Fed held rates steady at its late-October meeting, and either way, the Fed doesn't set your mortgage rate — so don't build your whole plan around a headline out of Washington.</p>",
      "<p>So what would I actually do with a dip like this? Three things.</p>",
      "<p>First, get pre-approved now, before you fall for a house. Around here, a good house in Highland or Munster doesn't wait while you get your paperwork together. Pre-approval means your offer is serious the minute it lands.</p>",
      "<p>Second, run the payment on the actual house, not the rate headline. Your taxes and insurance here in Lake County swing the monthly number more than an eighth of a point on the rate does. A house at 7.32% that you can actually afford beats a house at 6.5% that you can't.</p>",
      "<p>Third, if the house is right and the payment works, buy the house. You can refinance a rate later. You can't refinance the house you missed.</p>",
      "<p>One more thing that matters here in Northwest Indiana: inventory is better than it was two years ago, and buyers have more breathing room than they did. The rate is the variable now, not a bidding war. That's a calmer place to make a big decision, and a dip like this one is a decent moment to start.</p>",
      "<p>So here's my takeaway: don't chase the perfect rate. Watch the payment, watch the house, and be ready when both line up. That's how you buy well in a market like this one.</p>",
      "<p>If you're thinking about it, call me. We'll run your real numbers on a real house in your town and see what actually works.</p>",
      SIGNOFF
    ]
  },
  "article-38": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "Lake County just went balanced. Here's what I'd do with that.",
    body: [
      "<p>Realtor.com's October numbers for Lake County just landed, and there's a word in there I haven't been able to use honestly for a couple of years: balanced.</p>",
      "<p>Median list price is $309,997. Median sold price is $280,822. Homes are sitting about 57 days, and they're selling at 99% of asking. Realtor.com calls that a balanced market — supply and demand roughly even. After years of one side or the other holding all the cards, that's worth paying attention to.</p>",
      "<p>Here's what balanced actually looks like on the ground around here. Two years ago, a good house in Highland or Munster got five offers by Sunday and the winner was whoever waived the most. Then the pendulum swung the other way and sellers started cutting prices just to get a showing. Now? Neither side runs the table. That's the whole point.</p>",
      "<p>If you're buying, 57 days on market is your friend. It means you can sleep on a house. You can get a real inspection instead of waiving it to win. You can make an offer with terms that actually protect you. But don't read this as a fire sale — 99% of asking means good houses still don't go cheap. Lowball offers still get ignored around here. My advice: get pre-approved now and tour while the spring crowd is still on the sidelines. The houses are there, and you have time to choose well.</p>",
      "<p>If you're selling, the lesson is the opposite of what it was two years ago and the same as it's always been: price it right the first week. The homes that sit past 60 days are the ones that end up cutting, and a cut costs you more than pricing it sharp on day one. Get a real CMA — closed sales in your neighborhood, not a Zestimate — and trust it.</p>",
      "<p>Here's my takeaway: a balanced market rewards the people who do the homework. Buyers who are pre-approved and ready, sellers who price on real comps. If you're either one, this is a good window — calmer than the frenzy, fairer than a downturn.</p>",
      "<p>If you're thinking about it, call me. We'll run your real numbers on a real house in your town and see what actually works.</p>",
      SIGNOFF
    ]
  },
  "article-39": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "The headlines say it's a buyer's market. Northwest Indiana didn't get the memo.",
    body: [
      "<p>You've probably seen the headlines by now: 41 of the 50 biggest metro areas in the country are officially buyer's markets. Nationally, sellers outnumber buyers by 63% — the biggest gap in at least 13 years. If you've been waiting for the market to turn, that sounds like your moment.</p>",
      "<p>Here's the part the headlines leave out: Northwest Indiana isn't most of the country.</p>",
      "<p>We never overbuilt here. While other parts of the country were throwing up subdivisions faster than buyers could fill them, Lake and Porter counties stayed steady. That's why prices around here are still climbing about 6% while oversupplied markets sit flat. The handful of seller's markets left in the country look a lot like us — supply-starved places where a well-priced home in a good school district still moves.</p>",
      "<p>So what does the national buyer's market actually mean for you, here?</p>",
      "<p>If you're buying, it means breathing room — real breathing room. You can tour a house on Saturday, sleep on it, and still have a shot on Monday. You can get an actual inspection instead of waiving it to win. You can write an offer with terms that protect you. That's a real change from two years ago, and it's worth using.</p>",
      "<p>But don't mistake breathing room for a fire sale. A good house in Highland, Munster, or Crown Point still doesn't go cheap. Lowball offers still get ignored. The 30-year fixed is sitting around 7.32%, and the sellers who price it right the first week are still getting close to asking.</p>",
      "<p>If you're selling, the message is the same one I've been giving all fall: price it right the first week. Buyers can afford to be picky now, and the homes that sit are the ones that end up cutting. A real CMA — closed sales in your neighborhood, not a Zestimate — is worth more than ever.</p>",
      "<p>My takeaway is simple. Don't make a Northwest Indiana decision off a national headline. The country can be a buyer's market and your street can still be competitive. The numbers that matter are the ones on your block.</p>",
      "<p>If you're thinking about buying or selling, call me. We'll run your real numbers on a real house in your town and see what actually works.</p>",
      SIGNOFF
    ]
  },
  "article-40": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "Highland homes are sitting 54 days now. Here's what I'd do with that.",
    body: [
      "<p>I live in Highland. I sell homes in Highland. So when I tell you the market here just changed, I'm not reading it off a national headline — I'm watching it on streets I drive every day.</p>",
      "<p>Here's the number that matters: the typical Highland home now sits 54 days before it sells. A year ago, it was about 28. That's nearly twice as long, and it's the biggest shift in our market in a while.</p>",
      "<p>Now here's the part that trips people up. Prices haven't fallen. The median listing price in Highland is $275,000, and the median sold price is $274,950 — basically flat, even up a touch from last year. About one in four homes still sells above asking. So if you're waiting for Highland prices to drop, you're waiting for something that isn't happening.</p>",
      "<p>What's changed is the pace, not the value. And pace changes everything about how you play it.</p>",
      "<p>If you're buying in Highland right now, this is the best position you've been in for years. You can tour a house on Saturday, sleep on it, and still have a shot on Monday. You can go back a second time and actually look at the furnace, the water heater, the basement corners — the stuff you couldn't check when homes were gone in a weekend. You can get a real inspection instead of waiving it to win. That's not a small thing. That's the difference between buying a house and buying a surprise.</p>",
      "<p>But don't mistake a slower market for a soft one. The good homes still move. A well-priced brick ranch near Wicker Park or off Indianapolis Boulevard doesn't sit for 54 days — the homes sitting are the ones that came in too high and got passed over. Lowball offers still get ignored here.</p>",
      "<p>If you're selling, the message is simple: price it right the first week. I keep saying it because it keeps being true. In a 28-day market, an overpriced listing got forgiven — somebody would bite anyway. In a 54-day market, buyers have time to compare, and they do. The homes that sit are the ones that end up cutting, and a cut after a month costs you more than pricing it sharp on day one.</p>",
      "<p>My takeaway is this. Highland isn't a buyer's market and it isn't a seller's market — it's a market that finally rewards patience and punishes guessing. Buyers, use the time. Sellers, use the first week.</p>",
      "<p>If you're thinking about buying or selling in Highland, call me. We'll run your real numbers on a real house on your street and see what actually works.</p>",
      SIGNOFF
    ]
  },
  "article-41": {
    tag: "First-time buyers",
    color: "#2E6FA8",
    title: "What I'd tell my neighbor about buying with 3.5% down",
    body: [
      "<p>Most people I talk to think you need 20% down to buy a house. That's the number stuck in everybody's head, and for a lot of folks around here, it's the reason they're still renting.</p>",
      "<p>Here's the thing: you don't.</p>",
      "<p>There's a loan called an FHA loan, and it lets you buy with 3.5% down if your credit score is 580 or better. Let me put real numbers on that. A $275,000 house — right around Highland's median sold price — at 20% down means $55,000 cash. With an FHA loan, that same house takes $9,625. That's the difference between \"maybe in five years\" and \"maybe this spring.\"</p>",
      "<p>The 2026 FHA loan limit in Indiana is $541,287. That covers just about every house in Lake and Porter County, so this isn't some program that only works on starter homes in the middle of nowhere. It works on the brick ranch in Highland, the split-level in Schererville, the two-story in St. John.</p>",
      "<p>And the rate isn't a penalty, either. FHA quotes were running around 6.5% last week, while the Freddie Mac survey had the average 30-year fixed at 7.18%. Your quote depends on your credit and your lender, but FHA isn't the expensive option people assume.</p>",
      "<p>Now, the honest part — there are catches, and I'd rather you hear them from me than find them in a closing disclosure.</p>",
      "<p>First, mortgage insurance. FHA charges 1.75% upfront, usually rolled into the loan, plus 0.55% a year. And here's the part most people miss: unlike conventional PMI, FHA's insurance doesn't drop off when you hit 20% equity. It stays. Most FHA buyers refinance into a conventional loan a few years in, once they've built equity, and that's how they get rid of it. It's a real cost — go in with your eyes open.</p>",
      "<p>Second, it has to be your primary home. FHA doesn't finance investment properties.</p>",
      "<p>Third, if your credit score is between 500 and 579, FHA still works — but the down payment jumps to 10%. Still a long way from 20%, but worth knowing before you start house hunting.</p>",
      "<p>So who is this for? The renter in Highland or Griffith with steady income, decent credit, and a few thousand saved — but not fifty thousand. The first-time buyer who can handle the monthly payment but can't clear the down-payment wall. If that's you, the down payment was never the real test. The monthly payment was.</p>",
      "<p>My takeaway is simple. If the down payment is what's keeping you renting, ask your lender to quote you an FHA loan and a conventional loan side by side on the same house — same price, full monthly payment, everything included. That's the comparison that tells you the truth. Don't let a number you heard years ago keep you on the sidelines.</p>",
      "<p>If you want to talk through what you'd actually qualify for on a real house on your street, call me. We'll run the numbers together.</p>",
      SIGNOFF
    ]
  },
  "article-42": {
    tag: "Neighborhood spotlight",
    color: "#8E5AA8",
    title: "What I'd tell my neighbor about buying in Schererville right now",
    body: [
      "<p>Schererville doesn't get talked about the way Munster and St. John do. It should.</p>",
      "<p>The typical home in Schererville is selling between $335,000 and $362,000 this fall, depending on who counts and how. That's not a guess — that's closed sales. And a well-priced one goes under contract in about three weeks. Twenty-two days to pending, if you want the exact number.</p>",
      "<p>Here's the part that matters if you're buying: there aren't many to choose from. Active listings are down by about a third from last year. It's still a seller's market, with roughly a month and a half of supply. The homes that are priced right move. The ones that aren't sit — same as everywhere else in the county right now.</p>",
      "<p>So what are you actually getting for that money? Mostly brick ranches and split-levels, solid houses on real lots, in neighborhoods people stay in for decades. Lake Central schools. And you're right at I-80/94 and I-65, so the commute works whether you're headed to Chicago or staying local. The South Shore Line's new stations are a short drive northwest, too.</p>",
      "<p>I keep meeting buyers who start out looking at Munster or St. John, then realize Schererville gets them the same kind of house — and the same kind of street — for less money. Not a worse house. The same house, in a town that costs less. That's the whole story.</p>",
      "<p>Now, the honest part. This isn't a market where you can tour on Saturday, think about it all week, and come back with an offer the next weekend. With inventory this thin, the good ones go in three weeks or less. That doesn't mean you should panic-buy. It means you should know your number before you start touring — your real monthly payment, not just the price — and when you find the right one, move.</p>",
      "<p>And if you're selling in Schererville, the advice is the same one I keep giving everywhere in the county: price it right the first week. In a market where buyers have three weeks of patience, an overpriced listing gets passed over, and a price cut after a month costs you more than pricing it sharp on day one.</p>",
      "<p>My takeaway is simple. Schererville is the town for the buyer who wants the Lake County life — good schools, a solid brick house, a short drive to everything — without paying the Munster or St. John premium. If that sounds like you, it's worth a serious look before the spring crowd shows up.</p>",
      "<p>If you want to talk through what you'd actually pay on a real house on a real Schererville street, call me. We'll run the numbers together.</p>",
      SIGNOFF
    ]
  },
  "article-43": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "What I'd tell my neighbor about buying in Gary right now",
    body: [
      "<p>Gary doesn't get talked about the way the rest of Lake County does. It should — at least if you're a buyer on a tight budget.</p>",
      "<p>Here's the number that stopped me: the median asking price in Gary is about $123,000 right now, down 12.5% from a year ago. That's not a typo. One hundred and twenty-three thousand dollars. In the same county where Schererville runs $335,000 to $362,000 and Highland's median is around $275,000.</p>",
      "<p>And November is the best month to look. Gary historically has the most homes for sale in November — about 9% more than the yearly average. Right now there are 253 homes on the market, and nearly 1 in 3 sellers has already cut their price. Homes are sitting about 59 days, which means you actually get time to think. That's not something you can say in most of Lake County.</p>",
      "<p>So what's the catch? There's always a catch, and I'll tell you straight: Gary is block by block. Some streets are solid and quiet, full of people who've owned their homes for decades and take care of them. Others need real work — roofs, furnaces, the kind of stuff that eats a budget fast if you don't catch it before you buy.</p>",
      "<p>That's the whole game in Gary. The deal is real, but you have to know what you're looking at. A $123,000 house that needs $40,000 of work isn't a $123,000 house. A $123,000 house on a good block with a solid roof and a furnace that's got ten years left? That's a first home. That's a rental that cash-flows. That's how people actually build wealth in this county — not by stretching for the most expensive house they can afford, but by buying the cheapest house on a good street and holding it.</p>",
      "<p>If you're a first-time buyer who's been priced out of Highland, Munster, or Crown Point, Gary is worth a serious look this month while the choice is widest. If you're an investor, the same math applies — just run the rehab numbers honestly before you fall in love with the price tag.</p>",
      "<p>My takeaway is simple. Don't write off Gary because of the headlines, and don't buy there because of the price tag alone. Walk the block. Talk to the neighbors. Get a real inspection, not a drive-by. Do that, and November in Gary is the best buying window in Northwest Indiana right now.</p>",
      "<p>If you want me to walk a Gary street with you and tell you what I'd actually pay, call me. That's what I'm here for.</p>",
      SIGNOFF
    ]
  },
  "article-44": {
    tag: "Market update",
    color: "#2E6FA8",
    title: "What a price cut really tells you — and how to use it",
    body: [
      "<p>I keep seeing the same thing on my drive through Highland and Griffith this week: price cuts. Not one or two — a lot of them. A house that was listed at one price last month is sitting lower now. Another one I watched in Hammond has dropped more than once since the fall.</p>",
      "<p>It's not just my route. In Gary, nearly 1 in 3 listings — about 30% — has had a price cut. Across Indiana, it's about 1 in 5. Here in Lake County, the median listing is about $310,000, and homes are sitting around 57 days. That's a market where sellers are adjusting, not a market where they're getting their first number.</p>",
      "<p>Here's what I tell my buyers: a price cut is information, not a warning. Nine times out of ten, the house didn't get worse. The seller just started too high, the market said no, and now they're correcting. The house is the same house it was on day one. The price is just closer to honest.</p>",
      "<p>That doesn't mean every cut is a deal. Three things I check before I tell a buyer to get excited: how long it's been sitting, how big the cut is, and what the neighbors actually sold for. A $10,000 cut on a house that's been listed 90 days means something different than a $25,000 cut after two weeks. And if the house next door sold for $240,000 last month, a \"cut\" to $265,000 isn't a bargain — it's still too high.</p>",
      "<p>The mistake I see buyers make: they lowball the cut house like it's damaged goods, and they lose it to the buyer who offered something fair and clean. A price cut means the seller is listening. Meet them with a real number — backed by comps, not by a guess — and a clean offer, and you'll do better than the buyer who tries to steal it.</p>",
      "<p>My takeaway is simple. Don't scroll past the houses with the little red \"price cut\" tag. Read them like I do: check the days on market, check the comps, and if the numbers work, move. In a market like this one, the best deals aren't the houses that never budge. They're the ones where the seller already blinked.</p>",
      "<p>If you want me to run the real numbers on a house you're watching — what it's actually worth, not just what it's listed for — call me. That's what I'm here for.</p>",
      SIGNOFF
    ]
  },
  "article-45": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "What Cold Weather Tells You About a House",
    body: [
      "<p>Snow's falling today, and the cold is settling in over Northwest Indiana. If you're house hunting, don't wait for a pretty day to tour. Go on the coldest one you can.</p>",
      "<p>Here's why: summer hides things. A house can look perfect in July and still have windows that leak air like a screen door, a furnace that's hanging on by a thread, and gutters that turn into ice dams by January. Cold weather doesn't hide any of that. It puts it right in front of you.</p>",
      "<p>These are the five things I check at a winter showing.</p>",
      "<p><strong>1. The furnace — and how it sounds.</strong> Ask how old it is. A furnace past 15 years isn't a dealbreaker, but it is a budget item, and you should know that before you offer. Then listen. If it kicks on and off every few minutes, it's struggling — or the house is losing heat faster than it can make it.</p>",
      "<p><strong>2. The windows and doors.</strong> Stand next to them. Hold your hand near the edges. You can feel a bad seal in about three seconds, and new windows on a whole house are not a small bill.</p>",
      "<p><strong>3. The pipes.</strong> Check where the plumbing runs. Pipes on outside walls are the ones that freeze. Look under the kitchen sink on an outside wall, and check the basement corners for any stain or sign of past water.</p>",
      "<p><strong>4. The roof edge.</strong> Step outside and look up. Ice building along the gutters or icicles hanging in thick rows means heat is escaping through the roof and melting snow that refreezes at the edge. That's an ice dam forming, and it pushes water back under the shingles.</p>",
      "<p><strong>5. The water.</strong> Run a tap and feel how fast the hot water comes — and how long it lasts. Low pressure or lukewarm water on a cold day tells you something about the water heater — and it's a five-second check.</p>",
      "<p>One more, if you have time: drive the street after the snow. See who plows, where the cars park, and whether the sidewalks get cleared. That's your neighborhood on a normal winter day, and you'll be living with it for years.</p>",
      "<p>The market hasn't stopped for the weather. Lake County's median sale price was $277,068 in October, up 2.6% from a year ago, and the statewide median was $278,000 in September. The 30-year rate is sitting around 7.18%. Homes are still moving — and the buyers out touring in November are the serious ones. Sellers know it.</p>",
      "<p>So here's my takeaway: tour in the cold. If a house feels warm, quiet, and dry when it's below freezing outside, that's worth something. And if it doesn't, you just learned it before you spent a dollar on an inspection.</p>",
      "<p>Stay warm out there.</p>",
      SIGNOFF
    ]
  },
  "article-46": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "The House That's Been Sitting for 90 Days Might Be Your Best Buy",
    body: [
      "<p>You know the house. You've driven past it a dozen times. It's the brick ranch on the corner in Highland, or the Cape Cod off Kennedy Avenue in Hammond, and the sign has been in the yard so long the grass grew around it.</p>",
      "<p>Most buyers scroll right past those listings. I get it. Your first thought is: what's wrong with it?</p>",
      "<p>Sometimes the answer is real — a roof at the end of its life, a basement that takes on water when it rains hard. But a lot of the time, it's more boring than that. It was priced too high on day one. The photos were taken on a gray afternoon and the place looks flat. The sellers wouldn't let anyone in on weekends, so nobody ever saw it.</p>",
      "<p>Here's where Lake County sits right now: homes are averaging about 53 days on market, nearly 1 in 3 listings has had a price cut, and there's about 2.7 months of inventory out there. That's not a crash — it's a market where overpriced houses sit and priced-right ones move. And the ones sitting are your best shot at a fair deal.</p>",
      "<p>So before I write off a stale listing, I ask three questions.</p>",
      "<p><strong>First: why hasn't it sold?</strong> I ask the listing agent straight up. Sometimes they'll tell you. Sometimes the listing history says it: two price cuts in six weeks tells you the sellers are getting realistic.</p>",
      "<p><strong>Second: what's changed since it listed?</strong> A house that sat through the summer at $340,000 and just dropped to $315,000 is a different conversation than it was in July. Check the price history, not just the current number.</p>",
      "<p><strong>Third: what would it take to make it the right house at the right price?</strong> This is the one most buyers skip. Don't just decide the house is overpriced — figure out what number would make it worth it to you, and work backward from real comps on the same street, not from a gut feeling.</p>",
      "<p>A few ground rules if you go after one. Get the inspection — every time, no exceptions, especially on a house that's been empty through a Northwest Indiana winter. An empty house in January tells you things: pipes, furnace, drafts you can feel with your hand on a cold wall. And don't lowball just because it's been sitting. An offer $40,000 under asking with nothing to back it up ends a negotiation instead of starting one. Come in with comps, come in serious, and give the sellers a reason to say yes.</p>",
      "<p>The takeaway is simple: days on market is information, not a warning label. Read it right, and the house everyone else drove past might be the one with your name on it.</p>",
      "<p>If you want me to pull the history on a specific house that's been sitting — what it listed at, what it cut to, what the neighbors sold for — that's what I do all day. Give me a call.</p>",
      SIGNOFF
    ]
  },
  "article-47": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "For the First Time in Years, You Actually Get to Choose",
    body: [
      "<p>If you tried to buy a house in Northwest Indiana two or three years ago, you remember how it went. A decent brick ranch in Highland would hit the market on a Tuesday, and by Saturday there were six offers on it and you were writing a letter about how much you loved the backyard.</p>",
      "<p>That's not how it works right now. Indiana has more homes for sale than at any point in the last seven years — over 21,800 statewide as of September, according to the Indiana Association of REALTORS®. And fewer of them are going under contract than a year ago.</p>",
      "<p>Now, before anyone gets too excited: prices aren't falling. The statewide median is $278,000, up about 3% from last September. And rates are still high — the 30-year fixed is sitting around 7.18%, though that's down from the 7.40% peak back in October. So no, this isn't a fire sale. What it is, is choice. And after years of take-it-or-leave-it, choice is a big deal.</p>",
      "<p>Here's how I'd use it if I were buying right now.</p>",
      "<p>First, tour more houses than you think you need to. When there are only three homes in your price range in Munster, you tour three. When there are twelve, you can afford to be picky — and picky is how you avoid the house with the kitchen you hate and the basement that smells like a basement. Give yourself five or six tours before you decide anything.</p>",
      "<p>Second, compare side by side. Same money buys you different things on different streets. A $280,000 ranch in Griffith and a $280,000 two-story in Hammond are not the same house, and they're not the same life, either. Drive both neighborhoods at night. See which one feels like home.</p>",
      "<p>Third, don't ignore the ones that have been sitting. A house that's been listed for two months with a price cut or two isn't a house with something wrong — a lot of the time it's a house that was priced too high on day one. Check the price history. That's where the room to negotiate lives.</p>",
      "<p>And if you're selling, the other side of this is your problem to solve. Your house is competing with more listings than any time since 2019. The ones priced sharp on day one, with good photos and a clean showing, still move. The ones listed high to \"test the market\" sit — and I've written about what that costs you.</p>",
      "<p>The takeaway is simple: for the first time in years, you get to choose. Don't waste that by rushing into the first decent house you see.</p>",
      "<p>If you want me to pull together a shortlist in your price range — Highland, Munster, Hammond, Griffith, wherever you're looking — that's what I do all day. Give me a call.</p>",
      SIGNOFF
    ]
  },
  "article-48": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "The $820,000 House in Munster Sold in 4 Days",
    body: [
      "<p>Last week, a two-story house in Munster's West Lakes neighborhood sold for $820,000. It went under contract four days after it was listed. Four days.</p>",
      "<p>I keep thinking about that number, because if you've been reading the headlines, you'd think the housing market was asleep. It's not. It's just picky.</p>",
      "<p>The five biggest sales in Northwest Indiana last week added up to $3.48 million, and every single one of them was in Lake County. Munster took the top spot. Crown Point had two — a $724,900 ranch in Ellendale Farm and a $630,000 home on the golf course at White Hawk. And Cedar Lake had the two that really got my attention.</p>",
      "<p>Both Cedar Lake sales were brand-new builds in the Lakeside subdivision. One sold for $650,345 — that's $35,345 above its asking price. The other sold for $650,000, which was $21,500 over asking. And here's the kicker: that second one isn't even built yet. Somebody bought a house that exists on paper, paid more than the asking price for it, and was under contract in 24 days.</p>",
      "<p>Now, I know what you're thinking. Most of us aren't shopping at $820,000 or $650,000. Fair. But here's why this matters if your budget is $250,000 or $300,000: the top of the market is the canary. When the expensive houses are moving fast and selling over asking, it tells you buyers are out there, they're confident, and they're not waiting around for a crash that isn't coming.</p>",
      "<p>It also tells you what actually sells a house. Look at what these five had in common. The Munster house was built in 2020 — practically new — with a heated pool and a three-car garage. The Cedar Lake homes are brand new, one level, big kitchens, nine-foot ceilings. The Crown Point ranch sits on a third of an acre in a neighborhood people actually want to live in. None of these were fixer-uppers with a \"priced to sell\" sign and crossed fingers.</p>",
      "<p>Here's the flip side, and I've been saying this for weeks: the houses that sit are the ones that were priced too high on day one, or showed badly, or both. The market isn't frozen. It's selective. A house that's priced right and shows well moves — at $820,000, at $650,000, and at $280,000. A house that isn't, sits. That's the whole story right now.</p>",
      "<p>So if you're selling, the lesson from last week is simple. Price it like you mean it on day one, make it look its best, and don't test the market with a number you don't believe in. And if you're buying, don't assume the good ones will wait for you. The Munster house didn't wait four days for a buyer — it waited four days for a contract.</p>",
      "<p>If you want me to pull the recent sales on your street — what actually sold, and what it went for — that's what I do all day. Give me a call.</p>",
      SIGNOFF
    ]
  },
  "article-49": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "The house looks great with the tree up. Here's what to check anyway.",
    body: [
      "<p>Thanksgiving is a week away, and the houses I'm showing right now look like something out of a holiday movie. Tree up in the front window, candles lit, cinnamon in the air, lights on the roofline. It works. You walk in and the place already feels like home.</p>",
      "<p>That's exactly why I tell my buyers to slow down and look twice.</p>",
      "<p>I'm not saying a decorated house is hiding something. Most of the time it's just a seller who cares and wants you to picture your own holidays there. But decorations are good at covering things up, and you're buying the house, not the mood. So here's what I check when I tour a place that's all dressed up.</p>",
      "<p>First, smell past the candles. A candle in the living room can cover a lot. Open a closet door — a linen closet, a coat closet — and take a real breath in there. That's where pet smells and old smoke hide, because nobody puts a plug-in inside a closet.</p>",
      "<p>Second, look past the twinkle lights. A room full of warm light feels cozy at 6 PM in November. Come back in your head at noon and ask: do these windows actually bring in sun? If the only light in the room is coming from the tree, that's worth knowing before you make an offer.</p>",
      "<p>Third, feel the windows behind the garland. A fireplace going full blast can make a whole first floor feel toasty. Put your hand near the window frames and the outside walls. We already had our first hard freeze this week — it hit about 29 degrees Sunday night into Monday — so if a room is drafty, you'll feel it now. Better to find out at a showing than on your first heating bill.</p>",
      "<p>Fourth, look at the yard, not the wreath. Leaves and the first snow can cover a lot outside: grading that slopes toward the house, a low spot where water pools, a roof that's seen better days. Walk the whole lot. Look up at the roofline from the street. The decorations end at the front door — the yard doesn't lie.</p>",
      "<p>And one more, because this is Northwest Indiana and basements matter here: go downstairs. Candles can't hide a damp basement. Check the corners, look for staining on the walls, and ask how old the water heater is and whether there's a sump pump. A finished basement is great. A finished basement that's hiding water is not.</p>",
      "<p>Here's my takeaway, and it's simple: if you love a house, see it twice. Once in the evening, when it looks its best, and once in the daylight, when it can't hide. The house that's still great in flat gray November light at noon is the one worth writing an offer on.</p>",
      "<p>Happy Thanksgiving, everyone. If you're out touring this weekend and want a second set of eyes, give me a call.</p>",
      SIGNOFF
    ]
  },
  "article-50": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "What I'd tell my neighbor in Valpo about October's housing numbers",
    body: [
      "<p>October's numbers are out for Porter County, and the rate story flipped just this week: prices jumped, and after four weeks of easing, rates jumped back up.</p>",
      "<p>The median sale price in Porter County hit $349,000 in October. That's up 12.6% from $309,950 a year ago, according to the Northwest Indiana Realtors Association. Only 169 homes sold, down from 178 last October, and they went under agreement in about 33 days. Sellers are still getting 97.2% of their original asking price. In plain English: fewer homes are selling, but the ones that do are selling for more, and close to asking.</p>",
      "<p>Valparaiso did the heavy lifting. Forty sales, up from 27 a year ago, at a $343,500 median — up 11.9%. Portage came in at a $249,900 median, Chesterton at $310,000. Across the whole region, the median was $265,000, which puts Porter County about $84,000 above the rest of Northwest Indiana. That's the premium people pay to live near Valpo's downtown, the dunes, and the schools.</p>",
      "<p>Now the other half of the story. The 30-year fixed rate averaged 7.28% this week, Freddie Mac reported — up from 7.11% last week, ending four straight weeks of easing. On a $349,000 house with 20% down, that's about $1,910 a month in principal and interest, about $32 more than last week. Still below the 7.40% peak from October, but the direction flipped. Four weeks of easing gave buyers a window. It's closed for now.</p>",
      "<p>Here's what I'd actually do with this information. If you're selling in Porter County, you're still in a strong spot — price it right and the market is meeting you near asking. If you're buying, waiting for a big rate drop while prices climb 12.6% a year is a losing trade. The rate you get today can be refinanced later. The price you pay today can't.</p>",
      "<p>And if you already bought a house in Porter County this year, here's the one thing you should do before December 31: file your homestead deduction. It lowers the assessed value your property tax bill is figured on, but the form has to be signed and dated by December 31 and filed with the Porter County Auditor's Office by January 5. The office is at the County Administration Center, 155 Indiana Ave. in Valparaiso, and they recommend filing in person so staff can check the form. If you moved in this year and haven't filed, that's real money you're leaving on the table.</p>",
      "<p>October gave us a strange month — prices up, and a rate break that lasted four weeks and then snapped back. The buyers who move while the math still works tend to be the ones who look smart a year later.</p>",
      SIGNOFF
    ]
  },
  "article-51": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "What a $300,000 House in Northwest Indiana Actually Costs You Every Month",
    body: [
      "<p>Everyone asks me what a house costs. I think they're asking the wrong question. The price on the sign isn't the number that decides whether you can buy the house. The monthly payment is.</p>",
      "<p>Rates moved again this week. The 30-year fixed is back up to 7.28%, after four weeks of easing. So let's do the real math on a $300,000 house — right about the typical sale price here in Lake County, where the average sale is running $312,539 and sellers are still getting 96.1% of what they ask.</p>",
      "<p>Say you put 20% down. That's $60,000, and you borrow $240,000. At 7.28%, principal and interest comes to about $1,642 a month.</p>",
      "<p>Then the two things people forget. Property taxes in Indiana average about 0.84% of the home's value — that's roughly $210 a month on a $300,000 house. Homeowners insurance runs about $2,813 a year statewide, call it $234 a month.</p>",
      "<p>Add it up: $1,642 + $210 + $234. About $2,086 a month, all in.</p>",
      "<p>Now the version most first-time buyers actually live in. Five percent down is $15,000, and you borrow $285,000. Principal and interest jumps to about $1,950. Then PMI shows up — roughly $120 a month until you hit 20% equity. Same taxes, same insurance. Now you're at about $2,500 a month for the same house.</p>",
      "<p>That's the gap that matters. Not $300,000 versus $325,000. It's $2,086 versus $2,500, and it's mostly decided by your down payment, not the listing price.</p>",
      "<p>Two more things worth knowing. First, a quarter-point move in the rate is only about $40 a month on this loan. People wait months for a rate drop that would save them less than a dinner out. Second, the usual lender rule of thumb is keeping your housing payment around 28% of your gross income — that puts the $2,086 payment at roughly $89,000 a year of household income. If you're buying with a partner, lenders count both incomes.</p>",
      "<p>So what do you actually do with this? If the payment is close but not quite there, don't sit and wait on rates. Ask the seller for a credit toward a rate buydown. On a $300,000 house, a seller credit that buys your rate down for the first couple of years can cut your payment by a couple hundred a month — and sellers here are still getting 96.1% of asking, so the negotiation has moved to credits and terms, not the list price.</p>",
      "<p>The house you can afford isn't the one with the right price tag. It's the one with the right monthly number. Run that number first, then go look at houses.</p>",
      SIGNOFF
    ]
  },
  "article-53": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Tonight It Drops to 22°. Your Pipes Are About to Find Out.",
    body: [
      "<p>I woke up this morning and it was already 29° outside. Tonight it drops to 22° here in Highland. Tomorrow night, 26°. Wednesday brings rain, and then it warms back up — but tonight and tomorrow night are the real deal.</p>",
      "<p>Here's the thing nobody tells you until it's too late: pipes don't freeze when it's sort of cold. They freeze on the nights like tonight, when it drops fast and stays down for hours. And the houses that get hit aren't the old beat-up ones. They're the nice brick ranches on streets like mine, where everything looks fine from the curb.</p>",
      "<p>A burst pipe is the most expensive \"I meant to get to it\" in homeownership. Water pours out behind a wall while you're asleep, and by morning you've got a flooded basement, ruined drywall, and a plumber charging emergency rates on a holiday week. I've seen it more times than I can count.</p>",
      "<p>So here's what I'd do today, before bed. It takes about fifteen minutes.</p>",
      "<p>First, unhook the garden hose. I know, it's November and you probably already did — go check anyway. A hose left on traps water in the spigot, and that's the first thing to freeze. If your house has a shutoff valve for the outside spigots, turn it off from inside and open the spigot outside to drain what's left.</p>",
      "<p>Second, open the cabinet doors under any sink that's on an outside wall. Kitchen sink, bathroom sink, doesn't matter. The warm air from your house needs to actually reach those pipes. It sounds silly. It works.</p>",
      "<p>Third, if you've got a faucet on an outside wall — especially one over a crawl space or a garage — let it drip tonight. Not a stream, just a slow, steady drip. Moving water doesn't freeze the way still water does. A few cents of water beats a burst pipe every single time.</p>",
      "<p>And two more, because Thanksgiving week is coming and a lot of folks are traveling: leave your heat on if you're heading out of town. Don't set it below 55°. Saving twenty bucks on heat while you're gone is a terrible trade against a flooded house. And know where your main water shutoff is before you need it. Go look right now. It's usually in the basement or the utility room, on the wall where the water line comes in. If a pipe does burst, the first five minutes matter, and you don't want to spend them hunting.</p>",
      "<p>That's it. Fifteen minutes, tonight, before the temperature does its thing. Your house will thank you in the morning.</p>",
      "<p>Stay warm out there.</p>",
      SIGNOFF
    ]
  },
  "article-54": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "Thanksgiving Week Is the Quietest Week to Tour a House in NWI",
    body: [
      "<p>Thanksgiving is Thursday, and I can already tell you how this week goes. By Wednesday afternoon, half of Northwest Indiana is on the road or in the kitchen, and the other half is parked on the couch watching football. Nobody is touring houses.</p>",
      "<p>And that's exactly why you should be.</p>",
      "<p>Thanksgiving week is the quietest week of the year to look at a house around here. No bidding-war crowds at the open house. No agent trying to squeeze you in between three other showings. You get to actually walk through a place, open the closets, run the water, stand in the backyard and listen to the street. That's how you're supposed to buy a house, and most of the year you don't get the chance.</p>",
      "<p>Here's where things stand in Lake County right now. The median list price is $302,450 — basically flat from a year ago. Homes are sitting about 54 days, and nearly 1 in 3 listings has had a price cut. New listings are down 18% from last year, so there aren't as many fresh houses hitting the market. And inventory is still tight at 2.8 months, so this isn't some fire sale. It's just... quieter. The sellers who are still listed this week are the ones who actually want to sell. That's a good person to negotiate with.</p>",
      "<p>Cold weather is also your friend on a tour, weird as that sounds. A house hides a lot in July. In late November, you can feel the draft around a window before you even get to the front door. You can hear the furnace kick on. You can see whether the gutters are doing their job or dumping water right against the foundation. I tell my buyers to pay attention to that stuff — it's the house talking to you, and it talks loudest when it's cold.</p>",
      "<p>So here's my takeaway, and it's simple: if you've been waiting for a little breathing room, this is it. I'm around this week, and I'd rather walk a house with you on a quiet Tuesday than rush you through one on a packed Saturday in spring. Call or text me and we'll go look at something. Worst case, you learn what you like and what you don't — and that costs you nothing but an afternoon.</p>",
      "<p>Happy Thanksgiving. Eat well, watch the game, and if the house across the street catches your eye, you know where to find me.</p>",
      SIGNOFF
    ]
  },
  "article-60": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "Munster vs. Dyer, 8 Months After the Trains Started",
    body: [
      "<p>Eight months ago, the map changed for these two towns. On March 31, the South Shore Line's Monon Corridor started running — eight miles of new track from Hammond down to a brand-new station on the Munster/Dyer line, at Main Street and Allison Road. Five weekday morning trains run straight to Chicago with no transfer, about 50 to 55 minutes, and five come back in the evening rush. Parking is free.</p>",
      "<p>So the question I keep getting now is the obvious one: Munster or Dyer?</p>",
      "<p>They share a station, but they're different buys. Here's how they actually compare, with the numbers as they stand right now.</p>",
      "<p>Start with price. For the three months ending in October, Redfin put Dyer's median sale at $362,048 and Munster's at $349,257. That's about a $13,000 gap. At today's 7.28% rate with 20% down, it works out to roughly $70 a month more in principal and interest in Dyer — about $1,982 a month versus about $1,912, before taxes and insurance. One honest caveat: these medians flipped from the summer window, when Munster was the higher one. A median moves with the mix of what sold, so treat this as a snapshot, not a trend.</p>",
      "<p>Now taxes, where Dyer claws it back. Dyer's 2026 certified gross tax rate is 2.5288 per $100 of assessed value; Munster's is 2.8261. On a $350,000 house, that's about $8,851 a year in Dyer versus about $9,891 in Munster — roughly $1,000 a year less, before the homestead deduction and Indiana's 1% cap bring the real bill down. Over a few years, that tax gap quietly eats the price gap.</p>",
      "<p>Then the two things no spreadsheet settles. Schools: Munster has its own district, the School Town of Munster. Dyer is part of Lake Central, the Tri-Town district it shares with St. John and Schererville. Different districts, different programs, different feel — and the exact address still decides the assignment, so check it before you fall in love with a house. And trains: Munster has two stations, Munster Ridge plus the shared Munster/Dyer stop. Dyer has the terminus itself on its doorstep, with the main lot on the Munster side and overflow on the Dyer side.</p>",
      "<p>So which one wins? It depends what you're buying for. If the monthly payment and the tax bill matter most, Dyer's math is hard to ignore. If you want your own school district and a second station to choose from, Munster has the edge. The train made both of them Chicago commuter towns in a way they simply weren't a year ago — and that's the real story here.</p>",
      "<p>If you're weighing the two, call me. We'll run the taxes and the payment on the actual addresses you're looking at, not the town medians — and we'll drive both before you decide.</p>",
      SIGNOFF
    ]
  },
  "article-62": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Hanging Christmas Lights Without Wrecking Your House",
    body: [
      "<p>This is my favorite week to drive around Highland. The lights start going up, the inflatable snowmen show up on the lawns, and every block gets a little brighter. But I also walk a lot of houses in the spring, and I can usually tell who hung their lights the hard way. Here's how to do it so your house looks just as good in April.</p>",
      "<p>Skip the nails and staples. It's tempting to grab the staple gun and go, but every staple through a shingle or into the fascia is a hole, and water finds holes. Plastic gutter and shingle clips slide on and come off without leaving a mark. They're the single best thing you can do for your roof this season.</p>",
      "<p>Use outdoor-rated everything. Indoor lights and thin indoor extension cords aren't built for snow, freezing rain, and Northwest Indiana wind. Check the tag on the box. If it doesn't say outdoor, it stays inside.</p>",
      "<p>Inspect every strand before it goes up. Lay them out on the garage floor and look for cracked insulation, bare wire, or broken sockets. A strand that's been crushed in a storage bin for a year can be a fire risk. If it looks rough, toss it.</p>",
      "<p>Plug in the right way. Use a GFCI outdoor outlet, the kind with the test and reset buttons, so it shuts off if water gets in. And don't daisy-chain a dozen strands end to end. Spread them across outlets and follow the limit on the package.</p>",
      "<p>Respect the ladder. Set it on solid, level ground, have someone hold the bottom, and don't lean out past the rails. If the gutters or the ground are icy, wait for a better day. No display is worth a fall.</p>",
      "<p>Put your lights on a timer. A simple outdoor timer turns them on at dusk and off at bedtime, so you're not running them all night or forgetting them when you leave town.</p>",
      "<p>When January comes, be patient. Lights frozen to the gutters will bend the gutters and crack shingles if you pull them. Wait for a thaw, unclip them gently, and store them coiled so next year starts easier. Who on your street goes all out every year? I'd love to hear about it.</p>",
      SIGNOFF
    ]
  },
  "article-61": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Just Got the Keys? The First-Week Checklist Nobody Hands You at Closing",
    body: [
      "<p>Closing day is a blur. You sign, you get the keys, everyone shakes hands, and then you're standing in a house that's yours with no idea where to start. Here's the list I give my buyers for that first week.</p>",
      "<p>Change or rekey the locks. The sellers, their family, a dog walker, a contractor from three years ago: you have no idea how many copies of those keys exist. Do this first.</p>",
      "<p>Find your main water shutoff and make sure it actually turns. In a Northwest Indiana winter, the worst time to look for it is with water on the floor. If it's stuck, get it fixed now.</p>",
      "<p>Label the breaker panel while the house is still empty. Flip each breaker, see what goes dark, and write it down. Future you will be grateful.</p>",
      "<p>Test every smoke and carbon monoxide detector, and put fresh batteries in all of them. Then replace the furnace filter and write the date on it so you know when it's due again.</p>",
      "<p>Move your utilities into your name: gas, electric, water, and trash. Some towns handle water and trash differently, so call the town hall if you're not sure who to contact.</p>",
      "<p>File your homestead deduction with your county auditor. It's the step new owners forget most, and it lowers your property tax bill.</p>",
      "<p>Last, pull out your inspection report and walk the house with it. Make a short \"fix it this year\" list and a \"someday\" list. Owning a house goes a lot smoother when you know what's coming.</p>",
      SIGNOFF
    ]
  },
  "article-59": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "That Earnest Money Check: What It Really Is, and When You Get It Back",
    body: [
      "<p>You find the house. You make the offer. The seller says yes. And then someone asks you for a check — a few thousand dollars, due in a couple of days — and nobody's really explained what it is.</p>",
      "<p>That's earnest money. And if you're buying in Northwest Indiana right now, you should understand it before you're writing the check, not after.</p>",
      "<p>Here's what it is in plain English: a good-faith deposit that tells the seller you're serious. In Indiana it's usually about 1% of the purchase price. On a $300,000 house — right around Lake County's median list price of $302,450 — that's about $3,000. On a $200,000 starter in Hammond or Griffith, closer to $2,000. In a bidding war, some buyers offer more to stand out. Right now, with homes sitting about 54 days and nearly a third of listings taking a price cut, most buyers around here don't need to stretch.</p>",
      "<p>The first thing people get wrong: it's not an extra fee. That money goes toward your down payment or closing costs when the deal closes. It comes back to you in the math at the end.</p>",
      "<p>The second thing: you can get it back. If the inspection turns up a cracked foundation or a roof at the end of its life, and you walk away under your inspection contingency, your earnest money comes back. Same if the financing falls through under your financing contingency. But — and this is the part I want you to hear — you have to follow the deadline in the contract. Contingencies have clocks on them. Miss the deadline and the seller has a real argument that the money is theirs.</p>",
      "<p>Who holds it? Usually the title company, or sometimes the listing brokerage. It's not sitting in the seller's pocket while you wait for closing. It's held by a neutral party, and the purchase agreement spells out exactly who has it and when it's due — typically within a few days of acceptance. Have that money ready before you make the offer. I've watched buyers scramble for it, and scrambling is how mistakes happen.</p>",
      "<p>So the takeaway is simple: have your earnest money ready before you offer, know your contingency deadlines cold, and don't let anyone rush you past them. That's how you protect a few thousand dollars that should be yours either way.</p>",
      "<p>If you're thinking about buying in Highland, Munster, Crown Point, or anywhere in Lake County, call me and we'll talk through the offer before you write anything. That's the part I'm here for.</p>",
      SIGNOFF
    ]
  },
  "article-57": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "The Buyers Who Win in Spring Start in December",
    body: [
      "<p>Everyone waits for March. I get it — spring feels like buying season. The grass is back, the listings pile up, and the whole thing feels like it's supposed to start then.</p>",
      "<p>Here's what I've learned watching this market from Highland: the buyers who actually win in spring started in December.</p>",
      "<p>December is the quietest month in Northwest Indiana real estate, and quiet is an advantage if you use it right. Fewer buyers are out looking. The sellers who list now usually mean it — nobody puts their house on the market two weeks before Christmas unless they're serious. And you have time to think, which is the one thing you don't get in a March bidding war.</p>",
      "<p>So if you're planning to buy next year, here are the three things I'd do before Christmas.</p>",
      "<p>First, get pre-approved. Not pre-qualified, pre-approved. Know your real number before you fall for a house. There's nothing worse than touring a place in Munster, picturing your couch in the living room, and then finding out the payment doesn't work. A pre-approval takes a few days and it turns you from a looker into a buyer the minute the right house shows up.</p>",
      "<p>Second, watch the December listings. They won't be many, and that's the point. A house that hits the market in Highland or Crown Point in mid-December is usually priced by someone who wants it gone, not someone testing the water. October's numbers back this up — Lake County homes averaged 38 days on market and sold for 96.1% of asking, and Porter County was right there too at 37 days and 97.4%. That's not a frenzy and it's not a fire sale. It's a market with room to move if you're prepared.</p>",
      "<p>Third, drive your towns on a random Tuesday. Highland, Munster, Crown Point, Valpo — a neighborhood feels different at 7 PM on a weeknight than it does on a sunny Saturday afternoon. Where do people park? Is the street quiet or is it a cut-through? Is there a train horn at 11 PM? You can't learn any of that from a listing photo, and December gives you the time to learn it before you're under pressure.</p>",
      "<p>One more thing: rates are what they are right now — the 30-year fixed was 7.28% last week — and I don't pretend to know where they're going. What I do know is that the buyers who spent December getting ready are the ones who walk into spring with a pre-approval in hand, a short list of neighborhoods they actually know, and no surprises. That's worth more than guessing about rates.</p>",
      "<p>So use the quiet weeks. Get the boring stuff done now, while nobody's watching. Come March, you'll be glad you did.</p>",
      SIGNOFF
    ]
  },
  "article-56": {
    tag: "Market update",
    color: "#8E5AA8",
    title: "Lowell Just Took Three of the Five Biggest Sales in NWI",
    body: [
      "<p>I love this time of year for one reason: everybody's home, everybody's talking, and sooner or later somebody at the table asks about the housing market.</p>",
      "<p>So here's your conversation starter for today.</p>",
      "<p>Last week's five biggest home sales in Northwest Indiana totaled $4.84 million. All five were in Lake County. And Lowell — Lowell! — took three of the five spots.</p>",
      "<p>The top sale was a custom-built home in Graythorne Estates, a gated community in Lowell. $1,281,523. Four bedrooms, five baths, built in 2024 on a wooded acre. Sixteen-foot patio doors, radiant heat under the floors, a golf simulator suite with 14-foot ceilings. It sold for more than the $1.275 million asking price and went under contract in 26 days.</p>",
      "<p>Here's the part that tells you something about our market: the lot underneath that house last sold for $127,500 in 2023, before the home was built. Somebody saw what Lowell was becoming and got in early.</p>",
      "<p>The second-biggest sale was also in Lowell. A lakefront home on 6.45 wooded acres, $1.1 million, 6,097 square feet, with a heated pool, a screened gazebo, and — I'm not making this up — a treehouse with a zip line. It sold at full asking price the same day it was listed. Same day.</p>",
      "<p>Crown Point took the third spot with a $1 million sale in Ellendale Farm, a five-bedroom built in 2007. That house last sold for $515,000 back in 2012. And Munster rounded out the list with a $720,000 all-brick home in Briar Creek that last sold for $191,000 in 2017.</p>",
      "<p>I bring these up for a reason, and it's not to make anybody feel priced out. It's the opposite.</p>",
      "<p>Look at the pattern. The homes that sold fast and sold strong weren't the cheapest ones. They were the ones in the right spot, in good shape, priced honestly. The lakefront place in Lowell didn't need a price cut or a month of open houses. It was listed in the morning and gone by dinner.</p>",
      "<p>That's the whole market right now, top to bottom. Buyers are out there. They're just picky, and they can afford to be. If your house is the one they'd pick, it moves. If it's not, it sits — and about a third of the listings in Lake County right now have already had a price cut.</p>",
      "<p>So if you're thinking about selling next spring, the work starts now, not in March. Walk through your house like a buyer would. Fix the thing you've been meaning to fix. And if you're buying, don't sleep on Lowell. The rest of the Region is starting to notice what Lowell's been all along.</p>",
      "<p>Happy Thanksgiving. Enjoy the people at your table — and if the conversation turns to houses, you know where to find me.</p>",
      SIGNOFF
    ]
  },
  "article-55": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Bought a House in Northwest Indiana This Year? Do This Before December 31",
    body: [
      "<p>You're home for Thanksgiving. The turkey's in the oven, the game's on, and you've got five minutes. Spend them on the piece of paperwork that could save you $1,000 or more a year.</p>",
      "<p>It's the homestead deduction, and if you bought a house in Northwest Indiana this year, this one is on you. Indiana doesn't file it for you.</p>",
      "<p>Here's what it does. For the 2026 assessment, the standard homestead deduction takes $40,000 off your home's assessed value. Then the supplemental deduction takes another 40% off what's left. Run it on a $300,000 house: $300,000 minus $40,000 is $260,000, minus 40% of that is $104,000, and your taxable value lands around $156,000. Nearly half your assessed value, gone before the tax rate even applies. At local rates, that's easily $1,000-plus a year you keep.</p>",
      "<p>But — and this is the part that trips people up — you have to file for it. Form HC10, with your county auditor. It has to be signed and dated by December 31, and filed by January 5. You can usually do it online, by mail, or in person. Lake County, that's the Auditor's office in Crown Point. Porter County, it's 155 Indiana Ave in Valparaiso.</p>",
      "<p>Three things I tell every buyer at closing:</p>",
      "<p>First, check whether your closing paperwork already handled it. In a lot of Indiana closings, the sales disclosure form doubles as the homestead application. That's great — if it was actually marked that way. Call the auditor's office and confirm the deduction posted. Don't assume.</p>",
      "<p>Second, if you're closing in December, watch the deed recording. The form has to be signed by December 31, but if the deed doesn't get recorded in time, some counties will extend the filing window into January. Ask your auditor — don't guess.</p>",
      "<p>Third, don't put this off until the new year. Miss the deadline and the deduction doesn't start until the following year. That's a full year of savings, gone, because of a form that takes ten minutes.</p>",
      "<p>I know — nobody buys a house dreaming about tax forms. But this is the easiest money in homeownership. You already did the hard part. You bought the house. File the form, keep the money.</p>",
      SIGNOFF
    ]
  },
  "article-82": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Before You Cook Christmas Dinner, Go Find Your Fire Extinguisher",
    body: [
      "<p>Christmas week is when kitchens in Northwest Indiana work the hardest. Big meals, extra burners going, guests standing around talking while something fries. It's also when a small kitchen fire is most likely to catch you off guard.</p>",
      "<p>So today, before any of that starts, go find your fire extinguisher. Actually walk to it. If you had to think about where it is, that's your answer — move it somewhere you'll remember under pressure.</p>",
      "<p>Where it belongs: mounted near the kitchen exit, where you can grab it on your way out. Not over the stove. Not beside the stove. If the fire is on the stove, you should never have to reach through it to get the one tool that puts it out. And not buried under the sink behind the cleaning bottles, either. An extinguisher you have to dig for is an extinguisher you won't use in time.</p>",
      "<p>While you're standing there, give it the one-minute check. The gauge needle should sit in the green — red on either side means it needs service or replacement. The pin should be in place with the tamper seal unbroken. No dents, no rust, nozzle clear, nothing stacked in front of it. That's the whole inspection, and it's worth doing once a month, not just at Christmas.</p>",
      "<p>Check the date on the label while you're at it. If it's old, beat up, or the gauge is out of the green, replace it this week. A new one costs less than most of what's going on the Christmas table, and hardware stores in Highland, Munster, and Hammond all carry them.</p>",
      "<p>Now the part people get wrong. If grease in a pan catches fire, do not throw water on it, and do not pick the pan up and run for the door. Slide a lid over the pan, turn the heat off, and let it sit. That starves it. Water on burning grease just spreads it.</p>",
      "<p>If you do use the extinguisher, remember PASS: pull the pin, aim at the base of the fire — not the flames — squeeze the handle, and sweep side to side. Only on a small fire, only with your back to the exit, and only while someone else is getting people out and calling 911. If it's bigger than a pan or a wastebasket, skip the heroics. Get everybody out and let the fire department do their job.</p>",
      "<p>One more spot to check: the garage. If you keep one out there, same one-minute check. And ideally there's one on every level of the house, near the stairs or an exit.</p>",
      "<p>That's it. Find it, check the gauge, move it where it belongs. Ten minutes today beats hoping you remember on Christmas.</p>",
      SIGNOFF
    ]
  },
  "article-81": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Warming Up the Guest Room? Set the Space Heater Up Right.",
    body: [
      "<p>Every house has one. The bedroom at the end of the hall, over the garage, on the corner that takes the wind. In Highland, Munster, Hammond — doesn't matter. That room runs five degrees colder than the rest of the house, and this is the week somebody you love is sleeping in it.</p>",
      "<p>So out comes the space heater. Fine. But it is safe set up right and genuinely dangerous set up wherever it fits, plugged into whatever is close.</p>",
      "<p>Before you plug anything in, check the register. Is it open? Is a dresser parked in front of it, or a stack of gift bags, or the laundry basket that lives there now? You would be surprised how often the cold room is just a blocked vent and a closed door. Fix that first and you might not need the heater at all.</p>",
      "<p>If you do use one, here are the rules, and they are not complicated.</p>",
      "<p>Three feet. Clear space on every side — front, sides, and back. Bedding, curtains, clothes, wrapping paper, the pile of coats on the chair. Three feet is farther than you think, so actually look at it instead of eyeballing it.</p>",
      "<p>Wall outlet only. Plug it straight into the wall, never an extension cord, never a power strip. A heater pulls a heavy, steady load, and cords and strips are not built for it. If the plug or the outlet feels hot while it runs, turn it off and stop using that outlet until an electrician looks at it.</p>",
      "<p>Flat and stable. Hard floor, not the rug, not a nightstand, not the edge of the bed. If you are buying one, get the tip-over and overheat shutoffs. They cost about the same and they matter.</p>",
      "<p>And the rule that gets broken every December: turn it off when you leave the room, and turn it off before anybody goes to sleep. I know. The whole point was keeping the room warm overnight. Warm it up in the evening, shut it down at bedtime, and put an extra blanket on the bed. Your guest will be fine. A heater running unattended next to bedding is how a good Christmas turns into a story nobody wants to tell.</p>",
      "<p>One more thing, since guests are coming anyway: if that room is cold every single winter, that is worth knowing before you ever sell. Buyers notice the cold bedroom on a December showing the same way your guests do. Sometimes it is a register, sometimes it is insulation, sometimes it is a duct run that was never right. Better to find out on your schedule than during an inspection.</p>",
      "<p>Set it up right, warm the room, shut it off, add the blanket. Done.</p>",
      SIGNOFF
    ]
  },
  "article-79": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Your Real Christmas Tree Is Drying Out. Go Check the Stand.",
    body: [
      "<p>If you've got a real Christmas tree in the living room, I want you to do one thing before you finish reading this: go check the water in the stand.</p>",
      "<p>Not tonight. Not when you get around to it. Now, because if you're like most people, you filled it the day the tree went up, topped it off once, and haven't looked since. Meanwhile that tree has been sitting in a heated house in Northwest Indiana in December, with the furnace running around the clock, quietly drying out.</p>",
      "<p>Here's why it matters. A fresh, well-watered tree is hard to burn. A dry one goes up fast. The National Fire Protection Association puts it plainly: add water every day to keep the tree hydrated. Between 2020 and 2024, U.S. fire departments responded to an average of 143 home fires a year involving Christmas trees. Nearly half were electrical problems. About one in four was a heat source too close to the tree. Both of those numbers are preventable, and neither fix costs anything.</p>",
      "<p>So here's the two-minute check, this weekend, before the house fills up.</p>",
      "<p>First, the water. The base of the trunk should be under water at all times. If the stand is dry, fill it, and then make it a daily habit — same time as coffee works fine. Plain water is all it needs.</p>",
      "<p>Second, the needles. Run your hand along a branch. On a fresh tree, the needles bend and stay put. If they snap off and rain down on the floor, the tree is drying out past the point of no return. When a tree gets there, it comes down — even if Christmas isn't over, and even if it still looks fine from the couch.</p>",
      "<p>Third, the distance. Keep the tree at least 3 feet from anything that makes heat: fireplace, radiator, heat vent, candles, a space heater. In a lot of Highland, Munster and Hammond living rooms, the tree ends up squeezed into the corner right next to a vent because that's where it fits. Measure it. Three feet is farther than you think.</p>",
      "<p>Fourth, the lights. Unplug them when you go to bed and when you leave the house. Every night, every time. \"Just running to the store\" is exactly when nobody's home to catch a problem. And while you're at it, make sure the tree isn't blocking a door or the path out of the room.</p>",
      "<p>That's the whole list. Water, needles, distance, lights. A watering can and a tape measure.</p>",
      "<p>Real trees are worth it — the smell alone beats anything in a spray can. Just don't let yours spend Christmas week drying out in the corner unnoticed. Go check the stand.</p>",
      SIGNOFF
    ]
  },
  "article-78": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Your Ceiling Fan Has a Winter Setting. Flip It Before Christmas.",
    body: [
      "<p>Look up at your ceiling fan. Go ahead, I'll wait.</p>",
      "<p>If it hasn't moved since September, or it's still blowing air straight down on the couch, it's set up for July. And in Northwest Indiana in December, July settings don't do you any favors.</p>",
      "<p>Here's the part most people never hear: a ceiling fan is supposed to spin two different ways depending on the season. In summer, counterclockwise — looking up at it from below — so it blows air down and you feel a breeze. That's the whole point in summer. Moving air makes your skin feel cooler.</p>",
      "<p>Winter is the opposite. Flip it to clockwise, on low speed. Clockwise means the blades travel the same direction clock hands do, judged from underneath, looking up.</p>",
      "<p>Why bother? Because warm air rises. Your furnace heats the room, that warm air floats up, and a good chunk of it sits by the ceiling where nobody lives. The couch feels chilly, the thermostat says it's fine, and somebody cranks the heat. A fan running clockwise on low pulls air gently up through the middle of the room, pushing that warm layer out and down the walls — back to where people sit, slowly enough that you don't feel a draft. That's what the Department of Energy and ENERGY STAR both tell homeowners to do.</p>",
      "<p>The speed matters as much as the direction. Low. The lowest setting it has. Run it on medium or high in winter and you just get a cold breeze with extra steps. The test is simple: stand under it while it's running. If you feel air moving on your face, it's still in summer mode. In winter mode you should feel almost nothing directly underneath.</p>",
      "<p>Flipping it takes about two minutes. Most fans have a small slider switch on the fan body, just below the blades. Turn the fan off first, let the blades stop completely, then slide the switch the other way. Some newer fans do it from the remote or an app instead. Either way, that's it. No tools, no ladder gymnastics beyond reaching the switch.</p>",
      "<p>Where does this help most? Rooms with vaulted or high ceilings, where warm air gets stranded up top. And the room where everybody ends up after Christmas dinner next week — in most Highland, Munster and Hammond houses, that's the room with the fan in it.</p>",
      "<p>One honest limit: the fan doesn't make heat, and it won't fix a room that's cold because of bad windows or a furnace problem. It just puts the warmth you already paid for back down at couch level.</p>",
      "<p>So this weekend, before the house fills up, look up and flip the switch. Then set a reminder to flip it back when the weather turns in spring. Your fan has been able to do this the whole time. It was just waiting on you.</p>",
      SIGNOFF
    ]
  },
  "article-77": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Don't Run Your Oven's Self-Clean Cycle This Week",
    body: [
      "<p>Christmas is eight days out. If family is coming to your place in Highland, Munster, Hammond — anywhere around Northwest Indiana — you're probably looking at your kitchen right now and making a list.</p>",
      "<p>Cross one thing off it: running the oven's self-clean cycle.</p>",
      "<p>I know the temptation. The oven floor has a year of drips baked onto it, guests are coming, and there's a button that promises to fix it while you do something else. Push that button this week and you are gambling your Christmas dinner on the oldest parts in your oven.</p>",
      "<p>Here's what self-clean actually does. It locks the door shut and heats the inside to somewhere around 800 to 900 degrees, then holds it there for two to four hours until everything burned on turns to ash. That's far hotter, for far longer, than anything you cook. It's the hardest job the oven ever does.</p>",
      "<p>And the parts that fail under that heat aren't the ones you can see. The thermal fuse is a safety device that cuts power if things get too hot — once it blows, it doesn't reset, and the oven is just dead. The door lock motor sits right above all that heat, and when it gives up, the door can stay locked long after the oven cools down. The control board, the electronics behind the panel, cooks right along with everything else.</p>",
      "<p>None of that means self-clean breaks a healthy oven every time. It means the cycle finds the part that was already tired — and eight days before Christmas is exactly when you can't afford to find out which part that is. A fuse that dies in January is a repair visit. The same fuse dying this week is a ham with nowhere to go, and every appliance tech in Lake County already booked solid.</p>",
      "<p>Appliance repair folks say the same thing every holiday season: don't run self-clean within two weeks of a day you really need the oven. We're inside that window now.</p>",
      "<p>So clean it the boring way. Pull the racks, wipe out the loose stuff, use a little baking soda paste on the worst spots, and call it good. If your oven has a steam-clean cycle, that's the low-heat option made for exactly this. And if the grime really bothers you, put self-clean on the calendar for January, when a dead oven is an inconvenience instead of a family story.</p>",
      "<p>One more thing, if you're selling in the new year: same rule applies before listing photos. A clean oven photographs fine after a hand wipe. A locked oven door during a showing raises questions you don't want to answer.</p>",
      "<p>Nobody remembers a spotless oven floor. Everybody remembers the year Christmas dinner came from a neighbor's kitchen.</p>",
      SIGNOFF
    ]
  },
  "article-76": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Run the Guest Bathroom Before Your Guests Do",
    body: [
      "<p>Christmas is nine days out. If family is coming to your place in Highland, Munster, Hammond — anywhere around Northwest Indiana — here's a two-minute job to do this week, before anybody walks in with a suitcase.</p>",
      "<p>Go run the guest bathroom. All of it.</p>",
      "<p>Run the sink for about 30 seconds. Run the shower or tub for a minute. Flush the toilet. If there's a laundry sink that never gets used, run that too. Then take a pitcher of water down to the basement and pour it slowly into the floor drain.</p>",
      "<p>Here's why. Every drain in your house has a curved pipe under it called a trap. That curve holds a little water on purpose. The water is a seal — it's what stops sewer smell from traveling back up the drain and into the room.</p>",
      "<p>When a bathroom gets used every day, the trap refills itself and you never think about it. When a bathroom sits empty for a few weeks, that water slowly evaporates. Winter makes it worse, because your furnace is pulling moisture out of the air the whole time it's running. Once the trap is dry, there's nothing between your guest room and the sewer line but an open pipe.</p>",
      "<p>That's how a clean house ends up smelling like something is badly wrong. Nothing is broken. A drain just dried out.</p>",
      "<p>The basement floor drain is the one almost everybody forgets, because nothing ever pours water into it on purpose. It can sit dry for months. If your basement has a faint sewer smell you can't place, start there. A pitcher or two of water, poured in slow, refills the seal.</p>",
      "<p>Then wait a few minutes and check. If the smell fades, you found it and you fixed it for free. Put a note on the calendar to do it once a month through winter and you'll stay ahead of it.</p>",
      "<p>If the smell doesn't clear after you've refilled every drain — or if you hear gurgling from other fixtures when water runs — that's a different problem, and it's time to call a plumber instead of guessing.</p>",
      "<p>Same goes if you're getting a house ready to sell in January. A buyer walking into a bathroom that smells like sewer doesn't think \"dry trap.\" They think \"big plumbing problem,\" and they price that fear into their offer or just walk. Two minutes with the faucets running protects you from a conclusion that isn't true.</p>",
      "<p>So before the guests, before the listing photos, before any of it: run the water nobody's been running.</p>",
      SIGNOFF
    ]
  },
  "article-75": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "That House Has a Pool. In December, You Can't See It.",
    body: [
      "<p>Every winter, a few houses in Northwest Indiana hit the market with a pool out back, and every one of them has the same problem: you can't see the pool. It's under a cover until spring. You're being asked to buy something you can't look at.</p>",
      "<p>That doesn't mean you should skip the house. It means you shift from looking to asking.</p>",
      "<p>First, leave the cover alone. Pulling a winter cover back in the cold can tear it, dump snow and debris into the water, and leave you on the hook for the damage. You learn more from questions than from a peek.</p>",
      "<p>Second, ask for ages. How old is the liner, or the plaster if it's a concrete pool? How old are the pump, the filter and the heater? A liner, a pump and a heater each have a lifespan, and knowing where they are in it tells you a lot about what's coming.</p>",
      "<p>Third, ask who closed it. A pool closed by a service company usually comes with a record: chemicals, water level, lines blown out, what they noticed. A pool that was closed by the owner might be fine too, but you want to know. Ask for any service or repair records from the last few years, and ask straight out whether it's had a leak.</p>",
      "<p>Fourth, check the paperwork and the fence. Was the pool permitted? Does the fence and gate setup meet your town's rules? Every town in Lake County handles this through its own building department, so it's worth a call.</p>",
      "<p>Fifth, call your insurance agent before you make an offer. A pool can change your homeowner's policy and your liability coverage, and you want that number before you commit, not after.</p>",
      "<p>Last, talk with your agent about how to handle a pool you can't inspect yet. A general home inspection in December won't tell you much about it, so plan for a pool check once it can be opened, and work out how that fits your offer and timeline.</p>",
      "<p>A pool can be the best part of a house or the most expensive surprise in it. In winter, the only way to know which is to ask the right questions.</p>",
      SIGNOFF
    ]
  },
  "article-74": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Your Dryer Is Working Harder Than It Should. Check the Vent Outside.",
    body: [
      "<p>Here is a two-minute check you can do today, no tools needed. Start your dryer. Walk outside to where it vents — on a lot of our brick ranches in Highland, Griffith, and Hammond, that's a white flap on a side wall, not far from the laundry room. Watch it while the dryer runs.</p>",
      "<p>The flap should push open and you should feel warm air coming out with some force. If it barely lifts, flutters, or you see lint hanging around the edges, your vent run is clogged. That is not a small thing, and December is exactly when it matters most.</p>",
      "<p>The U.S. Fire Administration found that failure to clean was the leading factor in 31% of home clothes dryer fires. Dryer fires also peak in winter. Think about why: heavier clothes, more loads, blankets and towels going through constantly, and a vent run nobody has looked at since the dryer was installed.</p>",
      "<p>Cleaning the lint screen after every load is the habit everyone knows. It is not enough on its own. Fine lint gets past the screen and builds up inside the duct, especially where the run bends, sags, or stretches a long way to reach an outside wall. A crushed or kinked flexible duct behind the dryer makes it worse — and in plenty of Northwest Indiana homes, that duct has been shoved back and forgotten for years.</p>",
      "<p>The warning signs inside the house are just as clear. Clothes taking two cycles to dry. The top of the dryer feeling hot to the touch. A burning smell while it runs. Lint collecting around the door seal. Any one of those means stop guessing and get the vent cleaned.</p>",
      "<p>Here is my honest take: if your vent run is short and straight, a brush kit from the hardware store can handle it. If it runs up through a wall, across a ceiling, or out a second-story wall like a lot of newer builds in Schererville, Dyer, and St. John, pay a pro. The cleaning costs far less than a new dryer — and it is not in the same conversation as a fire.</p>",
      "<p>And one rule worth keeping: do not run the dryer when you leave the house or go to bed. If something goes wrong, you want to be home and awake to catch it.</p>",
      "<p>Do the flap check today. Two minutes, outside, while a load runs. If the air is weak, you have your answer.</p>",
      SIGNOFF
    ]
  },
  "article-73": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Turn Everything Off. Then Watch Your Water Meter.",
    body: [
      "<p>Here's a test I wish every homeowner in Northwest Indiana would run once a year. It costs nothing, it takes two minutes of actual effort, and it can save you real money.</p>",
      "<p>Turn off everything that uses water. Every faucet. The washer, the dishwasher — make sure they're done, not mid-cycle. Don't flush. Then go find your water meter. In a lot of Highland, Munster, and Hammond homes, it's on a basement wall right where the main line comes in from the street.</p>",
      "<p>Now look at it. Most meters have a little dial or a small spinning indicator that moves when water is flowing. If everything in your house is off and that dial is still creeping, water is going somewhere it shouldn't.</p>",
      "<p>Want to be sure? Write down the reading, wait two hours without using any water, and read it again. That's the EPA's own test. If the number changed, you probably have a leak.</p>",
      "<p>How big a deal is this? The EPA's WaterSense program says the average household leaks nearly 10,000 gallons a year. That's not a burst pipe. That's the quiet stuff — and the quiet stuff is exactly what this test catches.</p>",
      "<p>The number one suspect is your toilet. A worn flapper — the rubber seal in the tank — can leak water into the bowl all day without making a sound. Here's how to check: put a few drops of food coloring in the tank, wait 10 minutes without flushing, and look in the bowl. Color in the bowl means the flapper isn't sealing. Flush right after so the dye doesn't stain anything. A new flapper is a cheap part and a ten-minute fix.</p>",
      "<p>While you're at it, walk the house. Look under every sink. Check around the water heater. Listen for a toilet that refills itself for no reason. Check the hose bibs outside, especially after the kind of cold we've had — a split pipe doesn't always announce itself right away.</p>",
      "<p>One more clue: your water bill. If a winter month jumps compared to the same month last year, and you weren't filling a pool in January, something's running that shouldn't be.</p>",
      "<p>If the meter test says you have a leak and you can't find it, that's when you call a plumber — and now you're calling with information instead of a guess. That alone can save you the cost of a fishing expedition.</p>",
      "<p>Two minutes, no tools, and you'll know something about your house you didn't know this morning. Run it this weekend and tell me what you find.</p>",
      SIGNOFF
    ]
  },
  "article-72": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Winter Is the Best Time to Test Your House for Radon. Here's Why.",
    body: [
      "<p>Most winter home checks are about things you can see. Ice on the roof. Water in the basement. A furnace making a noise it didn't make last year.</p>",
      "<p>Radon isn't one of those. You can't see it, you can't smell it, and your house won't give you any sign it's there. It's a gas that forms in the soil, works its way up, and slips into the house through cracks and gaps in the foundation. Once it's inside, it just sits in the air you breathe. Testing is the only way to know whether your house has a problem.</p>",
      "<p>And here's the part that makes December useful: winter is the best time to test. A short-term radon test wants closed-house conditions — windows shut, doors shut except for normal coming and going. In Northwest Indiana in December, your house is already living that way. You're not doing anything special. You're just using the season.</p>",
      "<p>The test itself is about as simple as home projects get. Pick up a short-term kit, set it in the lowest level of the house you actually spend time in — the finished basement, or the first floor if there's no basement living space. Keep it away from drafts and exterior doors, follow the days listed on the box, then seal it up and mail it to the lab. That's it. No tools, no contractor, no hole in anything.</p>",
      "<p>Then you get a number, measured in pCi/L. Here's how to read it. The EPA recommends fixing your home if the level is 4 pCi/L or higher. Between 2 and 4, they recommend seriously considering it, because there's no level that's proven completely safe. Under 2, you can relax and retest down the road, especially after any big renovation.</p>",
      "<p>If your number comes back high, don't panic and don't ignore it either. Radon is fixable. A certified mitigator installs a vent system that pulls the gas out from under the foundation and sends it outside before it gets into your living space. It's a known problem with a known solution — which is exactly why finding out early matters.</p>",
      "<p>That last part is worth thinking about if selling is anywhere in your future. A high radon reading that shows up during a buyer's inspection becomes a negotiation under time pressure. The same reading found this winter, on your own schedule, is just a project you handle and document. Same house, same fix, completely different stress level.</p>",
      "<p>So here's my ask for this weekend: if you've never tested, or you honestly can't remember when you last did, grab a kit and start it. Five minutes of effort, and you'll know something real about the air in your house.</p>",
      SIGNOFF
    ]
  },
  "article-71": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Your Sump Pump Is the One Thing in Your Basement You Forget Until It Matters",
    body: [
      "<p>December in Northwest Indiana has a rhythm: freeze, thaw, freeze again. Snow melts on a 40-degree afternoon, the ground is still frozen solid underneath, and all that water has nowhere to go except down — and sometimes, into your basement.</p>",
      "<p>That's when your sump pump earns its keep. And it's the one thing in the house most of us never think about until the carpet's wet.</p>",
      "<p>Here's the five-minute check I'd do this weekend.</p>",
      "<p>First, go look at the pit. Lift the lid and make sure the float moves freely — no cords, no debris, nothing leaning against it. A stuck float is a pump that never turns on, and you won't know until the water's already rising.</p>",
      "<p>Second, test it. Pour a bucket of water into the pit and listen for the pump to kick on. You should hear it run, then shut off once the water's gone. If it runs and runs, or doesn't start at all, that's your answer — get someone out to look at it before the next thaw, not after.</p>",
      "<p>Third — and this is the one most people skip — walk outside and find where the discharge pipe ends. If it's frozen shut, the pump can run all day and the water still ends up back in your basement. If it's dumping right against the foundation, same problem, slower. The pipe should send water well away from the house, and it should be clear of snow and ice.</p>",
      "<p>One more thing worth knowing: your pump needs power to run, and winter storms are exactly when power goes out. If your basement has a history of water, a battery backup is worth a conversation with a plumber. Not a sales pitch — just the thing that keeps working when the lights don't.</p>",
      "<p>Most flooded basements I hear about aren't a broken pump. They're a frozen discharge line, a stuck float, or a pump nobody tested since last spring. Five minutes now beats a wet basement in January.</p>",
      "<p>Go look at yours this weekend. You'll be glad you did.</p>",
      SIGNOFF
    ]
  },
  "article-70": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Your Water Heater Picks the Coldest Night of the Year to Quit",
    body: [
      "<p>Water heaters never quit on a nice Tuesday in May. They quit at 2 a.m. in January, when it's 20 degrees outside and the shower goes cold halfway through. I don't know why it works that way. It just does.</p>",
      "<p>So every December is a good time to spend five minutes with yours. That's it. Five minutes, once a year, and it tells you almost everything you need to know.</p>",
      "<p>First, look at the base. Any rust, any damp spot, any little puddle that wasn't there before — that's your water heater telling you it's on borrowed time. A tank doesn't get better from here. It just gets worse, usually at the worst possible moment.</p>",
      "<p>Second, listen to it while it's heating. If it pops or rumbles like a coffee pot, that's sediment built up on the bottom. The tank is working harder than it should, burning more energy, wearing itself out faster. It's not an emergency today. It's a warning.</p>",
      "<p>Third, check the sticker. There's a label on the side with the manufacture date. Most tanks last about 8 to 12 years. If yours is 10 or older, you're not in trouble — you're just on the clock. And knowing that now, in December, is worth a lot more than finding out in February.</p>",
      "<p>Fourth, look around it. If you've got boxes stacked against it, paint cans on top of it, or a pile of stuff blocking the vents, clear it. The thing needs air, and if something ever goes wrong you want to reach the shutoff without moving a mountain first.</p>",
      "<p>That's the whole check. If everything looks fine, you're done until next year. If the base is rusty or the sticker says it's older than your car, start planning now. Get a couple quotes while you can pick the day. Figure out what size and type you have — snap a photo of the label and keep it on your phone, because the day it quits is not the day you want to be guessing.</p>",
      "<p>Snow's coming Monday and the lows drop into the 20s next week. Go look at yours this weekend, before the cold does the deciding for you.</p>",
      SIGNOFF
    ]
  },
  "article-69": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Your Attic Is Supposed to Be Cold",
    body: [
      "<p>Here's something that sounds backwards: your attic is supposed to be cold in the winter.</p>",
      "<p>The attic sits above the insulation, outside the heated part of the house. When it's cold up there, the snow on your roof stays put until the weather melts it evenly. When it's warm up there, the snow melts from underneath, the water runs down to the cold edge of the roof, refreezes, and builds an ice dam. And an ice dam is just a pile of ice holding back a little pond of water — and shingles are made to shed water running downhill, not to hold back a pond.</p>",
      "<p>So on a cold day, pop your head up there and look around. It takes five minutes.</p>",
      "<p>First, look for frost. If you see a white coating on the underside of the roof deck, or little frosty tips on the nails poking through, warm, damp air from the house is getting in and not getting out. That frost melts when the temperature climbs, drips onto your insulation and drywall, and gets blamed on a roof leak that isn't a leak at all.</p>",
      "<p>Second, find your bathroom fan. Follow the duct and see where it ends. In a lot of older houses around here, it just stops in the attic. That means every shower dumps a cloud of warm, wet air right onto the cold roof deck. If yours ends in the attic, getting it vented outside is one of the best fixes you can make. Same goes for the dryer vent — that one should never end in the attic either.</p>",
      "<p>Third, look at the soffit vents — the little vents under the eaves, around the edge of the roof. They let cold air in low and push damp air out high, usually through a ridge vent at the peak. Don't cover them with insulation. I know it feels wrong to let cold air into the top of your house on purpose, but blocking those vents traps the moisture up there, and that's what makes the frost and the ice dams.</p>",
      "<p>Fourth, look at the insulation itself. You want a nice even blanket across the attic floor, all the way out to the edges, without thin spots or gaps around light fixtures and the attic hatch. If you can see bare spots or the insulation looks dark and dirty in places, that's air leaking through from the rooms below. The hatch is a classic one — it's basically a hole in your ceiling with a piece of plywood over it.</p>",
      "<p>None of this is a big project. It's a flashlight, a ladder, and five minutes on a cold afternoon — and a cold, dry attic is a roof that lasts.</p>",
      SIGNOFF
    ]
  },
  "article-68": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Your House Is Too Dry (or Too Wet) This Winter. Here's How to Tell.",
    body: [
      "<p>Winter in Northwest Indiana is hard on a house in a way most people never think about. It's not just the snow on the roof. It's the air inside.</p>",
      "<p>The furnace runs all day and dries everything out. Then a cold snap rolls in off the lake and any moisture in the house heads straight for the coldest surface it can find, which is usually your windows. Most homes around here swing between too dry and too wet all winter long.</p>",
      "<p>Here's how to tell which one you've got.</p>",
      "<p>Too dry looks like static shocks every time you touch a doorknob, cracked lips, a scratchy throat in the morning, and little gaps opening up between hardwood boards. Trim can shrink and doors can start to rattle in their frames. Wood is basically giving up its water to the air.</p>",
      "<p>Too wet looks like water or frost on the inside of your windows, a musty smell in a closet or corner, black spots on the window sills, and peeling paint near the bathroom ceiling. That's the one I'd worry about more, because wet wood and drywall turn into mold and rot.</p>",
      "<p>The fix starts with a hygrometer. It's a small gauge you can grab at any hardware store, and it tells you the humidity in the room. I'd aim for about 30 to 40 percent most of the winter. When it drops near zero outside, go lower, closer to 30 or even the high 20s. If the windows are sweating, that's your house telling you to turn it down.</p>",
      "<p>If you have a whole-house humidifier on the furnace, find the dial and check it. A lot of them get set once and forgotten. Change the pad every season too, because a crusty old pad doesn't do much.</p>",
      "<p>If the house is too wet, run the bathroom fan during showers and for 20 minutes after. Use the range hood when you cook. Don't push furniture right up against cold exterior walls, and keep the floor vents open and clear so warm air reaches the windows.</p>",
      "<p>None of this is fancy. It's ten minutes and a cheap gauge, and it can save your floors, your windows, and your trim from a long winter.</p>",
      SIGNOFF
    ]
  },
  "article-67": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Selling This Winter? Your House Has to Look Good at 4:30 in the Afternoon",
    body: [
      "<p>Here's something sellers forget in December: most of your showings will happen in the dark.</p>",
      "<p>The sun sets before 4:30 now. A buyer pulling up to your house in Highland or Munster at 5 o'clock isn't seeing the yard or the fresh paint. They're seeing the porch light, the glow in the windows, and whether the walk looks safe to cross. That first look happens in about ten seconds, and you don't get it back.</p>",
      "<p>So if you're selling this winter, forget the big projects. Get the light right.</p>",
      "<p>Turn on every light before a showing. Not just the overheads — the lamps, the under-cabinet lights in the kitchen, the light over the stove. A house that buyers have to light room by room feels empty. A house that's already lit feels lived in.</p>",
      "<p>Put the lamps on timers. You don't want to be racing home from work to flip switches before a 5:30 showing, and you definitely don't want a buyer walking into a dark house because you got stuck on the Borman. Timers are a few dollars and they solve the whole problem.</p>",
      "<p>Match your bulbs. Walk through the house and look at the color of the light. If the living room is warm and the kitchen is that cold blue-white, it looks patchy and unfinished. Warm white everywhere. It costs almost nothing and it makes every room feel like the same house.</p>",
      "<p>Then step outside and look at your own front door the way a buyer would. Is the porch bulb burned out? Is the walk shoveled and salted? Is there a mat and a place to put wet boots just inside the door? In winter, the entry is the first room of the house. Boots, coats, salt stains — that's all normal life, but a buyer notices it in the first minute, so give them somewhere for it to go.</p>",
      "<p>And keep the heat steady. Not blasting, just comfortable. A buyer who walks into a cold house starts wondering about the furnace, even when the furnace is fine. Warm air and warm light together tell them this house takes care of people.</p>",
      "<p>One more thing, and it matters more in winter than any other season: take the listing photos on a bright day, with every light on inside. The photos are what get a buyer to book the showing in the first place, and in December they're doing most of the selling before anyone ever pulls into the driveway.</p>",
      "<p>Winter sellers get fewer showings than spring sellers. That's just how it is. But the buyers who are out in December are serious — nobody tours houses in the cold for fun. So make every showing count. Light the house like someone's coming home to it, because that's exactly what the buyer is trying to picture.</p>",
      SIGNOFF
    ]
  },
  "article-66": {
    tag: "Home buying tips",
    color: "#2E6FA8",
    title: "Hammond Has 86 Houses for Sale. Here's How I'd Buy One of Them.",
    body: [
      "<p>Hammond has 86 houses for sale right now.</p>",
      "<p>Let that sink in. A whole city — Robertsdale, Woodmar, Hessville, all of it — and 86 listings. A year ago it was 123. New listings are down almost 18% this year, so the buyers already looking are competing for a smaller pool.</p>",
      "<p>Here's the part that surprises people: prices didn't jump. The typical Hammond home sold for $195,900 in October, about $4,000 less than a year earlier. What changed is how the sale goes. Last October, sellers got 93.6% of their asking price. This October they got 96.5%. Homes went from listing to sale in 27 days instead of 36.</p>",
      "<p>That's roughly $5,700 on a median-priced home that used to come off the price during negotiation and now doesn't. You're not negotiating against high prices in Hammond. You're negotiating against a short list.</p>",
      "<p>So how do you actually buy one? Don't start by scrolling listings. Start by picking your era.</p>",
      "<p>Hammond's neighborhoods were built in different decades, and that matters more than the listing photos. Robertsdale is 1920s-30s bungalow country. Woodmar was planned in the 1920s around garden blocks, full of brick Tudors. Hessville is split by the Norfolk Southern tracks, prewar on one side and postwar on the other. South Hammond runs from 1920s homes near 165th Street to postwar housing farther south. North and Central Hammond, around Calumet and Hohman, are the oldest blocks.</p>",
      "<p>A 1926 bungalow and a 1950s Hessville house can list for the same price and need completely different things after closing. Pick the era that fits your repair budget, not just your taste.</p>",
      "<p>Then do three things before the right one shows up:</p>",
      "<p>First, get pre-approved. Twenty-seven days from listing to sale leaves no room to start paperwork after you've already fallen for a house.</p>",
      "<p>Second, know your number and your walk-away. At 96.5% of asking, the old \"offer 10% under and meet in the middle\" play doesn't work. Come in strong and clean — a shorter inspection window, a flexible closing date. Don't waive the inspection.</p>",
      "<p>Third, set your alerts and be ready to tour the week a house lists, not the weekend after. With 1.8 months of supply, the good ones don't wait.</p>",
      "<p>One more thing: Hammond's Homebound program lists up to $10,000 in down payment help toward an existing home — close to the gap you can no longer count on negotiating away. Confirm eligibility with the city and your lender.</p>",
      "<p>If you already own in Hammond, flip the whole thing around. You're selling into one of the thinnest markets in Lake County, and your home's condition will shape your price more than the market will.</p>",
      "<p>Hammond is still the cheapest way into Lake County homeownership, and right now it's also the fastest-moving. The buyers who win there aren't the ones offering the most money. They're the ones who knew what they wanted before the listing ever went live.</p>",
      SIGNOFF
    ]
  },
  "article-65": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Heading Out of Town for the Holidays? Set Your House Up Before You Go",
    body: [
      "<p>December is the month half of Northwest Indiana seems to leave town. Kids are out of school, the in-laws are a state away, and suddenly your house is sitting empty for four or five days in the coldest stretch of the year.</p>",
      "<p>An empty house in December is fine — as long as you set it up before you go. Here's the ten-minute walk-through I recommend before you lock the door.</p>",
      "<p><strong>First, the heat.</strong> Don't turn it off, and don't drop it to 50 to save a few bucks. Keep it at 55 or higher. That's the line that keeps your pipes from freezing when the temperature drops overnight, and a burst pipe in an empty house is the kind of thing you find out about from a neighbor calling you, not from walking in the door.</p>",
      "<p><strong>Second, the water.</strong> Shut off the water to the washing machine hoses. Those rubber hoses are one of the most common leak sources in a house, and they love to let go when nobody's home to hear it. If you're going to be gone more than a few days, shutting off the main is worth considering too — just know where it is before you need it.</p>",
      "<p><strong>Third, make the house look lived in.</strong> Put a couple of lights on timers, inside and out. A house sitting dark for a week is obvious from the street. Timers are cheap, they take five minutes to set, and they do more for security than almost anything else.</p>",
      "<p><strong>Fourth, the mail and the packages.</strong> Hold the mail while you're gone, and ask a neighbor to grab anything that shows up anyway. Same goes for the driveway — if it snows while you're away and nobody touches it, that's a billboard that says nobody's home. A neighbor with a shovel is the best security system there is.</p>",
      "<p><strong>Fifth, the key.</strong> Leave one with someone you trust. Not under the mat, not in the fake rock, not in the mailbox. With a person. If something goes wrong — a leak, a furnace that quits, a package that needs bringing in — that person is the difference between a small fix and a disaster you drive home to.</p>",
      "<p><strong>One more thing before you go:</strong> check the water heater. If it has a vacation mode, use it. If it doesn't, turning it down a notch while you're away is fine — just don't turn it off completely in a cold house.</p>",
      "<p>That's it. Heat, water, lights, mail, key. Ten minutes, and you can actually relax on the trip instead of wondering what your house is doing without you.</p>",
      "<p>If you're staying home this year, enjoy the quiet week — December in Northwest Indiana is slow for a reason, and slow is good.</p>",
      SIGNOFF
    ]
  },
  "article-64": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "After the First Big Snow, Take a Lap Around Your House",
    body: [
      "<p>The first real snow of the season is when small problems around a house show up. Most of them take a few minutes to fix with a shovel and a pair of gloves. So after the plows go by, put your boots on and take a lap around the outside of your house. Here's what to check.</p>",
      "<p>1. Furnace and water heater vents. A lot of newer high-efficiency furnaces and water heaters vent through two white plastic pipes that come out of a side wall, usually close to the ground. One pulls air in, and the other pushes exhaust out. If a drift covers them, the furnace may shut itself off to stay safe, or exhaust can back up. Clear the snow around both pipes by hand, and check them again after windy nights. Not sure where yours are? Find out today, before you need to know.</p>",
      "<p>2. Dryer vent. Find the flap on the outside wall and make sure snow or ice isn't holding it shut. A blocked dryer vent traps heat and lint, and you don't want either one.</p>",
      "<p>3. Gas meter. Keep snow off the meter and the pipes going into it. If ice builds up, brush it off gently with a broom. Never chip at it with a shovel, and never kick it. If you smell gas, leave the house and call your gas company from outside.</p>",
      "<p>4. Foundation and window wells. When you shovel the walk, throw the snow away from the house, not up against it. Snow piled on the foundation or packed into window wells turns into water at your basement wall when it melts.</p>",
      "<p>5. Downspouts. Make sure the extensions are still attached and not buried. When the melt comes, you want that water carried away from the house, not dumped next to it.</p>",
      "<p>6. Go easy on the salt. Rock salt is hard on newer concrete and on the garage floor, where it drips off the car. On steps and walks, sand or a pet-safe ice melt is gentler, and it's easier on your dog's paws.</p>",
      "<p>7. Low roof edges. If heavy snow is sitting on a low roof edge or over a porch, pull it down with a roof rake while you stand on the ground. Do not climb onto an icy roof. Nothing on that list is worth a fall.</p>",
      "<p>That's the whole lap. Here in Northwest Indiana we'll get plenty more snow before spring, so make it a habit after every big storm.</p>",
      "<p>If you're thinking about buying or selling in Indiana this winter, or just have a question about your house, reach out anytime.</p>",
      SIGNOFF
    ]
  },
  "article-63": {
    tag: "Homeowner tips",
    color: "#3E8E5A",
    title: "Before You Light the First Fire of the Season",
    body: [
      "<p>December is fireplace season in Northwest Indiana, and the first fire of the year is one of the best nights a house can give you. It is also the one night a year when the boring checks matter most, because everything you skip shows up fast once there's a real fire going.</p>",
      "<p>Start with the damper. Open it all the way — not halfway, not \"I think it's open.\" Then shine a light up the flue and look. You're looking for a bird's nest, a pile of leaves, or a damper that won't budge. If you can't see daylight up there, don't light it yet. That's a chimney sweep's job, not a match's job, and a blocked flue sends smoke straight back into your living room.</p>",
      "<p>Next, test your smoke and carbon monoxide detectors. Just press the button on each one. If one doesn't chirp, fix that before the fire, not after. A fireplace and a furnace running together on a cold night are exactly when a carbon monoxide detector earns its keep, and a detector with a dead battery is just a plastic circle on the ceiling.</p>",
      "<p>Burn dry wood only. Seasoned wood catches cleanly and burns hot. Wet wood hisses, smokes, and coats the inside of your chimney with creosote — the sticky stuff chimney fires are made of. If a log hisses when it catches, set it aside. And never burn trash, treated lumber, or painted wood. Treated wood puts chemicals in the smoke, and wrapping paper flares fast and throws sparks up the flue.</p>",
      "<p>Put the screen back on before you light it, and keep everything flammable well back from the hearth — blankets, stockings, the pile of gifts waiting to be wrapped. A spark only needs one soft landing spot. And when the fire is done, let the ashes cool completely before you scoop them out, into a metal can, stored outside and away from the house. Ashes can hold heat far longer than they look like they should.</p>",
      "<p>None of this is about being afraid of your fireplace. It's about the first fire being a good one instead of a smoky one. Ten minutes of checking, and then you get the part that makes December worth it — the room warm, the fire going, and nothing to worry about. If anything up there doesn't look right, or the fireplace hasn't been used in years, have a chimney sweep look at it before the season gets going. That's what they're for.</p>",
      SIGNOFF
    ]
  }
};

(function () {
  var backdrop = document.getElementById("dialog-backdrop");
  var dialogTag = document.getElementById("dialog-tag");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogBody = document.getElementById("dialog-body");
  var closeBtn = document.getElementById("dialog-close");
  var lastFocused = null;

  function openArticle(id) {
    var a = ARTICLES[id];
    if (!a) return;
    lastFocused = document.activeElement;
    dialogTag.textContent = a.tag;
    dialogTag.style.color = a.color;
    dialogTitle.textContent = a.title;
    dialogBody.innerHTML = a.body.join("\n");
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeDialog() {
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  document.querySelectorAll(".read-link").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openArticle(btn.getAttribute("data-article"));
    });
  });

  closeBtn.addEventListener("click", closeDialog);

  backdrop.addEventListener("click", function (e) {
    if (e.target === backdrop) closeDialog();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !backdrop.hidden) closeDialog();
  });

  // Blog organization: topic filters + show 12 at a time.
  var TOPIC_OF = {
    "home buying tips": "buying", "buying": "buying", "first-time buyers": "buying",
    "market update": "market",
    "homeowner tips": "owning", "home inspection": "owning",
    "choosing a town": "towns", "neighborhood spotlight": "towns", "investors": "towns"
  };
  var TOPICS = [
    ["all", "All"], ["buying", "Buying a home"], ["market", "Market updates"],
    ["owning", "Owning your home"], ["towns", "Towns & investing"]
  ];
  var PAGE = 12;
  var grid = document.querySelector("#blog .card-grid");
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
    cards.forEach(function (c) {
      var t = c.querySelector(".card-tag");
      var key = t ? t.textContent.trim().toLowerCase() : "";
      c.setAttribute("data-topic", TOPIC_OF[key] || "buying");
    });
    var activeTopic = "all";
    var shown = PAGE;

    var bar = document.createElement("div");
    bar.className = "blog-filters";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Filter posts by topic");
    TOPICS.forEach(function (t) {
      var count = t[0] === "all" ? cards.length : cards.filter(function (c) {
        return c.getAttribute("data-topic") === t[0];
      }).length;
      if (!count) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "filter-btn";
      b.setAttribute("data-topic", t[0]);
      b.textContent = t[1] + " (" + count + ")";
      b.addEventListener("click", function () {
        activeTopic = t[0];
        shown = PAGE;
        render();
      });
      bar.appendChild(b);
    });
    grid.parentNode.insertBefore(bar, grid);

    var more = document.createElement("button");
    more.type = "button";
    more.className = "load-more";
    more.addEventListener("click", function () {
      shown += PAGE;
      render();
    });
    grid.parentNode.insertBefore(more, grid.nextSibling);

    function render() {
      var match = cards.filter(function (c) {
        return activeTopic === "all" || c.getAttribute("data-topic") === activeTopic;
      });
      cards.forEach(function (c) { c.hidden = true; });
      match.slice(0, shown).forEach(function (c) { c.hidden = false; });
      var left = match.length - shown;
      more.hidden = left <= 0;
      more.textContent = "Show more posts (" + Math.max(left, 0) + " more)";
      bar.querySelectorAll(".filter-btn").forEach(function (b) {
        var on = b.getAttribute("data-topic") === activeTopic;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }
    render();
  }

  // Shared links like #article-65 open that post directly.
  function openFromHash() {
    var id = (location.hash || "").replace("#", "");
    if (/^article-\d+$/.test(id) && ARTICLES[id]) {
      var blog = document.getElementById("blog");
      if (blog) blog.scrollIntoView({ block: "start" });
      openArticle(id);
    }
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();

  // Smooth scrolling for anchor links.
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", a.getAttribute("href"));
      }
    });
  });

  // Active nav highlighting on scroll.
  var sections = ["home", "blog", "about", "follow", "contact"];
  var navLinks = document.querySelectorAll(".nav-link");
  function highlight() {
    var current = "home";
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 120) current = id;
    });
    navLinks.forEach(function (l) {
      l.classList.toggle("active", l.getAttribute("href") === "#" + current);
    });
  }
  document.addEventListener("scroll", highlight, { passive: true });
  highlight();
})();

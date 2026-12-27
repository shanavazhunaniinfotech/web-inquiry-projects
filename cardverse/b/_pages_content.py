# Page content for _build_pages.py (run that file, not this one).
SU = '../signup/'

# ================================================================= SHOP
page('marketplace', 'Marketplace', 'Browse graded cards, raw cards and sealed boxes from UK collectors. Buy now, bid or make an offer.',
    hero(['The', 'o:Market', 'g:place'], 'Graded cards, raw cards and sealed boxes from collectors across the UK. Buy now, bid, or make an offer.',
         btn('Sell your cards', '../sell/') + btn('Check a price', '../comps/', True), slabs('L1', 'L9', 'L5'), 'tight')
    + sec('<div data-catalog="marketplace"></div>', True, 'browse', 'x-top')
    + rail('Ending <span class="g">soon.</span>', 'auctions', allk('See all auctions', '../auctions/'))
    + STRIP
    + ask([
        ['How do I make an offer?', 'Open any card and choose Make an offer. The seller has 24 hours to accept, decline or send a counter offer.', 'tag', '#browse', 'Browse the cards'],
        ['What do the grades mean?', 'Grading companies score a card from 1 to 10 on its corners, edges, surface and centring. A 10 is as close to perfect as it gets.', 'star', '../grading-guide/', 'Read the grading guide'],
        ['When does the seller get paid?', 'When you and the seller are both happy with the sale. Until then your payment is held.', 'lock', '../buyer-protection/', 'See buyer protection'],
        ['How do I know a price is fair?', 'Every graded card shows recent sales for the same card and grade, so you can compare before you buy.', 'bars', '../comps/', 'Open Comps'],
        ['Can I sell here too?', 'Yes. Listing is free and any fee is shown before you publish.', 'bag', '../sell/', 'Start selling']])
    + JOIN, 'Marketplace')

page('auctions', 'Auctions', 'Timed card auctions with automatic bidding and fair finishes.',
    f'<section class="x-hero tight"><div class="b-wrap x-hg lot"><div class="x-hl">{h1("Going.", "o:Going.", "g:Gone.")}<p class="b-lead">Set your top bid and we bid for you, only as much as it takes. A late bid adds time, so nobody wins by a sniped second.</p><div class="b-ctas">{btn("See all lots", "#lots", arrow=True)}{btn("Auction your card", "../sell/", True)}</div></div><div class="x-vis" id="nextLot"></div></div></section>'
    + sec('<div data-catalog="auctions"></div>', True, 'lots', 'x-top')
    + sec(sh('How bidding <span class="g">works.</span>') + '<div class="a-demo" id="bidDemo"></div>')
    + STRIP
    + ask([
        ['What is a maximum bid?', 'It is the most you are happy to pay. We keep it private and raise your bid in small steps, only when someone bids against you.', 'gavel', '#lots', 'See live lots'],
        ['What if someone bids at the last second?', 'A bid in the final minutes adds extra time to the clock, so everyone gets a fair chance to reply.', 'clock', '#lots', 'See live lots'],
        ['When do I pay if I win?', 'Within 48 hours. Your payment is then held until you and the seller are both happy.', 'lock', '../buyer-protection/', 'See buyer protection'],
        ['Can I cancel a bid?', 'A bid is a promise to buy, so please bid carefully. If you made a genuine typing mistake, contact support straight away.', 'chat', '../contact/', 'Contact support']])
    + JOIN, 'Marketplace')

page('card', 'Card', 'Card details, recent sale prices and buyer protection.', '<div id="cardPage"></div>' + STRIP + '<div id="cardMore"></div>' + JOIN, 'Marketplace')

page('search', 'Search', 'Search cards, sellers, shows and competitions.', '<div id="searchPage"></div>' + JOIN)

page('seller', 'Seller', 'A Hobby Index seller: cards for sale, shows and reviews.', '<div id="sellerPage"></div>' + STRIP + JOIN, 'Community')

page('sell', 'Sell your cards', 'List a card free, see what it sells for and get paid once you and your buyer are both happy.',
    hero(['Your cards.', 'o:Their', 'g:grail.'], 'List free, price it with real sales, and get paid once you and your buyer are both happy.',
         btn('Start selling free', SU, arrow=True) + btn('See the fees', '../fees/', True), '<div class="v-check" id="valueCheck"></div>', 'tight',
         '<ul class="cv-trust-line"><li>Free to list</li><li>Fees shown first</li><li>Sell your way</li></ul>')
    + sec(sh('Pick how <span class="g">you sell.</span>') + f'''<div class="w-ways">
      <a href="{SU}" class="w1"><span class="p-ic">{ic("tag")}</span><h3>Fixed price</h3><p>Name your price and wait for the right buyer. Turn offers on or off.</p><b>Best when you know the value</b></a>
      <a href="{SU}" class="w2"><span class="p-ic">{ic("gavel")}</span><h3>Auction</h3><p>Let collectors compete. You choose the start price and the finish time.</p><b>Best for rare or wanted cards</b></a>
      <a href="../host/" class="w3"><span class="p-ic">{ic("play")}</span><h3>Live show</h3><p>Go on camera and sell card after card to people watching.</p><b>Best for lots of cards</b></a></div>''', True)
    + sec(sh('Listed in <span class="g">four moves.</span>') + steps([('Take clear photos', 'Front, back and any marks, in daylight if you can.'), ('Add the grade', 'Enter the grade, or describe the condition of a raw card.'), ('Check the price', 'Comps shows what the same card sold for lately.'), ('Publish', 'See the fee, press publish and share your link.')]))
    + sec(sh('Post it like <span class="g">a pro.</span>', 'Five layers between your card and the postman.') + '<div class="u-pack" id="packDemo"></div>', True)
    + REVIEWS.replace(' b-dark', '')
    + ask([
        ['What does it cost to sell?', 'Joining and listing are free. If a selling fee applies, you see it before you publish.', 'tag', '../fees/', 'See the fees'],
        ['When do I get paid?', 'When you and your buyer are both happy. The payment is held safely until then.', 'lock', '../how-it-works/', 'See how it works'],
        ['Can I sell a raw card?', 'Yes. Describe the condition honestly and show clear photos of the corners, edges and surface.', 'layers', '../grading-guide/', 'Judge the condition'],
        ['What if a buyer opens a dispute?', 'Our team looks at the listing, photos and messages from both sides, then helps you reach a fair result.', 'shield', '../buyer-protection/', 'How disputes work']])
    + final('Turn one card into <span class="g">the next.</span>', 'List your first card free in a few minutes.', btn('Start selling free', SU, arrow=True) + btn('Talk to us first', '@data-chat', True)), 'Sell')

page('checkout', 'Checkout', 'Check your order and pay safely.', '<div id="checkoutPage"></div>', '', False)

# ================================================================= WATCH AND PLAY
page('live-shows', 'Live Shows', 'Watch card shows live, chat with hosts and buy without leaving the stream.',
    f'<section class="x-hero tight"><div class="b-wrap"><div class="l-top"><div>{h1("On air", "g:right now")}<p class="b-lead">Watch free. Join when you want to chat, bid or buy.</p></div><div class="b-ctas">{btn("See what is coming up", "#guide")}{btn("Become a host", "../host/", True)}</div></div><div class="l-stage" id="liveStage"></div></div></section>'
    + sec(sh('Tonight’s <span class="g">line-up.</span>', 'Set a reminder and we will tell you when it starts.') + '<div id="guideList" class="g-list"></div>', True, 'guide')
    + sec(sh('Every <span class="g">show.</span>') + '<div data-catalog="shows"></div>', False, 'all')
    + sec(sh('Three ways <span class="g">to watch.</span>') + f'''<div class="w-ways">
      <a href="../rip-and-ship/" class="w1"><span class="p-ic">{ic("box")}</span><h3>Rip &amp; Ship</h3><p>Buy a sealed pack and watch it opened for you on camera.</p><b>See the packs</b></a>
      <a href="../breaks/" class="w2"><span class="p-ic">{ic("dice")}</span><h3>Breaks</h3><p>Share a box with other collectors and keep the cards from your spot.</p><b>Pick a spot</b></a>
      <a href="../auctions/" class="w3"><span class="p-ic">{ic("gavel")}</span><h3>Live auctions</h3><p>Bid against the room while the host shows every card up close.</p><b>See the lots</b></a></div>''', True)
    + ask([
        ['Can I watch without an account?', 'Yes. Watching is free for everyone. You only need a free account to chat, bid or buy.', 'play', '#all', 'Pick a show'],
        ['Is it safe to buy during a show?', 'Yes. It works like any other order: your payment is held until you are both happy.', 'lock', '../buyer-protection/', 'See buyer protection'],
        ['How are orders from a show posted?', 'Everything you buy in one show ships together, tracked.', 'truck', '../how-it-works/', 'See how it works'],
        ['Can I run my own show?', 'Yes. Tell us what you collect and how you would like to sell, and our team will help you set up.', 'user', '../host/', 'Become a host']])
    + JOIN, 'Live Shows')

page('show', 'Live show', 'Watch the show, chat and bid.', '<div id="showPage"></div>' + rail('More shows <span class="g">to join.</span>', 'shows', allk('All live shows', '../live-shows/')) + STRIP, 'Live Shows', False)

page('host', 'Become a host', 'Run your own live card show on Hobby Index.',
    hero(['Your table.', 'o:Your', 'g:show.'], 'Open packs, run breaks or auction singles to collectors who came to buy.', btn('Apply to host', '#apply', arrow=True) + btn('Watch a live show', '../show/?id=1', True),
         '<a class="o-screen" href="../show/?id=6"><img data-img="host,2,800" width="800" height="1000" alt="Show host sitting beside a ring light and microphone"><span class="cv-live">LIVE</span><span class="o-m m1"><b>NorthernPulls</b> that pull is huge</span><span class="o-m m2"><b>HoloHaven</b> bidding £60</span></a>', 'tight')
    + sec(sh('What you <span class="g">need.</span>') + tiles([('user', 'A clear camera', 'A recent phone on a stand is enough to start.'), ('sparkles', 'Good light', 'A ring light, or a desk lamp on each side.'), ('chat', 'A quiet room', 'Viewers stay longer when they can hear you.'), ('box', 'Cards to show', 'Sealed boxes, singles or your own collection.')], 'four'), True)
    + sec(sh('From idea to <span class="g">on air.</span>') + steps([('Tell us about you', 'Fill in the short form below.'), ('Have a chat', 'We talk through your format and the rules.'), ('Do a test show', 'Check the camera, sound and stock in private.'), ('Go live', 'Your show appears in the line-up for everyone.')]))
    + sec(f'''<div class="x-two"><div><h2 class="x-h2">Apply <span class="g">to host.</span></h2><p class="x-p">It takes about two minutes. There is no cost to apply.</p>
      {tiles([('clock', 'We reply by email', 'Monday to Friday, 9am to 5pm.'), ('shield', 'Every host is checked', 'It keeps shows fair for buyers.')], 'one')}</div>
      <form class="x-form" data-xform="Thanks! Your application is in. We will reply by email.">
      <div class="x-r2">{field('Your name', 'name', 'text', '', 'autocomplete="name" required')}{field('Email', 'email', 'email', '', 'autocomplete="email" required')}</div>
      {field('What would you like to run?', 'kind', 'select', ['Rip &amp; Ship', 'Breaks', 'Live auctions', 'Singles sale', 'Not sure yet'])}
      {field('What do you collect or sell?', 'about', 'textarea', 'Sets, sports, sealed boxes…', 'required')}
      {btn('Send my application', '@data-submit')}<p class="x-fine">Demo form. Nothing is sent or stored.</p></form></div>''', True, 'apply')
    + JOIN, 'Live Shows')

page('rip-and-ship', 'Rip & Ship', 'Buy a sealed pack, watch it opened live and get your cards posted.',
    hero(['Rip it', 'o:live.', 'g:Ship it home.'], 'Buy a sealed pack before the show. The host opens it on camera, then posts every card to you.',
         btn('Choose a pack', '#packs', arrow=True) + btn('Watch one live', '../show/?id=1', True), '<div class="rp" id="ripDemo"></div>', 'tight')
    + sec('<div data-catalog="rips"></div>', True, 'packs', 'x-top')
    + sec(sh('Sealed to <span class="g">delivered.</span>') + steps([('Buy your pack', 'Orders close before the show starts.'), ('See your name called', 'The host shows the sealed pack on camera.'), ('Watch the rip', 'Opened in full view, start to finish.'), ('Get every card', 'Posted tracked, with a replay of your pack.')]))
    + STRIP
    + ask([
        ['Do I get every card in the pack?', 'Yes. Everything that comes out of your pack is yours, including the common cards.', 'box', '#packs', 'Choose a pack'],
        ['What if I miss the show?', 'Your pack is still opened on camera and you get the replay, so you never miss your pull.', 'play', '../live-shows/', 'See the line-up'],
        ['Am I sure to get a rare card?', 'No. Packs are random and most cards are common ones. Buy because you enjoy the opening, and only spend what you are happy to spend.', 'dice', '../help/', 'Get help'],
        ['Can I change my mind?', 'You can cancel until the order window closes. Once a pack is opened it cannot be returned.', 'clock', '../buyer-protection/', 'See buyer protection']])
    + JOIN, 'Live Shows')
page('rip', 'Rip & Ship pack', 'Pack details, show time and what happens after the opening.', '<div id="ripPage"></div>' + STRIP + rail('More packs <span class="g">to rip.</span>', 'rips', allk('All packs', '../rip-and-ship/')) + JOIN, 'Live Shows')

page('breaks', 'Breaks', 'Share a box, pack or case with other collectors and keep the cards from your spot.',
    hero(['One box.', 'o:Split', 'g:together.'], 'Share a box with other collectors. Pick your team or take a random spot, then watch it opened live.',
         btn('Find a break', '#breaks', arrow=True) + btn('How formats work', '#formats', True), '<div class="bk" id="breakDemo"></div>', 'tight')
    + sec('<div data-catalog="breaks"></div>', True, 'breaks', 'x-top')
    + sec(sh('Know your <span class="g">format.</span>') + '<div class="fm" id="formats"></div>')
    + STRIP
    + ask([
        ['Will I definitely get a card?', 'On Hobby Index every spot gets at least one card. What that card is depends on the box.', 'layers', '#breaks', 'Find a break'],
        ['How do I know the draw is fair?', 'The randomiser runs live on screen and a record of the result is saved with your order.', 'shield', '../show/?id=3', 'Watch a break'],
        ['What if the break does not fill?', 'If the spots do not sell, the break is moved or cancelled. If it is cancelled you get your money back.', 'clock', '../help/', 'Read more'],
        ['When are my cards posted?', 'After the show, tracked. Spots from the same show are posted together.', 'truck', '../how-it-works/', 'See how it works']])
    + JOIN, 'Live Shows')
page('break', 'Break', 'Pick your spots in this break.', '<div id="breakPage"></div>' + STRIP + rail('Other <span class="g">breaks.</span>', 'breaks', allk('All breaks', '../breaks/')) + JOIN, 'Live Shows')

page('competitions', 'Competitions', 'Free prize draws and skill competitions, with a free entry route on every one. 18+.',
    '<section class="x-hero tight"><div class="b-wrap x-hg lot"><div class="x-hl">' + h1('Big prizes.', 'o:Fair', 'g:draws.') + '<p class="b-lead">Free prize draws and skill competitions. Every one has a free entry route and rules you can read first. 18+ only.</p><div class="b-ctas">' + btn('See what you can win', '#prizes', arrow=True) + btn('Read the rules', '../competition-rules/', True) + '</div></div><div class="x-vis" id="topPrize"></div></div></section>'
    + sec('<div data-catalog="competitions"></div>', True, 'prizes', 'x-top')
    + sec(sh('Two ways in. <span class="g">Same chance.</span>') + f'''<div class="e-two"><div><span class="p-ic">{ic("bolt")}</span><h3>Enter online</h3><p>Log in, answer the question if there is one, and you are in. You get an entry number by email.</p></div><i>or</i><div><span class="p-ic">{ic("send")}</span><h3>Enter free by post</h3><p>Send your details to the address in the rules. Postal entries go into the same draw with the same chance.</p></div></div>''')
    + sec(sh('How a winner <span class="g">is drawn.</span>') + steps([('Entries close', 'The time is on every competition page.'), ('Entries are checked', 'Online and postal entries go into one list.'), ('The draw is recorded', 'A random draw picks the winner on video.'), ('The winner is told', 'We contact them, then post the prize tracked.')]), True)
    + ask([
        ['Do I have to pay to enter?', 'No. Every competition has a free entry route, and it is explained on the competition page and in the rules.', 'gift', '../competition-rules/', 'See free entry'],
        ['Who can enter?', 'Anyone in the UK aged 18 or over. Hosts, our staff and their families cannot enter their own draws.', 'user', '#prizes', 'See the prizes'],
        ['Can I run my own prize draw?', 'Yes. Choose a free prize draw or a skill competition and we guide you through the rules.', 'trophy', '../create-raffle/', 'Create a draw'],
        ['How do I know who won?', 'We message the winner and keep the recorded draw so anyone can check it.', 'play', '#prizes', 'See the prizes']])
    + JOIN, 'Competitions')
page('competition', 'Competition', 'Prize, closing time, rules and both ways to enter.', '<div id="compPage"></div>' + rail('More <span class="g">prizes.</span>', 'competitions', allk('All competitions', '../competitions/')), 'Competitions')

page('create-raffle', 'Create a Raffle', 'Set up your own free prize draw or skill competition.',
    hero(['Run your', 'o:own', 'g:prize draw.'], 'Pick a format, add a prize and see it come together. We keep the free entry route and the 18+ rule built in.', '', '', 'tight')
    + sec('<div class="rb" id="raffleBuilder"></div>', True, 'build', 'x-top')
    + sec(sh('Choose the right <span class="g">format.</span>') + f'''<div class="e-two"><div><span class="p-ic">{ic("gift")}</span><h3>Free prize draw</h3><p>Everyone enters free and the winner is picked at random. Good for thanking your followers.</p></div><i>or</i><div><span class="p-ic">{ic("star")}</span><h3>Skill competition</h3><p>People answer a question that takes real skill or knowledge. A free entry route is always included.</p></div></div><p class="cv-note">Paid-ticket raffles are not offered on Hobby Index.</p>''')
    + STRIP.replace('Every order is', 'Every prize is')
    + ask([
        ['Is it legal to run a raffle?', 'Paid-ticket raffles need a licence or must meet strict rules, so we do not offer them. Free draws and genuine skill competitions are the two formats here.', 'shield', '../competition-rules/', 'Read the rules'],
        ['Who posts the prize?', 'You do, tracked, after the draw. The winner confirms when it arrives.', 'truck', '../how-it-works/', 'See how it works'],
        ['How is my winner picked?', 'A random draw runs on video and the recording is saved with your competition.', 'dice', '../competitions/', 'See live competitions']])
    + JOIN, 'Competitions')

page('shared-ownership', 'Shared Ownership', 'A concept for owning a card together with other collectors. Not an investment.',
    hero(['One card.', 'o:Owned', 'g:together.'], 'An idea we are exploring: share a card you love with other collectors and decide its future together.',
         btn('Tell us what you think', '@data-chat') + btn('How it could work', '#idea', True), '<div class="so" id="shareRing"></div>', 'tight',
         '<p class="cv-note"><strong>Not an investment.</strong> No return is promised or suggested, and a card can go down in value as well as up. This is a concept preview, subject to UK regulatory checks.</p>')
    + sec(sh('How it <span class="g">could work.</span>') + steps([('A card is offered', 'The owner chooses how much of it to share.'), ('Collectors join', 'Each person holds a clear percentage.'), ('It is kept safe', 'Stored and insured, with photos for every owner.'), ('You decide together', 'Owners vote on showing, trading or selling it.')]), True, 'idea')
    + sec(sh('Owners <span class="g">vote.</span>', 'Try it. Your say matches your share.') + '<div class="vt" id="voteDemo"></div>')
    + sec(f'''<div class="x-two"><div><h2 class="x-h2">Read this <span class="g">first.</span></h2><p class="x-p">We want to be straight with you about what this is and what it is not.</p></div><ul class="rk"><li>{ic("x")}<div><b>It is not live</b><span>You cannot buy or sell a share today.</span></div></li><li>{ic("x")}<div><b>It is not an investment</b><span>We never promise or suggest a gain.</span></div></li><li>{ic("x")}<div><b>It may not be easy to leave</b><span>Finding someone to take your share could take time.</span></div></li><li class="ok">{ic("check")}<div><b>It will be checked first</b><span>Nothing launches until UK regulatory checks are done.</span></div></li></ul></div>''', True)
    + ask([
        ['Can I buy a share now?', 'No. This page shows an idea so collectors can tell us what they think.', 'lock', '@data-chat', 'Share your thoughts'],
        ['Could I make money from it?', 'Please do not think of it that way. A card can lose value, and we do not promise or suggest any return.', 'shield', '../marketplace/', 'Browse cards instead'],
        ['Who would keep the card?', 'The idea is secure, insured storage, with an agreed way for owners to see it.', 'home', '#idea', 'How it could work']]), 'Marketplace')

page('super-offers', 'Super Offers', 'Combine your cards with other collectors into one bigger listing.',
    hero(['Stack', 'o:your', 'g:cards.'], 'Combine cards with other collectors into one bigger listing. The buyer pays once and everyone gets their part.',
         btn('Build one below', '#build', arrow=True) + btn('Browse single cards', '../marketplace/', True), slabs('L7', 'L3', 'L8'), 'tight')
    + sec(sh('Build a <span class="g">Super Offer.</span>', 'Tap cards to add them. Watch the split change.') + '<div class="sf" id="superBuilder"></div>', True, 'build')
    + sec(sh('Better <span class="g">together.</span>') + steps([('Invite collectors', 'Bring in people whose cards fit with yours.'), ('Agree the price', 'Everyone approves the total and the split.'), ('Publish one listing', 'Buyers see a complete set, not loose cards.'), ('Get paid', 'Money is released when every card has arrived.')]))
    + STRIP
    + ask([
        ['Who sets the price?', 'You agree it together. Nothing is published until every collector approves the total and the split.', 'tag', '#build', 'Try the builder'],
        ['What if one person posts late?', 'The payment is held until all of the cards arrive, so the buyer is covered.', 'truck', '../buyer-protection/', 'See buyer protection'],
        ['Can I leave a Super Offer?', 'Yes, at any time before it sells. The listing is paused so the others can update it.', 'users', '../help/', 'Get help']])
    + JOIN, 'Marketplace')

# ================================================================= LEARN
page('comps', 'Comps', 'Recent sale prices, trends and alerts for graded cards.',
    f'<section class="x-hero tight"><div class="b-wrap"><div class="l-top"><div>{h1("Know what", "g:it is worth")}<p class="b-lead">Real sale prices by card and grade, so you never guess again.</p></div><div class="b-ctas">{btn("Set a price alert", "@data-open=alert")}{btn("Sell at a fair price", "../sell/", True)}</div></div><div class="mv" id="movers"></div></div></section>'
    + sec('<div data-catalog="comps"></div>', True, 'cards', 'x-top')
    + sec(sh('Same card. <span class="g">Different grade.</span>', 'See how much the grade changes the price.') + '<div class="gl" id="gradeLadder"></div>')
    + sec(sh('Read a comp <span class="g">like a pro.</span>') + tiles([('bars', 'Match the grade', 'A 9 and a 10 can be worlds apart. Compare like with like.'), ('clock', 'Trust recent sales', 'Last week tells you more than last year.'), ('gavel', 'Look at how it sold', 'Auctions, offers and fixed prices can give different results.'), ('bell', 'Set an alert', 'We tell you when the price moves or one is listed.')], 'four'), True)
    + ask([
        ['Where do the prices come from?', 'From completed sales, not asking prices. The figures in this preview are sample data.', 'bars', '#cards', 'Browse the prices'],
        ['How do alerts work?', 'Choose a card and grade, then tell us if you want to know about a price rise, a price fall or a new listing.', 'bell', '@data-open=alert', 'Set an alert'],
        ['Why did a price drop?', 'Usually because more copies came up for sale, or fewer people were looking that week. One sale is not a trend.', 'clock', '../community/', 'Ask collectors']])
    + JOIN, 'Comps')
page('comp', 'Price history', 'Price chart, recent sales and live listings for this card.', '<div id="compDetail"></div>' + JOIN, 'Comps')

page('grading-guide', 'Grading guide', 'What card grades mean, and how to judge a card yourself.',
    hero(['From 1', 'o:to a', 'g:perfect 10.'], 'What the number on a slab really means, and how to judge your own card before you sell or send it off.',
         btn('Try the grade slider', '#slider', arrow=True) + btn('See prices by grade', '../comps/', True), slabs('L7', 'L2', 'L1'), 'tight')
    + sec(sh('Slide through <span class="g">the grades.</span>') + '<div class="gs" id="gradeSlider"></div>', True, 'slider')
    + sec(sh('Check these <span class="g">four things.</span>') + tiles([('layers', 'Centring', 'Compare the borders. Are left and right even? Top and bottom?'), ('flag', 'Corners', 'Look for soft, white or bent points. Sharp is best.'), ('external', 'Edges', 'Run your eye along each side for chips and white marks.'), ('sparkles', 'Surface', 'Tilt it under a light to find scratches, dents and print lines.')], 'four'))
    + sec(f'''<div class="x-two"><div><h2 class="x-h2">Is grading <span class="g">worth it?</span></h2><p class="x-p">Grading costs money and takes time. It makes sense for some cards and not for others.</p><div class="b-ctas">{btn('Check a card’s value', '../comps/', arrow=True)}</div></div><ul class="rk"><li class="ok">{ic("check")}<div><b>Yes, if it looks near perfect</b><span>And a high grade sells for much more than a raw copy.</span></div></li><li class="ok">{ic("check")}<div><b>Yes, if buyers worry about fakes</b><span>A slab shows an expert has checked it.</span></div></li><li>{ic("x")}<div><b>No, if you can see wear</b><span>A low grade can sell for less than the grading cost.</span></div></li><li>{ic("x")}<div><b>No, if you will never sell it</b><span>A good sleeve and top loader protects it well.</span></div></li></ul></div>''', True)
    + ask([
        ['What do PSA, BGS and CGC mean?', 'They are independent companies that check and grade cards. Each one uses its own scale and standards.', 'shield', '../comps/', 'Compare their prices'],
        ['Is a raw card worth less?', 'Often, because the buyer takes the risk on condition. Clear photos and an honest description help a lot.', 'tag', '../sell/', 'Sell a raw card'],
        ['How do I store my cards?', 'Use a soft sleeve first, then a rigid holder. Keep them upright, dry and away from sunlight.', 'box', '../thread/?id=0', 'Read collectors’ tips']])
    + JOIN)

page('community', 'Community', 'Share pulls, ask questions and meet other UK collectors.',
    f'<section class="x-hero tight"><div class="b-wrap x-hg"><div class="x-hl">{h1("Talk", "o:cards", "g:with us.")}<p class="b-lead">Share your pulls, ask anything and meet collectors who care about the same cards you do.</p><div class="b-ctas">{btn("Join the conversation", "#topics", arrow=True)}{btn("Create a free account", SU, True)}</div></div><div class="x-vis"><div class="cm-v" id="pullOfWeek"></div></div></div></section>'
    + sec('<div class="cm" id="communityList"></div>', True, 'topics', 'x-top')
    + sec(sh('Collectors <span class="g">to know.</span>') + '<div class="cs" id="topSellers"></div>')
    + sec(sh('Good to talk <span class="g">to.</span>', 'Four house rules that keep it friendly.') + tiles([('heart', 'Be kind', 'Everyone was new once. Help people out.'), ('shield', 'Be honest', 'Say what you know, and what you are not sure about.'), ('tag', 'Trade safely', 'Keep deals on Hobby Index so you are protected.'), ('flag', 'Report problems', 'See something wrong? Tell us and we will look.')], 'four'), True)
    + JOIN, 'Community')
page('thread', 'Community topic', 'A conversation between collectors.', '<div id="threadPage"></div>' + JOIN, 'Community')

page('how-it-works', 'How it works', 'How buying, selling and watching works on Hobby Index, step by step.',
    hero(['Join.', 'o:Play.', 'g:Delivered.'], 'Whether you buy, sell or just watch, this is what happens at every step.', btn('Get started free', SU, arrow=True) + btn('Ask a question', '@data-chat', True), slabs('L2', 'L10', 'L4'), 'tight')
    + sec('<div class="hw" id="howTabs"></div>', True, 'steps', 'x-top')
    + sec(sh('Nine ways <span class="g">to collect.</span>') + '<div class="nv" id="nineWays"></div>')
    + STRIP
    + ask([
        ['Is Hobby Index free to join?', 'Yes. Creating an account is free, and so is watching live shows.', 'user', SU, 'Join free'],
        ['How is my payment protected?', 'It is held until you and the seller are both happy. If something is wrong you can open a dispute.', 'lock', '../buyer-protection/', 'See buyer protection'],
        ['Do you post outside the UK?', 'Hobby Index is built for UK collectors, so sellers post tracked within the UK.', 'truck', '../help/', 'More on delivery']])
    + JOIN)

page('fees', 'Fees', 'What is free on Hobby Index and when a fee is shown.',
    hero(['No', 'o:surprise', 'g:fees.'], 'Joining, watching and listing are free. If a fee applies, you always see it before you say yes.', btn('Join free', SU, arrow=True) + btn('Ask about fees', '@data-chat', True), f'<div class="fz"><b>£0</b><span>to join</span><b>£0</b><span>to watch live</span><b>£0</b><span>to list a card</span></div>', 'tight')
    + sec(sh('What it <span class="g">costs.</span>') + f'''<div class="ft"><table><thead><tr><th>What you do</th><th>Cost</th><th>When you see it</th></tr></thead><tbody>
      <tr><td><b>Create an account</b></td><td><em>Free</em></td><td>Always free</td></tr><tr><td><b>Watch live shows</b></td><td><em>Free</em></td><td>No account needed</td></tr><tr><td><b>List a card</b></td><td><em>Free</em></td><td>Always free</td></tr><tr><td><b>Enter a competition</b></td><td><em>Free route</em></td><td>On every competition page</td></tr>
      <tr><td><b>Sell a card</b></td><td><i>To be confirmed</i></td><td>Before you publish your listing</td></tr><tr><td><b>Sell in a live show</b></td><td><i>To be confirmed</i></td><td>Before you go live</td></tr><tr><td><b>Postage</b></td><td>Set by the service</td><td>At checkout, before you pay</td></tr></tbody></table></div><p class="cv-note">Selling fees have not been set yet. They will be added here before launch.</p>''', True)
    + ask([
        ['Do buyers pay a fee?', 'You pay the card price plus postage. Both are shown at checkout before you pay.', 'bag', '../marketplace/', 'Browse cards'],
        ['When is a selling fee taken?', 'Only when your card sells. You see the exact amount before you publish.', 'tag', '../sell/', 'Sell your cards'],
        ['What if my card does not sell?', 'Listing is free, so it costs you nothing.', 'check', '../sell/', 'Start selling']])
    + JOIN)

page('buyer-protection', 'Buyer protection', 'How your money and your cards are protected on every order.',
    f'''<section class="b-sec x-first" id="safety"><div class="b-wrap"><div class="p-head"><h1 class="x-ph">Protected on <span class="g">every corner.</span></h1><p>Your best card sits in a <span style="white-space:nowrap">screw-down</span> case. Your money and your order get the same care.</p></div>
    <div class="p-stage" id="pStage" data-on="1">
      <button type="button" class="p-it p1" aria-pressed="true" data-t="Payment held" data-s="Until you are both happy"><span class="p-ic">{ic("lock")}</span><span><b>Payment held safely</b><small>Your money is held until you and the seller are both happy.</small></span></button>
      <button type="button" class="p-it p2" aria-pressed="false" data-t="Not as described?" data-s="Our team steps in"><span class="p-ic">{ic("shield")}</span><span><b>Dispute help</b><small>If something is not as described, raise it and our team steps in.</small></span></button>
      <button type="button" class="p-it p3" aria-pressed="false" data-t="Posted and tracked" data-s="See where your order is"><span class="p-ic">{ic("truck")}</span><span><b>Tracked UK postage</b><small>Sellers post tracked, so you always know where your order is.</small></span></button>
      <button type="button" class="p-it p4" aria-pressed="false" data-t="Free entry route" data-s="18+ only, clear rules"><span class="p-ic">{ic("trophy")}</span><span><b>Fair competitions</b><small>18+ only, clear rules, and a free entry route on every competition.</small></span></button>
      <div class="p-case" aria-hidden="true"><i class="p-sc s1"></i><i class="p-sc s2"></i><i class="p-sc s3"></i><i class="p-sc s4"></i><div class="p-card"><div class="p-art"><img src="../../shared/mascot-hd.webp" alt="" width="2200" height="1287"></div><div class="p-st"><span id="pIc">{ic("lock")}</span><div><b id="pT">Payment held</b><small id="pS">Until you are both happy</small></div></div></div></div>
    </div></div></section>'''
    + sec(sh('Follow the <span class="g">money.</span>') + steps([('You pay', 'We hold the payment. The seller can see it is there.'), ('The seller posts', 'You get a tracking number.'), ('You check the card', 'Compare it with the photos and description.'), ('You confirm', 'Only now is the seller paid.')]), True)
    + sec(f'''<div class="x-two"><div><h2 class="x-h2">Something <span class="g">not right?</span></h2><p class="x-p">Tell us before you confirm delivery. The payment stays held while we look into it.</p>{steps([('Open a dispute', 'From your order, choose what went wrong.'), ('Add photos', 'Show the card and the packaging.'), ('We review it', 'Our team looks at both sides and helps you agree.')])}</div><ul class="rk"><li class="ok">{ic("check")}<div><b>Covered</b><span>It did not arrive</span></div></li><li class="ok">{ic("check")}<div><b>Covered</b><span>It is the wrong card or grade</span></div></li><li class="ok">{ic("check")}<div><b>Covered</b><span>It has damage that was not shown</span></div></li><li class="ok">{ic("check")}<div><b>Covered</b><span>You think it is fake</span></div></li><li>{ic("x")}<div><b>Not covered</b><span>Deals made outside Hobby Index</span></div></li></ul></div>''')
    + ask([
        ['How long do I have to report a problem?', 'Tell us before you confirm delivery. The final time limit will be added to our terms before launch.', 'clock', '../contact/', 'Contact support'],
        ['What if I pay outside Hobby Index?', 'We cannot protect it. If a seller asks you to pay another way, please report them.', 'flag', '../contact/', 'Report a problem'],
        ['Are sellers protected too?', 'Yes. The payment is in place before you post, and tracking shows that it arrived.', 'truck', '../sell/', 'Sell your cards']])
    + JOIN)

# ================================================================= COMPANY
page('about', 'About', 'Hobby Index is a UK hub for collecting, trading and watching cards.',
    hero(['Made for', 'o:people who', 'g:collect.'], 'One place to buy, sell, rip, trade and watch, built around the way UK collectors really collect.', btn('Join free', SU, arrow=True) + btn('Contact us', '../contact/', True),
         '<div class="ab-v"><img src="../../shared/mascot-hd.webp" alt="The Hobby Index mascot holding up three cards" width="2200" height="1287"></div>', 'tight')
    + sec(f'''<div class="ab-s"><p>Collecting is spread out. You buy in one place, watch in another, check prices somewhere else and chat in a group on your phone.</p><p><strong>Hobby Index brings it all <span class="g">to one table.</span></strong></p></div>''', True)
    + sec(sh('What we <span class="g">stand for.</span>') + tiles([('lock', 'Safe by default', 'Payments are held until cards arrive. You do not have to ask.'), ('bars', 'Open prices', 'Everyone can see what cards really sell for.'), ('trophy', 'Fair play', 'Recorded draws, free entry routes and clear rules.'), ('users', 'Collectors first', 'New or experienced, there is a seat for you.')], 'four'))
    + REVIEWS
    + sec(sh('Nine ways <span class="g">to collect.</span>') + '<div class="nv" id="nineWays"></div>')
    + JOIN)

page('help', 'Help and support', 'Answers about buying, selling, live shows, competitions and your account.',
    f'''<section class="x-hero tight"><div class="b-wrap x-hs">{h1("How can", "g:we help?")}<form class="hs" id="helpSearch" role="search">{ic("search")}<label class="cv-sr-only" for="hq">Search help</label><input id="hq" type="search" placeholder="Try “payment” or “grading”" autocomplete="off"></form></div></section>'''
    + sec('<div class="hp" id="helpList"></div>', True, 'answers', 'x-top')
    + sec(sh('Still <span class="g">stuck?</span>') + f'''<div class="w-ways"><button type="button" class="w1" data-chat><span class="p-ic">{ic("chat")}</span><h3>Chat with us</h3><p>The assistant answers straight away and can pass you to a person.</p><b>Open the chat</b></button><a href="../app/#buy/problems" class="w2"><span class="p-ic">{ic("shield")}</span><h3>Problem with an order</h3><p>Tell us in your dashboard. The payment stays held while we help.</p><b>Open my problems</b></a><a href="../community/" class="w3"><span class="p-ic">{ic("users")}</span><h3>Ask collectors</h3><p>Someone in the community has probably had the same question.</p><b>Visit the community</b></a></div>'''))

page('contact', 'Contact', 'Chat with the Hobby Index team.',
    hero(['Talk', 'o:to', 'g:us.'], 'Open the chat at any time. The assistant answers straight away and passes you to a person when you need one.', btn('Open the chat', '@data-chat', arrow=True), '<div class="ab-v"><img src="../../shared/mascot-hd.webp" alt="The Hobby Index mascot smiling" width="2200" height="1287"></div>', 'tight')
    + sec(sh('What can we <span class="g">help with?</span>') + f'''<div class="w-ways"><button type="button" class="w1" data-chat><span class="p-ic">{ic("chat")}</span><h3>Ask a question</h3><p>Buying, selling, live shows or competitions. Just type it in the chat.</p><b>Open the chat</b></button><a href="../app/#buy/problems" class="w2"><span class="p-ic">{ic("shield")}</span><h3>Problem with an order</h3><p>Report it in your dashboard. The payment stays held while we help.</p><b>Open my problems</b></a><button type="button" class="w3" data-chat><span class="p-ic">{ic("flag")}</span><h3>Report a listing</h3><p>Send us the listing name in the chat and our team will check it.</p><b>Tell us in the chat</b></button></div><p class="b-note">People are here Monday to Friday, 9am to 5pm UK time. The assistant is always on.</p>''', True))

# ================================================================= ACCOUNT ENTRY
SIDE = '<div class="au-v"><img src="../../shared/mascot-hd.webp" alt="" width="2200" height="1287"><div>%s</div></div>'


def auth(title, lead, form, side):
    return f'<section class="au"><div class="b-wrap au-g">{SIDE % side}<div class="au-f"><h1>{title}</h1><p>{lead}</p>{form}</div></div></section>'


SOC = '<div class="cv-social"><button type="button" class="cv-btn ghost" data-xsocial="Google">Continue with Google</button><button type="button" class="cv-btn ghost" data-xsocial="Apple">Continue with Apple</button><button type="button" class="cv-btn ghost" data-xsocial="Facebook">Continue with Facebook</button></div><p class="cv-or"><span>or use your email</span></p>'
PW = f'<div class="x-f"><label for="f-pw">Password</label><span class="cv-pw"><input id="f-pw" name="pw" type="password" autocomplete="%s" required %s><button type="button" class="cv-eye" data-eye aria-label="Show password">{ic("eye")}</button></span>%s<p class="cv-err" role="alert"></p></div>'
page('signup', 'Sign up free', 'Create your free Hobby Index account.', auth('Join <span class="g">free.</span>', 'It takes about a minute. No card needed.',
    f'<form class="x-form bare" data-auth="signup" novalidate>{SOC}{field("Email", "email", "email", "", "autocomplete=email required")}{PW % ("new-password", "minlength=8", "<small>At least 8 characters.</small>")}<div class="x-f"><label class="cv-ck"><input type="checkbox" name="age" required><span>I am 18 or over and agree to the <a href="../terms/">Terms</a> and <a href="../privacy/">Privacy notice</a>.</span></label><p class="cv-err" role="alert"></p></div>{btn("Create free account", "@data-submit")}<p class="x-fine">Demo: any email and a password of 8 or more characters will work.</p></form><p class="au-a">Already a member? <a href="../login/">Log in</a></p>',
    '<h2>Your collection starts here.</h2><ul><li>Bid, buy and make offers</li><li>Chat in live shows</li><li>Set price alerts</li><li>List your own cards</li></ul>'), '', False)
page('login', 'Log in', 'Log in to Hobby Index.', auth('Welcome <span class="g">back.</span>', 'Log in to bid, buy, chat and set alerts.',
    f'<form class="x-form bare" data-auth="login" novalidate>{SOC}{field("Email", "email", "email", "", "autocomplete=email required")}{PW % ("current-password", "", "")}<p class="au-r"><a href="../forgot-password/">Forgotten your password?</a></p>{btn("Log in", "@data-submit")}<p class="x-fine">Demo: any email and password will work.</p></form><p class="au-a">New here? <a href="../signup/">Join free</a></p><div class="au-n au-demo"><p>Demo: open a dashboard straight away</p><a href="../app/#buy/home">{ic("bag")}<span><b>Collector</b></span></a><a href="../app/#sell/home">{ic("tag")}<span><b>Seller</b></span></a><a href="../app/#admin/home">{ic("shield")}<span><b>Hobby Index team</b></span></a></div>',
    '<h2>6 shows are live.</h2><p>Log in and join the chat.</p>'), '', False)
page('forgot-password', 'Reset your password', 'Get a link to reset your password.', auth('Reset your <span class="g">password.</span>', 'Enter your email and we will send you a link to choose a new one.',
    f'<form class="x-form bare" data-xform="Check your inbox. If that email has an account, a reset link is on its way.">{field("Email", "email", "email", "", "autocomplete=email required")}{btn("Send reset link", "@data-submit")}<p class="x-fine">Demo form. No email is sent.</p></form><p class="au-a">Remembered it? <a href="../login/">Log in</a></p>',
    '<h2>It happens to all of us.</h2><p>You will be back with your cards in a minute.</p>'), '', False)


# ================================================================= LEGAL
def legal(slug, title, lines, desc, intro, parts, draft=True):
    toc = ''.join(f'<li><a href="#s{i}">{t}</a></li>' for i, (t, _) in enumerate(parts, 1))
    body = ''.join(f'<section id="s{i}"><h2>{t}</h2>{p}</section>' for i, (t, p) in enumerate(parts, 1))
    note = '<p class="cv-note"><strong>Draft wording for the prototype.</strong> It shows the layout and the points to cover. A solicitor should write or check the final text before launch.</p>' if draft else ''
    page(slug, title, desc, f'<section class="x-hero tight lg-h"><div class="b-wrap">{h1(*lines)}<p class="b-lead">{intro}</p></div></section>' + sec(f'<div class="lg"><nav aria-label="On this page"><h2>On this page</h2><ol>{toc}</ol></nav><article>{note}{body}</article></div>', True, '', 'x-top'))


P = lambda *a: ''.join(f'<p>{x}</p>' for x in a)
U = lambda *a: '<ul>' + ''.join(f'<li>{x}</li>' for x in a) + '</ul>'
legal('terms', 'Terms of use', ['Terms', 'g:of use'], 'The rules for using Hobby Index.', 'The rules for using Hobby Index, in plain English.', [
    ('Who can use Hobby Index', P('You must be 18 or over to create an account, buy, sell, bid or enter a competition. Anyone can browse and watch live shows.')),
    ('Your account', P('Keep your password private and your details up to date. You are responsible for what happens on your account. Tell us straight away if you think someone else has used it.')),
    ('Buying', U('A bid or an accepted offer is a promise to buy.', 'Auction winners pay within 48 hours.', 'Payment is held until you and the seller are both happy.')),
    ('Selling', U('Only list cards you own and can post.', 'Describe the condition honestly and show clear photos.', 'Post tracked, and keep your proof of postage.', 'Do not sell fakes, copies or altered cards.')),
    ('Live shows, packs and breaks', P('What comes out of a sealed pack is random. Once a pack has been opened for you it cannot be returned. Every opening is recorded.')),
    ('Fees', P('Any fee is shown before you agree to it. See the <a href="../fees/">fees page</a>.')),
    ('Disputes', P('If an order goes wrong, open a dispute before you confirm delivery. We look at the evidence from both sides. This does not affect your legal rights as a consumer.')),
    ('Things you must not do', U('Take a deal outside Hobby Index to avoid its protection.', 'Bid on your own items or ask a friend to.', 'Harass, threaten or mislead other people.')),
    ('Closing an account', P('You can close your account at any time once your open orders are finished. We may limit or close accounts that break these terms.')),
    ('Contact', P('Questions about these terms? <a href="../contact/">Contact us</a>.'))])
legal('privacy', 'Privacy notice', ['Privacy', 'g:notice'], 'What information Hobby Index uses and why.', 'What we collect, why we need it and the choices you have.', [
    ('This prototype', P('This preview keeps a demo sign-in, your basket and your chat in your own browser. It does not send them to us. Clear your browser data to remove them.')),
    ('What the full site would collect', U('Account details: name, email and date of birth check.', 'Order details: address, what you bought or sold, and messages about it.', 'Payment details: handled by a payment provider. We would not store full card numbers.', 'Activity: shows you follow, alerts you set and posts you write.')),
    ('Why we need it', U('To run your account and orders.', 'To hold payments and help with disputes.', 'To keep competitions fair and 18+.', 'To prevent fraud and meet legal duties.')),
    ('Who sees it', P('Sellers see the address they need to post to. Payment, postage and hosting companies see only what they need to do their job. We would not sell your information.')),
    ('How long we keep it', P('Only as long as we need it for the reason we collected it, or as long as the law asks us to. Exact times will be listed here.')),
    ('Your rights', P('Under UK data protection law you can ask to see, correct or delete your information, or object to how it is used. You can also complain to the Information Commissioner’s Office.')),
    ('Contact', P('To ask about your information, <a href="../contact/">contact us</a>.'))])
legal('cookies', 'Cookies', ['Cookie', 'g:choices'], 'How Hobby Index uses cookies and browser storage.', 'What is saved in your browser, and why.', [
    ('What this prototype uses', P('No advertising or tracking cookies. It saves three things in your browser so the demo works:') + U('Your demo sign-in', 'Your basket', 'Your chat with the assistant')),
    ('Other companies', P('Fonts load from Google Fonts. Google receives your IP address when your browser asks for them.')),
    ('What the full site may use', U('Essential: sign-in, basket and security. Always on.', 'Statistics: how pages are used. Only if you agree.', 'Marketing: only if you agree.')),
    ('Changing your mind', P('You can clear saved data in your browser settings at any time. The full site would also have a cookie choice panel on this page.'))])
legal('competition-rules', 'Competition rules', ['Fair', 'g:and free'], 'Rules and the free entry route for Hobby Index competitions.', 'The rules for every Hobby Index competition, including how to enter free.', [
    ('Who can enter', U('UK residents aged 18 or over.', 'Hosts, Hobby Index staff and their families cannot enter their own competitions.')),
    ('Two formats', U('<b>Free prize draw.</b> Everyone enters free and a winner is picked at random.', '<b>Skill competition.</b> Entrants answer a question that needs real skill, knowledge or judgement.') + P('Paid-ticket raffles are not offered.')),
    ('How to enter free', P('Every competition has a free entry route. To enter by post, send your full name, address, email, date of birth and the competition name to the address below. For a skill competition, include your answer.', '<b>Address:</b> to be added before launch.', 'Postal entries go into the same draw and have the same chance as online entries. One entry per envelope. It must arrive before the closing time.')),
    ('Closing time', P('It is shown on the competition page. We do not extend it to sell more entries.')),
    ('How the winner is picked', P('All valid entries go into one list. A random draw is recorded on video and the recording is kept.')),
    ('Prizes', P('The prize is the one shown on the page. It is posted tracked within the UK. There is no cash alternative unless the page says so.')),
    ('Telling the winner', P('We contact the winner by email. If they do not reply in the time shown on the page, we may draw again.')),
    ('Need help?', P('If competitions stop being fun, free and confidential support is available from the National Gambling Helpline on 0808 8020 133.'))])
legal('accessibility', 'Accessibility', ['Made for', 'g:everyone'], 'How Hobby Index works for people with different needs.', 'We want every collector to be able to use Hobby Index comfortably.', [
    ('What we do', U('Pages work with a keyboard, and you can see where you are.', 'Buttons and forms have clear labels for screen readers.', 'Text can be enlarged without breaking the page.', 'Moving parts stop if your device asks for less motion.')),
    ('What still needs work', P('This is a prototype. It has not had a full accessibility audit yet, and live video will need captions. We will list known problems here.')),
    ('Tell us', P('If something is hard to use, <a href="../contact/">tell us</a>. Say which page it was and what you use to browse, and we will try to fix it.'))], False)
page('photo-credits', 'Image credits', 'How the pictures on Hobby Index were made.', f'<section class="x-hero tight lg-h"><div class="b-wrap">{h1("Image", "g:credits")}<p class="b-lead">The characters and scenes on this website were created for Hobby Index with AI tools. No stock photos are used.</p></div></section>' + sec('<p class="x-p">The Hobby Index character and logo are from the Hobby Index concept design. The card, box and slab artwork was drawn for this website, and all the card names are made up.</p>', True, '', 'x-top'))


# ------------------------------------------------------------------ list of every page, for review
LIST = [
    ('Start', [('', 'Home', 'The design you chose')]),
    ('Buy and sell', [
        ('marketplace/', 'Marketplace', 'Every card and sealed box for sale'), ('auctions/', 'Auctions', 'Timed lots, ending soonest first'),
        ('card/?id=L1', 'Card details', 'A card you can buy now'), ('card/?id=A1', 'Auction lot', 'Place a bid and see the price history'),
        ('search/?q=drake', 'Search results', 'Example search for “drake”'), ('seller/?s=SlabCollector', 'Seller profile', 'Cards, shows and reviews for one seller'),
        ('sell/', 'Sell your cards', 'Check a price and see how listing works'), ('super-offers/', 'Super Offers', 'Combine cards into one bigger listing'),
        ('checkout/?demo=1', 'Checkout', 'Shown with a sample card in the basket')]),
    ('Live', [
        ('live-shows/', 'Live Shows', 'What is on now and coming up'), ('show/?id=1', 'Watch a show', 'Live video, chat and buying'),
        ('host/', 'Become a host', 'Apply to run your own show'), ('rip-and-ship/', 'Rip &amp; Ship', 'Choose a pack, or rip a demo one'),
        ('rip/?id=R1', 'Pack details', 'One pack and its show time'), ('breaks/', 'Breaks', 'Boxes shared between collectors'),
        ('break/?id=B1', 'Break details', 'Pick your spots on the board')]),
    ('Win and share', [
        ('competitions/', 'Competitions', 'All prize draws and competitions'), ('competition/?id=C1', 'Competition details', 'Enter online or free by post'),
        ('create-raffle/', 'Create a Raffle', 'Build a draw step by step'), ('shared-ownership/', 'Shared Ownership', 'A concept, shown as an idea for now')]),
    ('Prices and community', [
        ('comps/', 'Comps', 'What cards really sell for'), ('comp/?id=K1', 'Price history', 'Chart and recent sales for one card'),
        ('grading-guide/', 'Grading guide', 'Move the slider to see each grade'), ('community/', 'Community', 'Topics and collectors to follow'),
        ('thread/?id=0', 'Community topic', 'Read and reply to one topic')]),
    ('Help and company', [
        ('how-it-works/', 'How it works', 'Buy, sell, watch and win'), ('fees/', 'Fees', 'What is free and what is not'),
        ('buyer-protection/', 'Buyer protection', 'How every order is kept safe'), ('help/', 'Help and support', 'Answers to common questions'),
        ('about/', 'About', 'What Hobby Index is for'), ('contact/', 'Contact', 'Live chat with the team')]),
    ('Account', [
        ('signup/', 'Sign up', 'Google, Apple, Facebook or email, then a one-time code'), ('login/', 'Log in', 'Opens any of the three dashboards'), ('forgot-password/', 'Reset password', 'Get a reset link by email')]),
    ('Collector dashboard', [
        ('app/#buy/home', 'Home', 'What needs you today'), ('app/#buy/collection', 'My collection', 'Every card and what it is worth'), ('app/#buy/watch', 'Watchlist', 'Saved cards and price drops'), ('app/#buy/alerts', 'Price alerts', 'Tell me when a price moves'),
        ('app/#buy/orders', 'My orders', 'From paid to delivered'), ('app/#buy/bids', 'My bids', 'Winning, outbid and won'), ('app/#buy/offers', 'Offers', 'Offers and counter offers'), ('app/#buy/problems', 'Problems', 'Get help with an order'), ('app/#buy/spending', 'Payments and receipts', 'Every payment in one place'),
        ('app/#buy/shows', 'Live shows and breaks', 'Reminders, packs and spots'), ('app/#buy/entries', 'Competition entries', 'Entries and results'), ('app/#buy/shared', 'Shared ownership', 'A demo, not an investment'),
        ('app/#buy/messages', 'Messages', 'Talk to buyers and sellers'), ('app/#buy/community', 'Community', 'My topics and people I follow'), ('app/#buy/reviews', 'My reviews', 'Reviews I gave and got'), ('app/#buy/verify', 'Verification and limit', 'My buying limit and ID check'), ('app/#buy/notifications', 'Notifications', 'Everything new'), ('app/#buy/settings', 'Settings', 'Profile, addresses, cards and safety')]),
    ('Seller dashboard', [
        ('app/#sell/home', 'Home', 'My shop today'), ('app/#sell/listings', 'My listings', 'List, edit, pause and copy'), ('app/#sell/auctions', 'Auctions', 'Bids, reserves and results'), ('app/#sell/offers', 'Offers', 'Accept, decline or counter'), ('app/#sell/super', 'Super Offers', 'Sell together with others'),
        ('app/#sell/shows', 'Live shows', 'Plan a show and see results'), ('app/#sell/studio/W20', 'Live studio', 'Go live with camera, chat and auctions'), ('app/#sell/packs', 'Rip &amp; Ship', 'Packs to open live'), ('app/#sell/breaks', 'Breaks', 'Spots and the random draw'),
        ('app/#sell/orders', 'Orders', 'Everything sold'), ('app/#sell/postage', 'Postage', 'Pack, print labels and post'), ('app/#sell/problems', 'Problems', 'Reply to a buyer'), ('app/#sell/payouts', 'Money and payouts', 'Held, ready and paid'), ('app/#sell/sales', 'Sales report', 'What sells best'),
        ('app/#sell/competitions', 'Competitions', 'Run a draw or skill question'), ('app/#sell/reviews', 'Reviews', 'What buyers say'), ('app/#sell/shop', 'My shop', 'The page buyers see'), ('app/#sell/messages', 'Messages', 'Buyers who wrote to me'), ('app/#sell/settings', 'Settings', 'Bank account, postage and safety')]),
    ('Hobby Index team dashboard', [
        ('app/#admin/home', 'Overview', 'What needs a person today'), ('app/#admin/users', 'Members', 'Every account'), ('app/#admin/verify', 'Verification', 'Check ID and address'), ('app/#admin/hosts', 'Live hosts', 'Host applications'), ('app/#admin/team', 'Our team', 'Who can do what'),
        ('app/#admin/chats', 'Live chats', 'The chat inbox'), ('app/#admin/problems', 'Problems', 'Decide disputes'), ('app/#admin/reports', 'Reports', 'Things members reported'),
        ('app/#admin/listings', 'Listings', 'Check, hide or remove'), ('app/#admin/auctions', 'Auctions', 'Live bids and cancel requests'), ('app/#admin/orders', 'Orders and held money', 'Who is happy, who is not'), ('app/#admin/refunds', 'Refunds', 'Every refund'), ('app/#admin/payouts', 'Payouts', 'Send sellers their money'), ('app/#admin/fees', 'Fees and limits', 'Fees, buying limits and timings'),
        ('app/#admin/shows', 'Live shows', 'Watch or stop a show'), ('app/#admin/draws', 'Draws and randomiser records', 'Proof of every result'), ('app/#admin/competitions', 'Competitions', 'Approve before they open'), ('app/#admin/super', 'Super Offers', 'Joint sales'), ('app/#admin/shared', 'Shared ownership', 'Demo only'), ('app/#admin/community', 'Community', 'Posts and topics'),
        ('app/#admin/prices', 'Comps and prices', 'The sales behind the guide'), ('app/#admin/content', 'Website', 'Banner, featured cards and FAQs'), ('app/#admin/send', 'Messages to members', 'Send a notice'), ('app/#admin/prompts', 'AI prompts', 'What the AI is told to do'), ('app/#admin/insights', 'Insights', 'Sales, fees and members'), ('app/#admin/audit', 'Activity record', 'Who did what'), ('app/#admin/settings', 'Settings', 'Switches for the whole site')]),
    ('Legal', [
        ('terms/', 'Terms', 'Rules for using Hobby Index'), ('privacy/', 'Privacy', 'How personal data is used'), ('cookies/', 'Cookies', 'What is saved on your device'),
        ('competition-rules/', 'Competition rules', 'Free entry, draws and winners'), ('accessibility/', 'Accessibility', 'Making the site work for everyone'),
        ('photo-credits/', 'Image credits', 'How the pictures were made')]),
]


def all_pages():
    n, out = 0, ''
    for t, items in LIST:
        rows = ''
        for u, name, d in items:
            n += 1
            rows += f'<li><a href="../{u}"><i>{n:02d}</i><span><b>{name}</b><small>{d}</small></span>{ic("arrow")}</a></li>'
        out += f'<div class="ap-g"><h2 class="x-h3">{t}</h2><ul>{rows}</ul></div>'
    missing = set(PAGES) - {u.split('/')[0] for _, i in LIST for u, *_ in i}
    assert not missing, f'not on the all-pages list: {missing}'
    page('all-pages', 'All pages', 'Every page of the Hobby Index website in one list.',
         f'<section class="x-hero tight lg-h"><div class="b-wrap">{h1("Every page", "g:in one place")}<p class="b-lead">{n} pages to look through. Choose any one to open it.</p></div></section>' + sec(out, True, '', 'x-top'))


all_pages()

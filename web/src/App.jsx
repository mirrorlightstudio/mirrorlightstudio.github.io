import { ShieldCheck, Footprints, Sparkles, KeyRound, Languages, WifiOff, Mail, Smartphone, CalendarDays, Gem, Undo2, Trophy, Map as MapIcon, UserRound, Cloud } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { ComingSoonGames, GamePage } from './ComingSoon'
import { deleteHonkadoo, DeleteHonkadoo } from './DeleteHonkadoo'

const APPSTORE_URL = 'https://apps.apple.com/app/id6819255416'
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.ronitgupta.lumenvault'
const EMAIL = 'mirrorlightstudio@gmail.com'

const worlds = [
  { img: 'archives', name: 'The Archives', text: 'Rats patrol the stacks while a red laser seals the door.' },
  { img: 'caves', name: 'The Crystal Caves', text: 'Prisms split the light while bats circle overhead.' },
  { img: 'garden', name: 'The Sunken Garden', text: 'Blinking green lasers and frogs that leap when you do.' },
  { img: 'heart', name: 'The Heart of Light', text: 'Every trick so far, and shadow wisps in the dark.' },
  { img: 'frozen', name: 'The Frozen Wing', text: 'Slide across the ice until a wall, a mirror or plain stone stops you.' },
  { img: 'atrium', name: 'The Grand Atrium', text: 'Three floors at once. Light falls through glass, and sentinels move when you take the stairs.' },
]

const features = [
  { icon: ShieldCheck, title: 'Every room is solvable', text: 'Each of the 200 rooms is checked by a solver. Difficulty climbs steadily, with Hard rooms and a breather after each one.' },
  { icon: Footprints, title: 'Think before you move', text: 'Creatures step when you step. Limited sparks and five hearts make every move count.' },
  { icon: Sparkles, title: 'New tricks each world', text: 'Crumbling floors, prisms, ice, clockwork mirrors, gates, portals and stairs between floors.' },
  { icon: Gem, title: 'Collect light shards', text: 'Grab every glowing shard in a room for a bonus, if you can find the route.' },
  { icon: Undo2, title: 'Boosters when you need them', text: 'Rewind takes back 3 moves. The Freeze Bell stops creatures for 3 turns.' },
  { icon: Trophy, title: 'Leaderboards', text: 'Compare total stars and Daily Vault scores, with your own profile picture.' },
  { icon: KeyRound, title: 'Secrets to find', text: 'Five hidden easter eggs unlock secret lantern colours.' },
  { icon: CalendarDays, title: 'A new room every day', text: 'The Daily Vault gives everyone the same fresh puzzle each day.' },
  { icon: WifiOff, title: 'Free, plays offline', text: 'No sign-up needed. Your progress also saves online, and a save code moves it to a new phone.' },
]

const updates = [
  { icon: MapIcon, title: 'The vault is a map', text: 'Mira walks along a winding path to every room you open.' },
  { icon: UserRound, title: 'Your profile', text: 'Pick a picture of Mira or a lantern, choose a name and see your stats.' },
  { icon: Gem, title: 'Light shards and boosters', text: 'Shards to collect in almost every room, plus Rewind and the Freeze Bell.' },
  { icon: Cloud, title: 'Online save', text: 'Progress saves online. A save code moves it to a new phone.' },
]

const languages = ['English', 'Español', 'Português', 'Français', 'Deutsch', 'Bahasa Indonesia', 'हिन्दी', '日本語', '한국어', '中文']

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
      <rect x="3" y="3" width="26" height="26" rx="7" className="fill-card stroke-border" />
      <path d="M7 22 L16 10 L25 22" fill="none" stroke="var(--laser)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="10" r="2.6" fill="var(--primary)" />
    </svg>
  )
}

function Phone({ src, alt, className = '' }) {
  return (
    <div className={`relative rounded-[2rem] border border-white/10 bg-black p-2 shadow-2xl shadow-black/60 ${className}`}>
      <img src={`/img/${src}.jpg`} alt={alt} width="420" height="910" loading="lazy" className="block w-full rounded-[1.5rem]" />
    </div>
  )
}

function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="/" className="flex items-center gap-2.5 font-display text-base font-bold tracking-wide no-underline">
          <Logo /> Mirrorlight Studio
        </a>
        <div className="flex items-center gap-1 text-sm">
          <Button variant="ghost" size="sm" href="/#games">Games</Button>
          <Button variant="ghost" size="sm" href="/#privacy">Privacy</Button>
          <Button variant="ghost" size="sm" href="/#contact" className="hidden sm:inline-flex">Contact</Button>
        </div>
      </nav>
    </header>
  )
}

function StoreButtons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="lg" href={PLAY_URL}>
        <Smartphone /> Get it on Google Play
      </Button>
      <Button size="lg" variant="outline" href={APPSTORE_URL}>
        <Smartphone /> Download on the App Store
      </Button>
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-16 md:grid-cols-[1.15fr_1fr] md:pt-24 md:pb-24">
        <div className="relative z-10">
          <Badge variant="outline" className="mb-6 gap-1.5 border-primary/40 bg-primary/10 px-3 py-1 text-primary">
            <Sparkles /> Lumen Vault is out now on Android and iPhone
          </Badge>
          <h1 className="font-display text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Bend the light.<br />
            <span className="bg-gradient-to-r from-primary via-[oklch(0.78_0.18_40)] to-laser bg-clip-text text-transparent">Escape the vault.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Mirrorlight Studio makes small puzzle games about light, patience and clever moves. Our first game, Lumen Vault, is a laser escape puzzle with 200 rooms across ten worlds.
          </p>
          <div className="mt-8"><StoreButtons /></div>
        </div>

        <div className="relative mx-auto w-full max-w-[15rem] md:max-w-[19rem]">
          <svg viewBox="0 0 400 600" className="pointer-events-none absolute -inset-x-24 -top-10 -z-0 h-[115%] w-[calc(100%+12rem)]" aria-hidden="true">
            <defs>
              <filter id="glow"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            <path className="laser-path" d="M0 120 L310 60 L60 330 L380 470" fill="none" stroke="var(--laser)" strokeWidth="3" strokeLinejoin="round" filter="url(#glow)" opacity="0.85" />
            {[[310, 60], [60, 330]].map(([x, y]) => (
              <rect key={x} x={x - 9} y={y - 9} width="18" height="18" rx="3" transform={`rotate(45 ${x} ${y})`} fill="var(--card)" stroke="var(--beam)" strokeWidth="2" />
            ))}
          </svg>
          <Phone src="archives" alt="Lumen Vault: a red laser crosses a room in The Archives while rats patrol" className="relative rotate-2" />
        </div>
      </div>
    </section>
  )
}

function Stats() {
  const items = [['200', 'rooms'], ['10', 'worlds'], ['1', 'new room a day'], ['10', 'languages']]
  return (
    <div className="border-y border-border/60 bg-card/40">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 sm:grid-cols-4">
        {items.map(([n, label]) => (
          <div key={label} className="text-center">
            <dt className="sr-only">{label}</dt>
            <dd className="font-display text-3xl font-bold text-primary">{n}</dd>
            <dd className="mt-1 text-sm text-muted-foreground">{label}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Updates() {
  return (
    <div className="mt-16 grid items-center gap-10 rounded-3xl border border-border/60 bg-card/40 p-6 md:grid-cols-[1fr_auto] md:p-10">
      <div>
        <Badge variant="secondary" className="mb-4 px-2.5 py-1 text-sm font-normal"><Sparkles className="size-4" /> New in the latest update</Badge>
        <h3 className="font-display text-2xl font-bold">A whole new way through the vault</h3>
        <p className="mt-2 max-w-lg text-muted-foreground">Every room was rebuilt tall to fill your phone screen, and the vault got a lot more to do.</p>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {updates.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="size-5" /></div>
              <div><div className="font-semibold">{title}</div><div className="text-sm text-muted-foreground">{text}</div></div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto flex gap-4">
        <Phone src="map" alt="The vault map: Mira's path to the next room" className="w-36 -rotate-3 md:w-44" />
        <Phone src="pictures" alt="Choosing a profile picture of Mira or a lantern" className="w-36 rotate-3 md:w-44" />
      </div>
    </div>
  )
}

function Games() {
  return (
    <section id="games" className="mx-auto max-w-6xl px-5 py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-4">
          <img src="/img/icon.png" alt="Lumen Vault app icon" width="72" height="72" className="size-16 rounded-2xl shadow-lg" />
          <div>
            <h2 className="font-display text-3xl font-bold">Lumen Vault</h2>
            <p className="text-muted-foreground">Laser escape puzzle · Free</p>
          </div>
        </div>
        <p className="max-w-xl text-muted-foreground">
          Mira's first night shift at the city museum goes wrong when an old lantern wakes up and the security lasers seal every door. Bend the light with mirrors, dodge the creatures that patrol each room, and find your way out.
        </p>
      </div>

      <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-6">
        {worlds.map(w => (
          <figure key={w.img} className="w-[62vw] max-w-[15rem] shrink-0 snap-center md:w-auto md:max-w-none">
            <Phone src={w.img} alt={`${w.name}: ${w.text}`} />
            <figcaption className="mt-4">
              <div className="font-display font-bold">{w.name}</div>
              <div className="text-sm text-muted-foreground">{w.text}</div>
            </figcaption>
          </figure>
        ))}
      </div>

      <Updates />

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <Card key={title} className="gap-3 bg-card/70 transition-colors hover:border-primary/30">
            <CardHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="size-5" /></div>
              <CardTitle className="text-base">{title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{text}</CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-4 bg-card/70">
        <CardHeader>
          <div className="flex items-center gap-2 text-primary"><Languages className="size-5" /><CardTitle className="text-base text-foreground">Play in 10 languages</CardTitle></div>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {languages.map(l => <Badge key={l} variant="secondary" className="px-2.5 py-1 text-sm font-normal">{l}</Badge>)}
        </CardContent>
      </Card>

      <div className="mt-12 flex justify-center"><StoreButtons /></div>

      <ComingSoonGames />
    </section>
  )
}

function Section({ title, children }) {
  return (
    <section className="space-y-3">
      <h3 className="text-lg font-bold text-foreground">{title}</h3>
      <div className="space-y-3 text-muted-foreground [&_a]:text-primary [&_a]:underline">{children}</div>
    </section>
  )
}

function GamePolicy({ id, name, summary, intro, children }) {
  return (
    <Card id={id} className="mt-8 scroll-mt-20 bg-background/60">
      <CardHeader>
        <CardTitle className="font-display text-2xl">{name}</CardTitle>
        <div className="mt-2 flex flex-wrap gap-2">
          {summary.map(s => <Badge key={s} variant="outline" className="px-2.5 py-1 text-sm font-normal text-muted-foreground">{s}</Badge>)}
        </div>
      </CardHeader>
      <CardContent className="space-y-8 leading-relaxed">
        <p className="text-muted-foreground">{intro}</p>
        {children}
      </CardContent>
    </Card>
  )
}

const ADMOB_TEXT = 'The game shows ads provided by Google AdMob. To show and measure ads, AdMob may collect your device\'s advertising ID, approximate location based on your IP address, and information about how you interact with ads and the app. Where required by law, you are asked for consent before personalised ads are shown.'

function Privacy() {
  const games = [['#privacy-lumen-vault', 'Lumen Vault'], ['#privacy-knuckle-highway', 'Knuckle Highway'], ['#privacy-honkadoo', 'Honkadoo']]
  return (
    <section id="privacy" className="scroll-mt-16 border-t border-border/60 bg-card/30">
      <div className="mx-auto max-w-3xl px-5 py-20">
        <h2 className="font-display text-3xl font-bold">Privacy policy</h2>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: December 18, 2026</p>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          This policy covers every game made by Mirrorlight Studio (“we”, “us”). Each game has its own section below, because each one uses different services. The last section applies to all of our games.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {games.map(([href, name]) => <Button key={href} variant="outline" size="sm" href={href}>{name}</Button>)}
          <Button variant="outline" size="sm" href="#privacy-all">All games</Button>
        </div>

        <GamePolicy id="privacy-lumen-vault" name="Lumen Vault"
          summary={['No account needed', 'Optional online save and leaderboards', 'Ads by Google AdMob', 'Anonymous gameplay stats']}
          intro="Lumen Vault is our laser escape puzzle for Android, iPhone and iPad. This section explains what information it uses and why.">
          <Section title="Information stored on your device">
            <p>Your progress (rooms completed, stars, hearts, lantern colours, secrets found and settings) is saved on your device. A backup copy is kept in the app's own storage on the same device, so progress isn't lost if the phone clears space. The game does not ask for your real name, email address, contacts or precise location. The services listed below (Google AdMob, Google Firebase and RevenueCat) run on their own servers.</p>
          </Section>
          <Section title="Online save and leaderboards">
            <p>Newer versions of the game keep a copy of your progress online, so it can be moved to a new phone. To do this, the game signs you in quietly with an anonymous Firebase Authentication account (a random user ID, with no email or password). Your progress, the player name you choose (optional) and the time of your last save are stored in Google Cloud Firestore, under that random ID.</p>
            <p>If you ask for a save code in your Profile, the code is stored with your random ID so you can bring your progress to another phone. Anyone who has your code can copy your progress, so keep it to yourself.</p>
            <p>The leaderboards show your player name with your total stars and your Daily Vault result. Other players can see these. If you don't set a name, your score is shown as “Player”.</p>
            <p>You can delete all of this at any time in Settings &gt; Delete my online data. This removes your online save, your leaderboard scores and the anonymous account, and the game stops sending anything online from that phone. Your progress on the phone itself is kept.</p>
          </Section>
          <Section title="Advertising">
            <p>{ADMOB_TEXT}</p>
            <p>On iPhone and iPad, the game asks your permission before your device's advertising identifier can be used (App Tracking Transparency). If you choose “Ask App Not to Track”, you still see ads, but they are not personalised.</p>
            <p>Learn more at <a href="https://policies.google.com/technologies/ads">policies.google.com/technologies/ads</a>.</p>
          </Section>
          <Section title="Gameplay statistics">
            <p>From version 1.3, the game sends anonymous gameplay events, such as when a room is started, won or failed, to Google Analytics for Firebase. This shows us which rooms are too hard so we can improve them. Firebase may also receive basic device information such as device model, operating system version, approximate region and an app instance ID. Collection of the advertising ID by Firebase and ad personalisation signals are turned off, and these statistics are not linked to your name.</p>
            <p>We link Google Analytics for Firebase to Google Ads so we can count how many installs our own Lumen Vault ads bring in (the first time the game is opened). Ad personalisation signals stay off, and we do not share this data with other advertisers.</p>
            <p>We also use Firebase Remote Config to adjust game settings, such as how often ads appear, without an app update. Learn more at <a href="https://firebase.google.com/support/privacy">firebase.google.com/support/privacy</a>.</p>
          </Section>
          <Section title="In-app purchases">
            <p>Purchases are processed by Google Play on Android and by the App Store on iPhone and iPad. We use RevenueCat to confirm purchases and restore them on a new device. RevenueCat receives an anonymous app user ID and your purchase history, but not your payment details. Learn more at <a href="https://www.revenuecat.com/privacy">revenuecat.com/privacy</a>.</p>
          </Section>
          <Section title="Children">
            <p>The game is suitable for all ages but is not directed at children under 13. If you believe a child has shared personal information with us, contact us and we will help remove it.</p>
          </Section>
        </GamePolicy>

        <GamePolicy id="privacy-knuckle-highway" name="Knuckle Highway"
          summary={['No account needed', 'Progress stays on your device', 'Ads by Google AdMob', 'Anonymous gameplay stats', 'Online races with friends']}
          intro="Knuckle Highway is our motorcycle combat racing game. This section explains what information it uses and why.">
          <Section title="Information stored on your device">
            <p>Your progress (coins, bikes, paint jobs, upgrades, unlocked roads, best results, daily rewards and challenges, World Series results and settings) and the player name you choose are saved on your device. The game does not ask for your real name, email address, contacts or precise location.</p>
          </Section>
          <Section title="Gameplay statistics">
            <p>From version 0.3.7, the game sends anonymous gameplay events to Google Analytics, a Google service we use through Firebase. These say which road, bike, difficulty and weather you raced with, how the race ended (your place, time, knockouts, crashes and coins won, or how far you got if you left early), and when you open the shop, watch an ad or make a purchase. This shows us which roads are too hard and what to improve.</p>
            <p>Each install gets a random ID made by the game, so we can count players without knowing who they are. Your player name, real name and contact details are never sent, and the advertising ID is not used for these statistics. The events travel over an encrypted connection, and Google may see your IP address as part of that connection. We use these statistics only to improve the game, not for advertising. Learn more at <a href="https://firebase.google.com/support/privacy">firebase.google.com/support/privacy</a>.</p>
          </Section>
          <Section title="Online races with friends">
            <p>When you race friends online with a room code, the game sends your player name, your bike and its paint colour, and your position, speed and moves during the race to our game server, so the other players in your room can see you. The connection is encrypted. The server passes this to the players in your room while the race is running and does not save it. The server is hosted by Render, which may keep short-term technical logs such as IP addresses to run its service. Learn more at <a href="https://render.com/privacy">render.com/privacy</a>.</p>
            <p>When you race on the same Wi-Fi, the same information goes directly between the phones on your network and not through our server. Player names are checked for offensive words. You don't have to play online, and the rest of the game works without it.</p>
          </Section>
          <Section title="Advertising">
            <p>{ADMOB_TEXT}</p>
            <p>Learn more at <a href="https://policies.google.com/technologies/ads">policies.google.com/technologies/ads</a>.</p>
          </Section>
          <Section title="In-app purchases">
            <p>Purchases (such as removing ads or buying coins) are processed by Google Play on Android and by the App Store on iPhone and iPad. The game only receives confirmation of what you bought so it can give you the item. We never see your payment details. You can restore one-time purchases from the game's settings.</p>
          </Section>
          <Section title="Children">
            <p>The game includes fighting with fists and weapons and is not directed at children under 13. If you believe a child has shared personal information with us, contact us and we will help remove it.</p>
          </Section>
        </GamePolicy>

        <GamePolicy id="privacy-honkadoo" name="Honkadoo"
          summary={['No account needed', 'Progress saved on your device', 'Optional online save, friends and chat', 'Ads by Google AdMob', 'Play data and crash reports you can turn off']}
          intro="Honkadoo is our car puzzle game. This section explains what information it uses and why.">
          <Section title="Information stored on your device">
            <p>Your progress (levels, stars, daily puzzle results and power-ups), your settings, your name in the game and picture, are saved on your device. If your phone makes backups, they may include your progress.</p>
            <p>The game does not ask for your real name, email address, phone number, contacts, photos or location. Your name in the game is picked from ready-made words, unless you type your own. Please don't use your real name.</p>
          </Section>
          <Section title="Online save">
            <p>Online save is off until you turn it on. It keeps a copy of your progress online so you don't lose it if you change or lose your phone. If you never turn it on and never use a save code, nothing from your save is sent over the internet.</p>
            <p>When you turn it on, the game signs you in with an anonymous Firebase Authentication account: a random player ID, with no email or password. Your progress, settings, name in the game and picture, and the time of your last save are stored under that ID in Google Cloud Firestore, in the United States. We use this only to make Online save, friends and chat work, not for advertising or statistics.</p>
            <p>If you ask for a save code, a copy of your save is stored with that code so you can open it on another phone. Anyone who has your code can copy your progress, so keep it to yourself. Other players can't see your save.</p>
            <p>The connection is encrypted. Google runs these services for us and can see your IP address when the game connects. Learn more at <a href="https://firebase.google.com/support/privacy">firebase.google.com/support/privacy</a>.</p>
          </Section>
          <Section title="Play data">
            <p>If “Help improve the game” is on in Settings (it is on at first), the Honkadoo app on iPhone and Android sends short game events to Google Analytics for Firebase: for example that level 12 was won in 3 taps and 41 seconds, or that a power-up was used. They help us find levels that are too hard and make the game better. They do not include your names, friends, chat, codes or anything else you type, and they are not linked to your online save.</p>
            <p>Play data does not use your advertising ID, and we do not sell or share it for ads. Google processes the events for us; it also receives the app version, phone model and system, language and rough country. You can turn this off at any time in Settings &gt; Help improve the game; nothing more is sent from then on. To ask us to delete play data, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          </Section>
          <Section title="Crash reports">
            <p>If “Help improve the game” is on in Settings, the Honkadoo app on iPhone and Android sends a crash report to Firebase Crashlytics when the game crashes or hits an error: where in the game's code it happened, the screen and level, the app version, the phone model and system, and how much memory was free. It helps us find and fix what breaks.</p>
            <p>A crash report never includes your names, friends, chat or codes, it is not linked to you or your online save, and it is not used for ads or tracking. Google processes these reports for us and keeps them for 90 days. Turn “Help improve the game” off at any time and no more crash reports are sent; to ask us to delete them, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          </Section>
          <Section title="Ads">
            <p>The Honkadoo app on iPhone and Android shows ads from Google AdMob: a short video when you ask for a hint after level 9, and sometimes an ad between levels. To show and measure ads, Google may use your phone's advertising ID, your rough location from your internet address, and information about the ads you see.</p>
            <p>In the EEA, UK and Switzerland the game asks for your consent first, and you can change it in Settings &gt; Privacy &gt; Ad choices. We do not give Google your names, friends, chat or codes. Learn more at <a href="https://policies.google.com/privacy">policies.google.com/privacy</a>.</p>
          </Section>
          <Section title="Friends and gifts">
            <p>Friends works only with Online save on. You add a friend with a friend code, and both of you must accept. There is no player search, and the game never reads your phone's contacts.</p>
            <p>If you use Friends, the game keeps a small card for you online: your name in the game, picture, level, total stars, longest chain, today's daily puzzle result, which power-ups you have unlocked and whether your chat is on. It is shown to your friends, to players you send a request to, and to players who type your friend code.</p>
            <p>The game also keeps your friend code, friend requests, friends list, the players you blocked, and the ready-made reactions, gifts and requests for help you send or receive.</p>
          </Section>
          <Section title="Chat">
            <p>Chat is only between two friends who both turned it on. Before your first chat, the game asks what year you were born. Players who may be under 13 can't use chat. The game keeps only a yes or no on your phone, never the year, and never sends it online.</p>
            <p>If you use chat, the messages you send and receive are stored online: the text, who sent it and when. Only the two of you can read them in the game. When either of you opens the chat, the game deletes all but the last 50 messages and any that are older than 30 days. Removing or blocking a friend deletes the whole chat for both of you.</p>
            <p>A word filter on your phone checks typed names and messages and refuses rude words, links, email addresses and phone numbers. It can't catch everything, so never share private details in chat. You can turn chat off at any time in Settings &gt; Online save.</p>
          </Section>
          <Section title="Reports">
            <p>Chat is not secret from us. You can report a friend's messages or typed name. A report sends us the reason, both random player IDs, and a copy of the last 20 messages of that chat or the reported name. A person at Mirrorlight Studio reads it and may stop a player from chatting or using a typed name. If several players report the same person, that person's chat can be paused automatically until we have looked. We don't read chats that nobody reported, unless the law requires it.</p>
            <p>We keep reports for at most 90 days, then delete them. We may keep one longer only if it is needed for a police or safety matter.</p>
          </Section>
          <Section title="Deleting your online data">
            <p>Your online data is kept until you delete it, except for chat messages and reports, which are deleted as described above. You can delete it at any time in Settings &gt; Online save &gt; Delete my online data. This removes your online save, your save code, your player ID, and everything from Friends, including every chat you were in. Copies inside a report are kept for at most 90 days. Your progress on the phone is kept. You can also ask us by email: see <a href="/honkadoo/delete-data/">how to delete your Honkadoo data</a>.</p>
          </Section>
          <Section title="Children">
            <p>The game is suitable for all ages but is not directed at children under 13. It has no purchases. It shows ads, as described above. Chat is not available to players who may be under 13. If you believe a child has shared personal information with us, contact us and we will help remove it.</p>
          </Section>
        </GamePolicy>

        <Card id="privacy-all" className="mt-8 scroll-mt-20 bg-background/60">
          <CardHeader><CardTitle className="font-display text-2xl">All games</CardTitle></CardHeader>
          <CardContent className="space-y-8 leading-relaxed">
            <Section title="Your choices">
              <ul className="list-disc space-y-2 pl-5">
                <li>You can reset or limit your advertising ID in your device settings.</li>
                <li>On iPhone and iPad, you can change tracking permission at any time in Settings → Privacy &amp; Security → Tracking.</li>
                <li>Where available, you can change your ad consent choices from the privacy choices button in the game's settings.</li>
                <li>You can delete the game data on your phone by uninstalling the game or clearing its storage. Online data is deleted separately, as described in each game's section.</li>
                <li>You can contact us at any time with questions or requests about your data.</li>
              </ul>
            </Section>
            <Section title="Changes">
              <p>If this policy changes, we will update this page and the date above.</p>
            </Section>
            <Section title="Contact">
              <p>Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            </Section>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
      <Card className="items-center bg-gradient-to-br from-card to-accent/60 px-6 py-12 text-center">
        <Mail className="size-8 text-primary" />
        <h2 className="font-display text-3xl font-bold">Say hello</h2>
        <p className="max-w-md text-muted-foreground">Questions, bug reports or ideas for new rooms? We read every email.</p>
        <Button size="lg" href={`mailto:${EMAIL}`}>{EMAIL}</Button>
      </Card>
    </section>
  )
}

export default function App({ page }) {
  return (
    <>
      <Nav />
      <main>
        {page === deleteHonkadoo.slug ? <DeleteHonkadoo /> : page ? <GamePage slug={page} /> : <>
          <Hero />
          <Stats />
          <Games />
          <Privacy />
          <Contact />
        </>}
      </main>
      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row">
          <span className="flex items-center gap-2"><Logo /> © 2026 Mirrorlight Studio</span>
          <span className="flex gap-4"><a href="/#privacy">Privacy policy</a><a href={`mailto:${EMAIL}`}>Contact</a></span>
        </div>
      </footer>
    </>
  )
}

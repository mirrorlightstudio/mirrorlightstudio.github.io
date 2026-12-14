import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

const EMAIL = 'mirrorlightstudio@gmail.com'

// The page Google Play asks for: how to delete Honkadoo's online data. Keep it the same as the Honkadoo privacy section in App.jsx.
export const deleteHonkadoo = {
  slug: 'honkadoo/delete-data',
  title: 'Delete your Honkadoo online data · Mirrorlight Studio',
  blurb: 'How to delete your Honkadoo online save, save codes and player ID, in the game or by email.',
}

function Part({ title, children }) {
  return (
    <Card className="mt-6 bg-background/60">
      <CardHeader><CardTitle className="text-lg"><h2>{title}</h2></CardTitle></CardHeader>
      <CardContent className="space-y-3 leading-relaxed text-muted-foreground [&_a]:text-primary [&_a]:underline [&_strong]:text-foreground">{children}</CardContent>
    </Card>
  )
}

export function DeleteHonkadoo() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Delete your Honkadoo online data</h1>
      <p className="mt-6 leading-relaxed text-muted-foreground">
        Honkadoo is a car puzzle game by Mirrorlight Studio. Only players who turn on Online save (which Friends and chat also need) have anything stored online. If you never turned it on, there is nothing to delete.
      </p>
      <Part title="Delete it in the game">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Open Honkadoo and tap the gear to open <strong>Settings</strong>.</li>
          <li>Tap <strong>Online save</strong>.</li>
          <li>Tap <strong>Delete my online data</strong>, then <strong>Delete</strong>.</li>
        </ol>
        <p>It is deleted right away and Online save turns off. If the internet stops before everything is deleted, the game tells you. Tap Delete again to finish.</p>
      </Part>
      <Part title="Delete it by email">
        <p>If you can't use the game, for example because the phone is lost, email <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Delete my Honkadoo data')}`}>{EMAIL}</a> with the subject “Delete my Honkadoo data”.</p>
        <p>Include your <strong>Player ID</strong> (in Settings &gt; Online save) or your <strong>save code</strong>. The game never knows your real name or email, so without one of these we can't tell which save is yours. We email you when it is done.</p>
      </Part>
      <Part title="What is deleted">
        <ul className="list-disc space-y-2 pl-5">
          <li>Your online save: game progress, settings, name in the game and picture.</li>
          <li>Your save code. It stops working.</li>
          <li>Your random player ID.</li>
          <li>Everything from Friends: your card, friend code, requests, friends list, blocked players, reactions, gifts and requests for help. You also disappear from your friends' lists.</li>
          <li>Every chat you were in, for both players.</li>
        </ul>
      </Part>
      <Part title="What is kept">
        <p>If you or a friend reported a chat or a name, we keep the copy sent with that report for at most 90 days, then delete it. We may keep one longer only if it is needed for a police or safety matter.</p>
        <p>If another player blocked you, your random player ID can stay in their own list of blocked players. It is not linked to anything else.</p>
        <p>Your progress on your phone stays until you delete the game. If you used a save code on another phone, the progress on that phone stays too.</p>
        <p>Google, which stores the online data for us, can take up to 180 days to remove the deleted player ID from its backups, and keeps sign-in IP addresses for a few weeks for security.</p>
      </Part>
      <p className="mt-8 text-primary underline"><a href="/#privacy-honkadoo">Honkadoo privacy policy</a></p>
    </section>
  )
}

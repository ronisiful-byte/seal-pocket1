export interface LetterTemplate {
  id: string;
  title: string;
  body: string;
}

export const LETTER_TEMPLATES: LetterTemplate[] = [
  {
    id: "thinking",
    title: 'A random "Thinking of you"',
    body: `Hey,

No occasion. No news. I just thought about you and wanted to say it out loud.

I hope today is being gentle with you. I hope you ate something good and laughed at something stupid. I hope you know that someone out here thinks the world is a little softer because you're in it.

That someone is me, obviously.

Thinking of you, always.`,
  },
  {
    id: "birthday",
    title: "A birthday letter",
    body: `Happy birthday!

I was going to write something clever, but honestly I just want to say: I'm so glad you were born.

Thank you for another year of your terrible jokes, your good heart, and the way you make ordinary days feel like an occasion.

This year, I hope you get everything you're quietly hoping for — and a few things you didn't even know to ask for.

With all my love.`,
  },
  {
    id: "mothers",
    title: "Mother’s Day",
    body: `Hi Mum,

I don't say this enough: thank you.

For the packed lunches I complained about. For waiting up. For the way you always knew when something was wrong, even over the phone, even when I said I was fine.

I hope today is slow and warm and entirely about you. You deserve a whole week of it, really.

I love you more than I remember to say.`,
  },
  {
    id: "friends",
    title: "To ur childhood best friends",
    body: `To my childhood best friend,

We've known each other so long that we basically learned to be people together. Isn't that wild?

Thank you for the summers that felt endless, the secrets you never told, and the fact that we can go months without talking and still pick up mid-sentence.

If I could do it all again, I'd still choose you for the sandbox.

Always your friend.`,
  },
  {
    id: "valentine",
    title: "Will You Be My Valentine?",
    body: `Hey you,

Quick question: will you be my Valentine?

I know it's a made-up holiday with overpriced flowers, but I like made-up reasons to tell you that you're my favourite person to do nothing with.

So — cheap chocolate, a bad movie, and me? Say yes.

Yours, if you'll have me.`,
  },
  {
    id: "missing",
    title: "Missing you",
    body: `Dear you,

I miss you in the small ways most. Your mug on the counter. The way you hum when you're concentrating. The specific sound of your laugh in another room.

Distance is strange like that — everything ordinary turns into something I'm saving up to tell you.

Consider this a small piece of me, arriving early.

Miss you. Come back soon.`,
  },
  {
    id: "hug",
    title: "Sending a digital hug",
    body: `This is a hug in letter form.

Wrap it around your shoulders. Squeeze once for me.

You don't have to reply, or explain, or be okay today. You just have to know that someone is on the other side of this screen, rooting for you with their whole chest.

Sending you the warm kind of hug, the long one, the one that doesn't let go first.`,
  },
  {
    id: "capsule",
    title: "Memory Time Capsule",
    body: `Dear future us,

It's today, and I'm writing this down so we don't forget what it felt like.

The weather was ordinary. We had too much to do. We were a little tired and a lot lucky and we didn't know it yet.

If you're reading this years later: I hope we kept the good people. I hope we were brave. I hope we still laughed at the same silly things.

Sealed with love, from right now.`,
  },
];

export function templateById(id: string): LetterTemplate | undefined {
  return LETTER_TEMPLATES.find((t) => t.id === id);
}

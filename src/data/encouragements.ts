export const successPhrases = [
  'Fantastiskt!',
  'Wow, du är jätteduktig!',
  'Bra R!',
  'Räven är stolt över dig!',
  'Superbraaa!',
  'Du är en stjärna!',
  'Helt otroligt!',
  'Toppen!',
  'Kanon!',
  'Du fixade det!',
];

export const nearMissPhrases = [
  'Nästan! Försök en gång till!',
  'Du är så nära!',
  'Jättebra försök!',
  'Bara lite till!',
  'Snart har du det!',
];

export const encouragePhrases = [
  'Vi provar igen!',
  'Övning ger färdighet!',
  'Du kan! Försök igen!',
  'Alla behöver öva!',
  'Kom igen, du klarar det!',
];

export const parentApprovePhrases = [
  'Bra jobbat!',
  'Fint!',
  'Snyggt!',
  'Jättebra!',
];

export function randomFrom(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
}

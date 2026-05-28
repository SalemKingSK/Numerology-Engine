export interface CompoundData {
  compound: number;
  reduced: number;
  name: string;
  isKarmicDebt: boolean;
  isMasterNumber: boolean;
  symbolism: string;
  vibrationalEssence: string;
  karmicDynamics?: string;
  manifestationPatterns: string;
}

const COMPOUND_LIST: CompoundData[] = [
  {
    compound: 10, reduced: 1, name: "The Wheel of Fortune",
    isKarmicDebt: false, isMasterNumber: false,
    symbolism: "The Wheel of Fortune, turning endlessly — Isis and Osiris governing rise and fall.",
    vibrationalEssence: "The 10/1 Personal Year operates as a karmic engine of instant manifestation. Whatever the individual directs their will toward during this year has an unusual capacity to materialize rapidly. The Wheel of Fortune symbolism carries a precise meaning: the year's circumstances turn according to the individual's desires, but they turn with the wheel's full momentum. The name one builds during this year, the reputation one establishes — all will become known.",
    karmicDynamics: "The 10/1 year brings past actions into present manifestation with unusual speed. Positive karma produces visible opportunities that seem to arrive without effort. Negative karma surfaces just as rapidly, bringing obstacles that force confrontation with previously avoided responsibilities.",
    manifestationPatterns: "Individuals experiencing 10/1 years often report synchronicities that feel almost theatrical in their precision. There is rarely mediocrity with 10/1: the year's outcomes tend toward extremes — great success or significant failure, rapid advancement or sudden reversal."
  },
  {
    compound: 11, reduced: 2, name: "Strength",
    isKarmicDebt: false, isMasterNumber: true,
    symbolism: "A woman holding open the jaw of a lion. Master Number of spiritual illumination.",
    vibrationalEssence: "The 11/2 Personal Year is one of the most spiritually significant compound numbers in the Chaldean system. The 11 is a Master Number representing the higher octave of 2's receptive energy — the Illumination number, the Intuition number, the channel through which spiritual vision penetrates ordinary consciousness.\n\nThe image of the woman holding open the lion's jaw captures the year's essential dynamic: tremendous power that must be controlled through gentleness rather than force. The 11/2 year's strength is not the strength of domination but the strength of containment.",
    karmicDynamics: "The 11/2 year brings karmic tests around the integration of spiritual vision with practical relationship. Past-life patterns of misusing psychic or intuitive abilities create the year's curriculum.",
    manifestationPatterns: "Individuals in 11/2 years frequently report intensified intuitive experiences — dreams that carry precognitive information, synchronicities that feel guided by unseen intelligence. The year's partnerships carry unusual significance."
  },
  {
    compound: 12, reduced: 3, name: "The Sacrifice",
    isKarmicDebt: false, isMasterNumber: false,
    symbolism: "The Sacrifice — or the Victim; one sacrificed for the plans or intrigues of others.",
    vibrationalEssence: "The 12/3 Personal Year introduces a quality of suffering and anxiety into the 3's normally joyful expressive cycle. The individual's creative and communicative efforts are frequently diverted, exploited, or undermined by others. The year's outward theme remains expression and expansion, but the hidden current involves sacrifice — giving more than one receives.",
    karmicDynamics: "The 12/3 year brings karmic lessons around the relationship between giving and receiving. Past-life patterns of martyrdom, of allowing oneself to be exploited, create the energetic template.",
    manifestationPatterns: "Individuals in 12/3 years frequently find their creative work appropriated by others, their ideas adopted without credit. The year's essential teaching is discernment in giving — establishing boundaries that protect creative energy from depletion."
  },
  {
    compound: 13, reduced: 4, name: "Rebirth",
    isKarmicDebt: true, isMasterNumber: false,
    symbolism: "Rebirth — change of plans, change of place, upheaval and destruction; death as symbolic ending and new beginning.",
    vibrationalEssence: "The 13/4 Personal Year carries one of the four Karmic Debt numbers, introducing the most dramatic transformative energy into the 4's normally stable foundation-building cycle. The individual's efforts to establish structure and security are continually disrupted by forces of change that operate beyond their control. Each disruption creates the necessity for the discipline the individual's karma requires them to develop.",
    karmicDynamics: "The 13/4 year brings the karmic debt of laziness and irresponsibility from past lives. The upheaval is not punishment but education: each disruption creates the necessity for disciplined effort and responsible action.",
    manifestationPatterns: "The 13/4 year produces sudden and unexpected changes where the individual seeks security. Career plans may be overturned; financial structures shaken; living situations changed. The essential teaching is that true foundation cannot be built on rigid attachment to existing structures."
  },
  {
    compound: 14, reduced: 5, name: "Magnetic Movement",
    isKarmicDebt: true, isMasterNumber: false,
    symbolism: "Movement, combination of people and things; danger from natural elements; fortunate dealings with money but with risk.",
    vibrationalEssence: "The 14/5 Personal Year carries the second Karmic Debt number, introducing the lesson of balanced freedom into the 5's expansive change cycle. The year's energy is magnetic — it draws people, opportunities, and circumstances toward the individual with unusual force. The 14 compound has a special association with magnetic communication with the public through writing, publishing and all media.",
    karmicDynamics: "The 14/5 year brings the karmic debt of misused freedom and irresponsible behavior from past lives. Each opportunity carries embedded risks that require careful navigation.",
    manifestationPatterns: "The 14/5 year produces a paradox: extraordinary magnetic power to attract people and opportunities, combined with constant risk of loss through others' unreliability. The individual's communicative abilities operate at peak effectiveness."
  },
  {
    compound: 15, reduced: 6, name: "The Enchantment",
    isKarmicDebt: true, isMasterNumber: false,
    symbolism: "Revolution, upheaval, strife when associated with 4 or 8; enchantment, eloquence, and magnetic charisma otherwise.",
    vibrationalEssence: "The 15/6 Personal Year carries the third Karmic Debt number, introducing the most complex energy into the 6's normally harmonious service cycle. The year's energy carries what practitioners call 'the essence of enchantment' — a magnetic quality that draws people, opportunities, and resources toward the individual with almost supernatural force.",
    karmicDynamics: "The 15/6 year's karmic debt operates through the relationship between personal power and responsibility. Past-life patterns of using magnetic influence for selfish purposes create the year's critical test.",
    manifestationPatterns: "When constructive, the 15/6 year produces extraordinary capacity for obtaining gifts and favors from others. When destructive, it produces manipulation and exploitation. The challenge is maintaining ethical integrity while wielding the 15's considerable power."
  },
  {
    compound: 16, reduced: 7, name: "The Shattered Citadel",
    isKarmicDebt: true, isMasterNumber: false,
    symbolism: "A tower struck by lightning, from which a man with a crown is falling — the Shattered Citadel.",
    vibrationalEssence: "The 16/7 Personal Year carries the fourth and most intense Karmic Debt number. The Tower card symbolism captures the year's essential dynamic: lightning from heaven strikes the citadel, destroying what was constructed on false foundations and creating the necessity for authentic reconstruction. The year's catastrophes are not random misfortunes but precise corrections.",
    karmicDynamics: "The 16/7 year brings the karmic debt of ego and arrogance from past lives. Each destruction removes something built on ego; each fall humbles something that had become prideful.",
    manifestationPatterns: "The 16/7 year produces sudden disruptions where the individual has built their sense of security. Belief systems may collapse; spiritual practices may prove ineffective; intellectual frameworks may reveal fundamental flaws. Surrender rather than resistance is the key."
  },
  {
    compound: 17, reduced: 8, name: "The Star of the Magi",
    isKarmicDebt: false, isMasterNumber: false,
    symbolism: "The 8-pointed Star of Venus; peace, love, immortality; the name lives after them.",
    vibrationalEssence: "The 17/8 Personal Year carries the most spiritually elevated compound vibration in the entire 8-series. The 8's material authority becomes the vehicle for expressing higher love, deeper peace, and lasting significance. The 'Number of immortality' indicates that the year's accomplishments have lasting significance — they contribute to the individual's legacy in ways that transcend their mortal lifespan.",
    karmicDynamics: "The 17/8 year often represents the flowering of exceptionally positive karma related to past-life spiritual achievement. Material success and spiritual fulfillment converge.",
    manifestationPatterns: "The 17/8 year produces material achievement that carries spiritual significance. The individual's professional success and authority are not merely secular accomplishments but expressions of higher purpose. Their leadership inspires others."
  },
  {
    compound: 18, reduced: 9, name: "Materialism Striving to Destroy Spirit",
    isKarmicDebt: true, isMasterNumber: false,
    symbolism: "A rayed moon from which drops of blood are falling; a wolf and dog catching the drops — materialism striving to destroy spirit.",
    vibrationalEssence: "The 18/9 Personal Year carries the most difficult symbolism of all Chaldean compound numbers. The image of the bleeding moon, predatory animals, and scavenging crab paints a picture of spiritual vitality under attack by materialistic forces. The individual's capacity for release, compassion, and transcendence is tested by circumstances that demand material focus.",
    karmicDynamics: "The 18/9 year brings the karmic debt of misused power and material exploitation from past lives. The year's tests force confrontation with the consequences of spiritual neglect.",
    manifestationPatterns: "The 18/9 year produces situations where material and spiritual values come into sharp conflict. The individual may face decisions that appear to require choosing between financial survival and ethical integrity."
  },
  {
    compound: 19, reduced: 1, name: "The Prince of Heaven",
    isKarmicDebt: false, isMasterNumber: false,
    symbolism: "The Sun, radiant and triumphant — the Prince of Heaven victorious over all temporal failure.",
    vibrationalEssence: "The 19/1 Personal Year carries what Cheiro described as 'all the power of the compound number 10, without the inherent dangers.' Where 10/1 offers karmic momentum that can be directed toward either constructive or destructive ends, 19/1 channels the 1's initiating force through the Sun's radiant beneficence, producing a year where success, happiness, esteem, and honor flow with unusual consistency.",
    karmicDynamics: "The 19/1 year often represents the resolution of karmic debts related to past-life abuse of power. The year's opportunities come with embedded tests of integrity.",
    manifestationPatterns: "This compound produces 'effortless success' — not that no effort is required, but that the effort invested yields returns disproportionate to the input. Projects launched during 19/1 years tend to gain momentum through favorable coincidence."
  },
  {
    compound: 20, reduced: 2, name: "The Awakening",
    isKarmicDebt: false, isMasterNumber: false,
    symbolism: "A winged angel sounding a trumpet while a man, woman, and child rise from a tomb with hands clasped in prayer.",
    vibrationalEssence: "The 20/2 Personal Year carries one of the most profound spiritual symbols in the Chaldean system. Called 'The Awakening' and 'The Judgement,' this compound number introduces a quality of spiritual calling into the 2's partnership cycle. The 2's receptive energy becomes a channel for higher purpose — a call to action for some great purpose, cause, or duty.",
    karmicDynamics: "The 20/2 year often represents a karmic turning point — the moment when the soul's deeper purpose becomes undeniable, when the individual can no longer ignore the call to serve their destined role.",
    manifestationPatterns: "The 20/2 year frequently produces experiences that feel like 'wake-up calls' — events that disrupt comfortable routines and challenge established priorities. The angel's trumpet is not a gentle suggestion; it is a summons that demands response."
  },
  {
    compound: 21, reduced: 3, name: "The Crown of the Magi",
    isKarmicDebt: false, isMasterNumber: false,
    symbolism: "The Universe; the Crown of the Magi — advancement, honors, elevation in life.",
    vibrationalEssence: "The 21/3 Personal Year carries one of the most auspicious compound vibrations in the entire Chaldean system. Where 12/3 brings sacrifice, 21/3 brings 'advancement, honors, elevation in life and general success.' The 2's cooperative energy opens doors that the 1's pioneering force then walks through. Cheiro emphasized this number 'means victory after long initiation and tests of determination.'",
    karmicDynamics: "The 21/3 year often represents the flowering of karma cultivated through previous cycles of disciplined effort. The year's honors are earned rewards for sustained creative work.",
    manifestationPatterns: "The 21/3 year produces visible advancement in creative and professional domains. The individual's work gains public recognition; their communication skills open doors to new opportunities. Honors, awards, promotions, and public acknowledgment characterize this cycle."
  },
  {
    compound: 22, reduced: 4, name: "The Fool",
    isKarmicDebt: false, isMasterNumber: true,
    symbolism: "A good man blinded by the folly of others, with a knapsack full of arrows; a dreamer who awakens only when surrounded by danger. Master Number of the Master Builder.",
    vibrationalEssence: "The 22/4 Personal Year is a Master Number year, representing the higher octave of 4's structural energy. Where the ordinary 4 builds through methodical discipline, the 22/4 builds on a scale that transforms not only the individual's life but also the lives of those around them. The 22 is the Master Builder number — a year where the individual's foundation-building efforts have the potential to create lasting structures of significant scale.",
    karmicDynamics: "The 22/4 year brings karmic tests around the responsible use of building power. The individual must learn to be the Master Builder rather than the master builder's tool.",
    manifestationPatterns: "The 22/4 year produces opportunities for significant construction — building businesses, organizations, systems, or structures that serve large numbers of people. The warning: others may seek to attach themselves to the individual's building efforts, steering it toward their own ends."
  },
  {
    compound: 23, reduced: 5, name: "The Royal Star of the Lion",
    isKarmicDebt: false, isMasterNumber: false,
    symbolism: "The Royal Star of the Lion — a promise of success, help from superiors, and protection from those in high places.",
    vibrationalEssence: "The 23/5 Personal Year carries what Cheiro described as 'a most fortunate number and a promise of success of one's plans.' The year's energy operates through channels of patronage, mentorship, and support from established authority. The year's fortunate events carry the quality of royal favor — support that arrives through the intervention of powerful figures who recognize the individual's potential.",
    karmicDynamics: "The 23/5 year often represents the flowering of positive karma related to past-life service to authority. The individual now receives the return on that karmic investment through patronage and protection.",
    manifestationPatterns: "The 23/5 year produces encounters with influential people who provide unexpected support. The individual may receive mentorship from established figures, may be recommended for positions by powerful advocates. Obstacles dissolve when confronted with the Royal Star's influence."
  },
  {
    compound: 24, reduced: 6, name: "Magnetic Attraction",
    isKarmicDebt: false, isMasterNumber: false,
    symbolism: "Assistance and association of those of rank and position; gain through love and the opposite sex; favorable in relation to future events.",
    vibrationalEssence: "The 24/6 Personal Year carries one of the most consistently favorable compound vibrations in the Chaldean system. The year's energy operates through attraction rather than pursuit — the individual's presence, their way of being in relationship, their capacity for care and service, draws supportive people and favorable circumstances toward them.",
    karmicDynamics: "The 24/6 year often represents the flowering of positive karma related to past-life service and loving care. The individual now receives the return through magnetic attraction of beneficial alliances.",
    manifestationPatterns: "The 24/6 year produces connections with people of position and influence who provide tangible support. These connections often develop through natural affinity rather than calculated networking. Partnerships formed during this cycle tend toward genuine affection and shared growth."
  },
  {
    compound: 25, reduced: 7, name: "Strength Through Experience",
    isKarmicDebt: false, isMasterNumber: false,
    symbolism: "Strength gained through experience; benefits obtained through observation of people and things; success given through strife and trials.",
    vibrationalEssence: "The 25/7 Personal Year carries a compound vibration that transforms the 7's introspective energy through the lens of hard-won wisdom. Cheiro described 25 as denoting 'strength gained through experience, and benefits obtained through observation of people and things.' The year's wisdom comes not from current experiences alone but from the activation of knowledge accumulated through past-life trials.",
    manifestationPatterns: "The 25/7 year produces situations that test and confirm the individual's hard-won wisdom. The compound number's assessment as 'not deemed exactly lucky' is important: benefits come through effort and willingness to engage with challenges. The year's rewards are substantial but earned."
  },
  {
    compound: 26, reduced: 8, name: "The Gravest Warnings",
    isKarmicDebt: false, isMasterNumber: false,
    symbolism: "Full of the gravest warnings for the future; disasters brought about by association with others; ruin by bad speculations and bad advice.",
    vibrationalEssence: "The 26/8 Personal Year carries one of the most severely cautionary compound vibrations in the Chaldean system. Cheiro's description is explicit: 'This number is full of the gravest warnings for the future. It foreshadows disasters brought about by association with others; ruin by bad speculations, by partnerships, unions and bad advice.' The year's material achievements are perpetually at risk.",
    karmicDynamics: "The 26/8 year brings karmic lessons around discernment in partnership. Past-life patterns of forming alliances with untrustworthy partners create the energetic template for the year's experiences.",
    manifestationPatterns: "The 26/8 year produces material opportunities that appear promising but prove dangerous. Business partnerships that seem advantageous dissolve into conflict; financial speculations result in losses. The year's successes come through self-reliance; its disasters come through misplaced trust."
  },
  {
    compound: 27, reduced: 9, name: "The Scepter",
    isKarmicDebt: false, isMasterNumber: false,
    symbolism: "The Scepter — a promise of authority, power, and command; reward from the productive intellect.",
    vibrationalEssence: "The 27/9 Personal Year carries the most favorable compound vibration in the entire 9-series. Cheiro described 27 as 'a good number and is symbolized as the Sceptre. It is a promise of authority, power and command. It indicates that reward will come from the productive intellect; that the creative faculties have sown good seeds that will reap a harvest.'",
    karmicDynamics: "The 27/9 year often represents the culmination of positive karma accumulated through cycles of creative service. The individual now reaps the harvest through positions of influence and authority.",
    manifestationPatterns: "The 27/9 year produces recognition and reward for intellectual and creative achievement. The individual's ideas gain authority; their creative work commands respect; their leadership is sought after. The command that 27/9 promises is constructive authority exercised for the benefit of those they lead."
  },
];

export const COMPOUNDS: Record<number, CompoundData> = Object.fromEntries(
  COMPOUND_LIST.map((c) => [c.compound, c])
);

export const PERSONAL_YEAR_MEANINGS: Record<number, string> = {
  1: `PERSONAL YEAR 1 — AN ACTIVE YEAR OF ADJUSTMENT

This is an extremely powerful doing year for personal growth and expression as we adjust to the changes wrought during the now-concluded PY9. The power of this year encourages us to dare to be different as we improve in self-confidence. This is an excellent year for breaking old habits, improving finances, and buying and selling on a wide scale.

ESOTERIC MEANING: THE BURDEN OF THE ARCHITECT. It's a year of radical isolation. You are the only one who can see the vision. It requires the "death" of your former identity to make room for the new seed. The focus is the emergence of the Self from the void.`,

  2: `PERSONAL YEAR 2 — A SPIRITUAL GROWTH YEAR OF SHARING

Though not with the power of a peak number, this is a year in which its own powerful nature can cause many a turbulent personality to embrace calmness. Spiritual development is the primary feature of this year with an enhanced awareness of life's more subtle qualities. Central to the growth is the need to actively develop the power of meditation.

ESOTERIC MEANING: THE PSYCHIC SPONGE. This isn't just about "waiting"; it's about developing extreme receptivity. You are learning to be "second" so you can understand the nuances of energy and intuition.`,

  3: `PERSONAL YEAR 3 — A MIND-EXPANSIVE YEAR

Between the peak PYNs and the trough of PY4 comes this year of surprisingly intensified mental power. Under this vibration, our thinking and observing faculties are attuned to an acute peak of alertness. It is a year when the intellect thirsts for knowledge and expression, through academic study, philosophy, or extensive travel.

ESOTERIC MEANING: THE MASK AND THE MIRROR. It is the "adolescence" of the cycle. The challenge is moving beyond superficial charm to find authentic self-expression. It's about the vulnerability of being truly seen.`,

  4: `PERSONAL YEAR 4 — A YEAR OF CONSOLIDATION

Physical and material factors dominate this trough year. Rest and stability are vital to regenerate and consolidate the previous five years' development. It is a year of squaring, when everything is brought to a reckoning and the unwanted aspects are eliminated, like a vine pruned in winter.

ESOTERIC MEANING: THE ANVIL. While most call this "hard work," it is actually about ancestral patterns. You are being compressed into a diamond. The lack of external movement is a sign of internal intensity — an incubation period as the roots grow deep.`,

  5: `PERSONAL YEAR 5 — A YEAR OF FREEDOM

Spiritual and emotional factors prevail this year, igniting the power of freedom through heightened psychic awareness and personal expression. This leads to the development of our talents and release from material and social confinement, replacing them with a focus on artistic expression and creative exploration.

ESOTERIC MEANING: THE CROSSROADS OF CHAOS. Beyond just "travel and change," this is a sensory recalibration. The universe tests your ability to remain centered while the world spins.`,

  6: `PERSONAL YEAR 6 — A YEAR OF CREATIVITY

This is the year of the mini-peak, its focus on accumulation of power through creative investment. New creative projects undertaken this year will have the most favourable aspects for success, especially when directed toward the upliftment of humankind. It is also a year of focus on the home and personal relationships.

ESOTERIC MEANING: THE GOLDEN HANDCUFFS. The deeper meaning is The Karmic Mirror — you attract exactly the level of harmony (or discord) that you hold within. It's a year of "Sacred Service" versus "Slavery" — learning the difference between helping others and losing yourself.`,

  7: `PERSONAL YEAR 7 — A TROUGH YEAR OF FOCUS

Similar to PY4, this is a trough year of consolidation when no major change should be undertaken. It is a highly significant year in which we learn to intensely focus on previous years' growth. For many, this implies sacrifice brought about by a failure to recognise and apply guidance from the higher powers.

ESOTERIC MEANING: THE HOLY GHOSTING. Often called "spiritual introspection," it manifests as a Dark Night of the Ego. The world may withdraw its support so you are forced to find connection to the Divine without external validation. A "bridge" year between the physical and the metaphysical.`,

  8: `PERSONAL YEAR 8 — A YEAR OF INDEPENDENCE AND WISDOM

This is a year of rapid change as we emerge from a trough onto the steep rise toward our next peak. Many new opportunities manifest as we assert our independence with growing wisdom — whether in a significant improvement in financial affairs or a heightened spiritual independence.

ESOTERIC MEANING: THE MIRROR OF MERIT. It is the Cosmic Harvest. The universe reflects your integrity back to you in material form. If you've worked with heart in years 1–7, Year 8 brings expansion. It is the mastery of the flow between "as above, so below."`,

  9: `PERSONAL YEAR 9 — THE PEAK YEAR OF CHANGE

We commence by analysing this year first, because it is both the end of the old cycle and the commencement of the new. At the forefront of the major peak in the nine-year cycle, it is the year in which change is set into motion. These changes include travel, change of home or job, and the making of new and exciting friendships.

ESOTERIC MEANING: THE GREAT EMPTYING. Often feared as "endings," this is actually a Womb-like State. You are "burning the fields" so the soil can rest. The deeper work is radical detachment — clearing the space so that the Year 1 version of you has a place to land.`,
};

export const LIFE_PATH_MEANINGS: Record<number, string> = {
  1: "The Leader & Pioneer. You are here to develop original thinking, courage, and independence. Your life's purpose involves forging new paths that others can follow. You possess a natural authority that, when wielded with integrity, inspires loyalty and admiration.",
  2: "The Diplomat & Peacemaker. You are here to develop cooperation, sensitivity, and partnership. Your life's purpose involves creating harmony between opposing forces. You possess an intuitive understanding of relationships that makes you a natural mediator and counselor.",
  3: "The Creative Communicator. You are here to develop self-expression, joy, and artistic gifts. Your life's purpose involves inspiring others through creative communication. You possess a natural charisma and optimism that, when channeled productively, can uplift and entertain.",
  4: "The Builder & Foundation-Layer. You are here to develop discipline, reliability, and practical mastery. Your life's purpose involves creating lasting structures — whether physical, organizational, or philosophical — that serve collective welfare.",
  5: "The Adventurer & Freedom-Seeker. You are here to develop versatility, progressive thinking, and the responsible use of freedom. Your life's purpose involves experiencing and communicating the full spectrum of human possibility.",
  6: "The Nurturer & Healer. You are here to develop loving service, responsibility, and the creation of beauty. Your life's purpose involves caring for others while maintaining healthy personal boundaries.",
  7: "The Seeker & Analyst. You are here to develop wisdom, spiritual understanding, and the capacity to penetrate beneath surface appearances. Your life's purpose involves investigating the deeper dimensions of existence.",
  8: "The Executive & Manifestor. You are here to develop material mastery, executive wisdom, and the ethical use of power. Your life's purpose involves demonstrating that material success and spiritual integrity can coexist.",
  9: "The Humanitarian & Sage. You are here to develop universal love, compassionate wisdom, and the art of completion. Your life's purpose involves serving humanity through inspired leadership and creative expression.",
  11: "Master Number 11 — The Illuminator. You carry the highest spiritual charge of any life path. Your purpose involves bridging the spiritual and material worlds, serving as a channel for higher inspiration. The path demands exceptional development of intuition and spiritual courage.",
  22: "Master Number 22 — The Master Builder. You carry the most powerful constructive potential of any life path. Your purpose involves building structures — material, social, or conceptual — that serve humanity on a grand scale. The path requires exceptional practicality combined with visionary scope.",
  33: "Master Number 33 — The Master Teacher. You carry the vibration of unconditional love and compassionate wisdom. Your purpose involves healing others through the power of selfless service and creative expression. The path requires extraordinary self-sacrifice and spiritual maturity.",
};

export interface NumerologyProfile {
  name: string;
  birthDay: number;
  birthMonth: number;
  birthYear: number;
}

export interface NumerologyReading {
  psychicNumber: number;
  lifePathNumber: number;
  personalYearNumber: number;
  personalYearCompound: number | null;
  personalYearCompoundData: CompoundData | null;
}

function reduceDigits(n: number): number {
  if (n === 11 || n === 22 || n === 33) return n;
  let v = n;
  while (v > 9) {
    v = String(v)
      .split("")
      .reduce((a, d) => a + Number(d), 0);
    if (v === 11 || v === 22 || v === 33) return v;
  }
  return v || 9;
}

export function calculatePsychicNumber(day: number): number {
  return reduceDigits(day);
}

export function calculateLifePath(
  day: number,
  month: number,
  year: number
): number {
  const allDigits = `${day}${month}${year}`;
  const sum = allDigits.split("").reduce((a, d) => a + Number(d), 0);
  return reduceDigits(sum);
}

export function calculatePersonalYear(
  birthDay: number,
  birthMonth: number,
  currentYear: number
): { compound: number | null; reduced: number; data: CompoundData | null } {
  const dRed = reduceDigits(birthDay);
  const mRed = reduceDigits(birthMonth);
  const ySum = String(currentYear)
    .split("")
    .reduce((a, c) => a + Number(c), 0);

  const raw = dRed + mRed + ySum;
  const reduced = reduceDigits(raw);
  const compound = raw >= 10 ? raw : null;
  const data = compound ? (COMPOUNDS[compound] ?? null) : null;

  return { compound, reduced, data };
}

export function getCurrentYear(): number {
  return new Date().getFullYear();
}

export function calculateReading(profile: NumerologyProfile): NumerologyReading {
  const psychicNumber = calculatePsychicNumber(profile.birthDay);
  const lifePathNumber = calculateLifePath(
    profile.birthDay,
    profile.birthMonth,
    profile.birthYear
  );
  const pyn = calculatePersonalYear(
    profile.birthDay,
    profile.birthMonth,
    getCurrentYear()
  );

  return {
    psychicNumber,
    lifePathNumber,
    personalYearNumber: pyn.reduced,
    personalYearCompound: pyn.compound,
    personalYearCompoundData: pyn.data,
  };
}

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

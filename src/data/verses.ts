export interface BibleVerse {
  id: number;
  verse: string;
  reference: string;
  version: string;
  reflection: string;
  prayer: string;
  theme: 'Peace' | 'Hope' | 'Faith' | 'Grace' | 'Strength' | 'Guidance' | 'Love' | 'Surrender' | 'Gratitude' | 'Forgiveness';
}

export const DEVOTIONAL_DATABASE: BibleVerse[] = [
  {
    id: 1,
    verse: "Be anxious for nothing, but in everything by prayer and supplication, with thanksgiving, let your requests be made known to God; and the peace of God, which surpasses all understanding, will guard your hearts and minds through Christ Jesus.",
    reference: "Philippians 4:6-7",
    version: "NKJV",
    theme: "Peace",
    reflection: "Anxiety often knocks on the door of our hearts, demanding our full attention. Yet, Scripture invites us to trade our heavy burdens for peaceful prayers. When we present our requests with thanksgiving, we acknowledge God's past faithfulness, which builds trust for our present trials.",
    prayer: "Father, I surrender my worries to You today. Fill my heart with Your transcendent peace, and guard my mind from anxious thoughts. Amen."
  },
  {
    id: 2,
    verse: "Trust in the Lord with all your heart, and lean not on your own understanding; in all your ways acknowledge Him, and He shall direct your paths.",
    reference: "Proverbs 3:5-6",
    version: "NKJV",
    theme: "Guidance",
    reflection: "Human understanding is limited by what we can see in the present moment, but God sees the end from the beginning. Trusting Him with 'all' our heart means letting go of our demand to know 'how' and 'when' things will resolve, resting instead in His perfect wisdom.",
    prayer: "Lord, help me to lean on Your wisdom rather than my own logic. Guide my steps today and show me the path You have prepared for me. Amen."
  },
  {
    id: 3,
    verse: "But those who wait on the Lord shall renew their strength; they shall mount up with wings like eagles, they shall run and not be weary, they shall walk and not faint.",
    reference: "Isaiah 40:31",
    version: "NKJV",
    theme: "Strength",
    reflection: "Waiting on the Lord is not passive inactivity; it is expectant, trust-filled rest. In moments of spiritual exhaustion, God promises to exchange our weak human effort for His boundless divine power, allowing us to soar above our circumstances.",
    prayer: "Heavenly Father, renew my strength as I wait upon You. Lift me above my weariness and grant me the endurance to walk faithfully today. Amen."
  },
  {
    id: 4,
    verse: "For I know the thoughts that I think toward you, says the Lord, thoughts of peace and not of evil, to give you a future and a hope.",
    reference: "Jeremiah 29:11",
    version: "NKJV",
    theme: "Hope",
    reflection: "Even when our current situation seems uncertain or painful, God's intentions for us remain unchanged. He is actively planning our good, weaving together every season of life to bring about a purposeful future filled with His presence.",
    prayer: "Lord, I anchor my soul in Your good plans for me. When my path is dark, remind me that Your thoughts toward me are of peace and hope. Amen."
  },
  {
    id: 5,
    verse: "Fear not, for I am with you; be not dismayed, for I am your God. I will strengthen you, yes, I will help you, I will uphold you with My righteous right hand.",
    reference: "Isaiah 41:10",
    version: "NKJV",
    theme: "Strength",
    reflection: "God does not merely ask us to stop fearing; He gives us the reason why we can: His constant presence. We are never left to navigate life's challenges in our own strength; His powerful hand is always holding us secure.",
    prayer: "Thank You, God, for Your reassuring presence. Uphold me today with Your righteous hand, and banish all fear from my heart. Amen."
  },
  {
    id: 6,
    verse: "Let us therefore come boldly to the throne of grace, that we may obtain mercy and find grace to help in time of need.",
    reference: "Hebrews 4:16",
    version: "NKJV",
    theme: "Grace",
    reflection: "Our failures and inadequacies often make us want to hide from God. However, because of Christ's sacrifice, the throne of God is not a place of condemnation, but a throne of grace. We can approach Him honestly and expect to find mercy.",
    prayer: "Lord Jesus, thank You for opening the way to Your throne of grace. I come today to receive Your mercy and the grace I need to stand strong. Amen."
  },
  {
    id: 7,
    verse: "The Lord is my shepherd; I shall not want. He makes me to lie down in green pastures; He leads me beside the still waters. He restores my soul.",
    reference: "Psalm 23:1-3",
    version: "NKJV",
    theme: "Peace",
    reflection: "A good shepherd knows exactly what his sheep need—rest, nourishment, and protection. When we acknowledge the Lord as our Shepherd, we can rest contentedly, knowing He will supply all our needs and gently restore our weary souls.",
    prayer: "My Shepherd, thank You for leading me to quiet places of rest. Restore my soul today and guide me along paths of righteousness. Amen."
  },
  {
    id: 8,
    verse: "For God has not given us a spirit of fear, but of power and of love and of a sound mind.",
    reference: "2 Timothy 1:7",
    version: "NKJV",
    theme: "Faith",
    reflection: "Fear paralyzes, but the Holy Spirit empowers. When we feel overwhelmed by timidity or mental chaos, we must remember the gift we have been given: power to act, love to serve, and a self-disciplined, sound mind to think clearly.",
    prayer: "Spirit of God, rise up within me. Replace my fear with Your power, my selfishness with Your love, and my confusion with a sound mind. Amen."
  },
  {
    id: 9,
    verse: "Cast all your anxiety on him because he cares for you.",
    reference: "1 Peter 5:7",
    version: "NIV",
    theme: "Surrender",
    reflection: "To cast means to throw with force, letting go completely. God doesn't want us to carry the weight of our worries even for a moment. He invites us to throw them onto His strong shoulders because His love for us is deeply personal.",
    prayer: "Lord, I cast my burdens, doubts, and worries onto You. Thank You for caring so deeply for me. I choose to leave them in Your hands. Amen."
  },
  {
    id: 10,
    verse: "And walk in love, as Christ also has loved us and given Himself for us, an offering and a sacrifice to God for a sweet-smelling aroma.",
    reference: "Ephesians 5:2",
    version: "NKJV",
    theme: "Love",
    reflection: "Walking in love is a daily choice to put others before ourselves, modeled by Christ's sacrificial love. When we serve others selflessly, our actions rise to God as a beautiful, pleasing offering of worship.",
    prayer: "Jesus, thank You for Your sacrificial love. Teach me to walk in love today, laying down my preferences to serve and bless those around me. Amen."
  },
  {
    id: 11,
    verse: "He has shown you, O man, what is good; and what does the Lord require of you but to do justly, to love mercy, and to walk humbly with your God?",
    reference: "Micah 6:8",
    version: "NKJV",
    theme: "Guidance",
    reflection: "God's will for our lives is rarely a secret mystery. He calls us to three clear actions: practicing justice, extending mercy, and living in humble dependence on Him. These simple mandates shape our character and witness.",
    prayer: "Lord, help me to do justice in my interactions, to love extending mercy to others, and to walk in genuine humility with You today. Amen."
  },
  {
    id: 12,
    verse: "The steadfast love of the Lord never ceases; his mercies never come to an end; they are new every morning; great is your faithfulness.",
    reference: "Lamentations 3:22-23",
    version: "ESV",
    theme: "Grace",
    reflection: "Every sunrise is a physical reminder of God's fresh mercy. No matter the failures of yesterday, today begins with a clean slate of grace. His covenant love is unwavering, and His faithfulness is our constant anchor.",
    prayer: "Father, thank You for Your mercies that are fresh and new this morning. I rest in Your great faithfulness and step out in confidence. Amen."
  },
  {
    id: 13,
    verse: "In everything give thanks; for this is the will of God in Christ Jesus for you.",
    reference: "1 Thessalonians 5:18",
    version: "NKJV",
    theme: "Gratitude",
    reflection: "We are not commanded to give thanks 'for' everything, but 'in' everything. Gratitude during difficult seasons shifts our focus from the size of our problems to the greatness of our God, releasing joy in our hearts.",
    prayer: "Lord, I thank You even in the midst of challenges. Open my eyes to see Your goodness everywhere, and keep a song of praise in my heart. Amen."
  },
  {
    id: 14,
    verse: "If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness.",
    reference: "1 John 1:9",
    version: "NKJV",
    theme: "Forgiveness",
    reflection: "True freedom begins with confession. When we bring our mistakes into the light, God promises not just to forgive, but to wash away all trace of unrighteousness. His forgiveness is absolute, restoring our fellowship completely.",
    prayer: "Merciful God, I confess my sins to You. Thank You for Your promise of forgiveness. Cleanse my heart and renew a right spirit within me. Amen."
  },
  {
    id: 15,
    verse: "You will keep him in perfect peace, whose mind is stayed on You, because he trusts in You.",
    reference: "Isaiah 26:3",
    version: "NKJV",
    theme: "Peace",
    reflection: "Our minds are often pulled in a thousand directions by the noise of the world. Scripture reveals that perfect peace is found when we fix our attention—our thoughts and trust—firmly on God, refusing to be shaken by external events.",
    prayer: "Lord, I fix my gaze on You today. Keep my mind steady, and let Your perfect peace settle deep within my heart. Amen."
  },
  {
    id: 16,
    verse: "Now faith is the substance of things hoped for, the evidence of things not seen.",
    reference: "Hebrews 11:1",
    version: "NKJV",
    theme: "Faith",
    reflection: "Faith is not wishful thinking; it is a confident assurance in God's character and promises. It acts as the anchor for our hope, validating the reality of spiritual truths that our physical eyes cannot yet perceive.",
    prayer: "Lord, strengthen my faith today. Teach me to look beyond what is visible and place my absolute confidence in Your word. Amen."
  },
  {
    id: 17,
    verse: "Let your light so shine before men, that they may see your good works and glorify your Father in heaven.",
    reference: "Matthew 5:16",
    version: "NKJV",
    theme: "Guidance",
    reflection: "Our faith should not be hidden. By living integrity-filled, kind, and loving lives, we illuminate the darkness around us. The goal of our good works is never self-glory, but directing the hearts of others to our Father.",
    prayer: "Jesus, let Your light shine through me today. May my actions, words, and attitudes draw others closer to You and bring glory to Your name. Amen."
  },
  {
    id: 18,
    verse: "My grace is sufficient for you, for My strength is made perfect in weakness.",
    reference: "2 Corinthians 12:9",
    version: "NKJV",
    theme: "Grace",
    reflection: "We often hide our weaknesses, fearing they make us useless. But God uses our limitations as a blank canvas to display His magnificent power. When we reach the end of our own strength, His grace steps in to sustain us.",
    prayer: "Lord, I boast in my weakness because it allows Your power to rest on me. Let Your grace be sufficient for me in every trial. Amen."
  },
  {
    id: 19,
    verse: "And let us not grow weary while doing good, for in due season we shall reap if we do not lose heart.",
    reference: "Galatians 6:9",
    version: "NKJV",
    theme: "Strength",
    reflection: "Doing the right thing and serving others can sometimes feel thankless and tiring. Yet, God sees every seed of kindness we sow. He encourages us to persist, promising a beautiful harvest of righteousness in His perfect timing.",
    prayer: "Father, keep me from growing weary in well-doing. Renew my passion for service, and give me the endurance to keep sowing seeds of love. Amen."
  },
  {
    id: 20,
    verse: "Above all else, guard your heart, for everything you do flows from it.",
    reference: "Proverbs 4:23",
    version: "NIV",
    theme: "Surrender",
    reflection: "Our heart is the wellspring of our life—it houses our motives, desires, and thoughts. Guarding it means being intentional about what we watch, listen to, and think about, ensuring that we feed our souls with truth and love.",
    prayer: "Lord, show me where I have left the doors of my heart unguarded. Purify my desires and keep my heart aligned with Your truth. Amen."
  },
  {
    id: 21,
    verse: "But God, who is rich in mercy, because of His great love with which He loved us, even when we were dead in trespasses, made us alive together with Christ.",
    reference: "Ephesians 2:4-5",
    version: "NKJV",
    theme: "Love",
    reflection: "God did not wait for us to clean up our lives before He loved us. While we were completely spiritual captives, His overflowing mercy and great love rescued us, breathing new, eternal life into our souls through Jesus.",
    prayer: "Father, I am overwhelmed by Your rich mercy and great love. Thank You for making me alive in Christ and giving me a new beginning. Amen."
  },
  {
    id: 22,
    verse: "Your word is a lamp to my feet and a light to my path.",
    reference: "Psalm 119:105",
    version: "NKJV",
    theme: "Guidance",
    reflection: "In a world filled with moral confusion, God's Word acts as a lamp for our immediate next steps and a bright light to clarify our long-term direction. As we read and obey it, the darkness in our lives disperses.",
    prayer: "Lord, open my mind to understand Your Word. Let it guide my decisions today and illuminate the path You want me to follow. Amen."
  },
  {
    id: 23,
    verse: "Create in me a clean heart, O God, and renew a steadfast spirit within me.",
    reference: "Psalm 51:10",
    version: "NKJV",
    theme: "Forgiveness",
    reflection: "We cannot cleanse our own hearts; only the Creator can create something pure out of our brokenness. Asking for a steadfast spirit is a prayer for consistency—a heart that remains faithful and unwavering in its love for Him.",
    prayer: "O God, create in me a clean heart. Wash away my secret faults, and renew a loyal, unwavering spirit deep within me. Amen."
  },
  {
    id: 24,
    verse: "The Lord is near to those who have a broken heart, and saves such as have a contrite spirit.",
    reference: "Psalm 34:18",
    version: "NKJV",
    theme: "Hope",
    reflection: "When our hearts are broken by grief or disappointment, we often feel isolated. Yet, Scripture promises that God draws exceptionally close to us in our pain. He doesn't look away from our brokenness; He steps in to heal.",
    prayer: "Comforting Lord, I thank You that You are near to me when I am hurting. Heal my broken heart and revive my spirit with Your love. Amen."
  },
  {
    id: 25,
    verse: "Blessed is the man who trusts in the Lord, and whose hope is the Lord. For he shall be like a tree planted by the waters, which spreads out its roots by the river.",
    reference: "Jeremiah 17:7-8",
    version: "NKJV",
    theme: "Faith",
    reflection: "A tree planted by water does not fear drought because its roots run deep. Likewise, when our trust is fully anchored in God, we can withstand the dry seasons of life, remaining green, vibrant, and fruitful.",
    prayer: "Lord, deepen my roots in You. Help me to trust You completely so that I may remain steadfast and fruitful in every season of life. Amen."
  },
  {
    id: 26,
    verse: "And my God shall supply all your need according to His riches in glory by Christ Jesus.",
    reference: "Philippians 4:19",
    version: "NKJV",
    theme: "Grace",
    reflection: "God does not supply our needs out of a limited reserve, but 'according to His riches in glory.' His resources are infinite. We can live generously, knowing our Heavenly Father takes full responsibility for our provision.",
    prayer: "Provider God, thank You for Your promise to meet all my needs. I rest in Your abundance and release any fear of lack. Amen."
  },
  {
    id: 27,
    verse: "This is the day the Lord has made; we will rejoice and be glad in it.",
    reference: "Psalm 118:24",
    version: "NKJV",
    theme: "Gratitude",
    reflection: "Joy is not a reaction to perfect circumstances; it is a spiritual decision we make at the beginning of each day. Every day is a gift designed by God, containing opportunities to witness His grace and share His love.",
    prayer: "Lord, I choose to rejoice today! Thank You for this gift of life. Help me to find joy in Your presence and share gladness with others. Amen."
  },
  {
    id: 28,
    verse: "For where two or three are gathered together in My name, I am there in the midst of them.",
    reference: "Matthew 18:20",
    version: "NKJV",
    theme: "Love",
    reflection: "Christianity was never meant to be lived in isolation. God has designed us for community. When we gather with other believers to pray, worship, or fellowship, His presence manifests among us in a unique and powerful way.",
    prayer: "Lord, thank You for the gift of Christian fellowship. Bless my church family, and may Your presence be clearly felt whenever we gather. Amen."
  },
  {
    id: 29,
    verse: "Commit your way to the Lord, trust also in Him, and He shall bring it to pass.",
    reference: "Psalm 37:5",
    version: "NKJV",
    theme: "Surrender",
    reflection: "To commit means to hand over completely. When we commit our careers, families, and futures to the Lord, we yield control. We trust His timing and methods, knowing He will bring about the best possible outcome.",
    prayer: "Lord, I commit my plans, my steps, and my life into Your hands. I trust You to work all things together for my good. Amen."
  },
  {
    id: 30,
    verse: "Peace I leave with you, My peace I give to you; not as the world gives do I give to you. Let not your heart be troubled, neither let it be afraid.",
    reference: "John 14:27",
    version: "NKJV",
    theme: "Peace",
    reflection: "Worldly peace depends on comfortable circumstances, but Christ's peace is independent of external storms. It is a gift of deep internal assurance that remains calm even when the world around us is in turmoil.",
    prayer: "Jesus, I receive Your gift of peace. Calm my troubled heart, steady my mind, and help me to walk forward without fear. Amen."
  },
  {
    id: 31,
    verse: "But grow in the grace and knowledge of our Lord and Savior Jesus Christ. To Him be the glory both now and forever. Amen.",
    reference: "2 Peter 3:18",
    version: "NKJV",
    theme: "Faith",
    reflection: "Spiritual maturity is a continuous journey. We are called to grow deeper in our understanding of who Jesus is and experience His grace more fully each day. Our growth ultimately serves to bring Him greater honor.",
    prayer: "Lord Jesus, help me to grow daily in Your grace and know You more intimately. May my life reflect Your love and bring glory to Your name. Amen."
  }
];

/**
 * Gets the day of the year (1-366) for a given date.
 */
export function getDayOfYear(date: Date = new Date()): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

/**
 * Selects a high-quality devotional from our database based on the day of the year.
 * Handles wrap-around so that all 366 days are mapped to a premium devotion.
 */
export function getVerseForDay(dayOfYear: number): BibleVerse {
  const index = (dayOfYear - 1) % DEVOTIONAL_DATABASE.length;
  const originalDevotion = DEVOTIONAL_DATABASE[index];
  
  // Return the devotion but override the ID to match the actual calendar day of the year
  return {
    ...originalDevotion,
    id: dayOfYear
  };
}

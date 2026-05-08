const siteData = {

  active: {
    project: null,
    reading: 'BK000',
    discord: 'DC001',
  },
  

  projects: {
    'PJ001': {
      name: 'MARIA',
      stage: 'Completed',
      percent: 100,
    },
  },

  books: {
    'BK000': {
      name: 'Nothing',
      author: '',
      cover: 'assets/placeholder_book.png',
      percent: 0,
    },
    'BK001': {
      name: 'Chuunibyou demo koi ga shitai!（中二病でも恋がしたい!）',
      author: 'Torako',
      cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx70099-9CWUpOCci9hu.jpg',
      percent: 100,
      synopsis: 'Yuuta Togashi suffered from chuunibyou while he was in middle school. When he graduated, he put that dark history behind him and forgot about it... or he was supposed to. High school was smooth sailing and full of enjoyment - until the unavoidable, sad event occurs. The event that locks Yuuta into a contract with Rikka Takanashi and disrupts his desperately ordinary life.',
    },
    'BK002': {
      name: 'The Empty Box and Zeroth Maria',
      author: 'Mikage Eiji',
      cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx85134-a6TDxeB6jQES.png',
      percent: 100,
      synopsis: "Kazuki Hoshino treasures nothing more than his ordinary life, and March 2 should have been an ordinary day. The arrival of a transfer student, the mysterious Aya Otonashi, shouldn't have shattered the world he knows. He's never seen this girl before in his life, but she says she's met him thousands of times--and declares war on him for a crime he can't even remember... As the truth begins to unravel, nothing is as it seems, and at the heart of it all is a wish powerful enough to change everything...",
    },
    'BK003': {
      name: 'Neuromancer',
      author: 'William Gibson',
      cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1752514552i/6088007.jpg',
      percent: 100,
      synopsis: 'Case was the sharpest data-thief in the matrix—until he crossed the wrong people and they crippled his nervous system, banishing him from cyberspace. Now a mysterious new employer has recruited him for a last-chance run at an unthinkably powerful artificial intelligence. With a dead man riding shotgun and Molly, a mirror-eyed street-samurai, to watch his back, Case is ready for the adventure that upped the ante on an entire genre of fiction.',
    },
    'BK005': {
      name: '1984',
      author: 'George Orwell',
      cover: 'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1504611957i/9577857.jpg',
      percent: 100,
      synopsis: "The year 1984 has come and gone, but George Orwell's prophetic, nightmarish vision in 1949 of the world we were becoming is timelier than ever. 1984 is still the great modern classic of 'negative utopia'—a startlingly original and haunting novel that creates an imaginary world that is completely convincing, from the first sentence to the last four words. No one can deny the novel's hold on the imaginations of whole generations, or the power of its admonitions—a power that seems to grow, not lessen, with the passage of time.",
    },
    'BK006': {
      name: 'Date A Live',
      author: 'Tachibana Koushi',
      cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx67523-mzbSAv4NHsvY.jpg',
      percent: 100,
      synopsis: 'April 10. The first day of school. Shido Itsuka is rudely awoken by his personal alarm clock—his little sister. It’s shaping up to be another typical day…well, as typical as it gets on a planet plagued by massive spatial quakes. Little does Shido know, however, his life is about to take a sudden turn when he encounters the source of this destructive phenomenon—a girl his age, apparently known as a Spirit. Turns out, there are only two ways he can stop her from unleashing hell on the world: Eliminate her by force or placate her…by taking her out on a date and making her fall in love with him!',
    },
    'BK007': {
      name: 'Three Days of Happiness',
      author: 'Sugaru Miaki',
      cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx98361-Zn6ICdUCq7pf.jpg',
      percent: 100,
      synopsis: "Kusunoki used to believe he was destined for great things. Ostracized as a child, he held on to a belief that a good life was waiting for him in the years ahead. Now approaching the age of twenty, he's a completely mediocre college student with no motivation, no dreams, and no money. After learning he can sell his remaining years-and just how little they're worth-he chooses to divest himself of all but his last three months. Has Kusunoki truly destroyed his last chance to find happiness...or has he somehow found it?",
    },
    'BK008': {
      name: 'Gekkou',
      author: 'Mamiya Natsuki',
      cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx74167-vZBrFyAV7Kyt.jpg',
      percent: 100,
      synopsis: "Gekkou, or 'Moonlight', is about the peculiar relationship between a cynical boy and a perfect girl. Said cynical boy is Nonomiya who spends day in day out in boredom, taking refuge from his dull life in his imagination. One fateful day, he happens upon the notebook of the much-rumored beauty Youko Tsukimori, neglected on the ground. Poking out from it is a scrap of paper with the unexpected title 'Murder Recipe'. His interest ignited, he immediately stuffs it into his pocket, only to find out the promising recipe contains nothing but scenarios that may or may not lead to deadly accidents, not even worthy of being called a plan. When he tentatively asks her about it the next day, she hasn't lost anything. But then her father dies. An accident...",
    },
    'BK009': {
      name: "King's Proposal",
      author: 'Tachibana Koushi',
      cover: 'https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx138756-xiBxjymOcgUt.jpg',
      percent: 0,
      synopsis: "Saika Kuozaki is an all-powerful witch with looks to die for. She's also the only woman who can thwart the mysterious entities attempting to destroy the world once every 300 hours. When Saika is mortally wounded, however, she bequeaths both her powers and body to the normal high school boy who happens upon her, Mushiki Kuga. But just because Mushiki has her abilities doesn't mean he can control them. To stand a chance of saving the world, he'll have to attend an academy for mages as Saika—all while keeping his identity under wraps!",
    }
  },
  
  
  discord: {
    'DC001': {
      guildId: '1485621278114320517',
      icon: 'https://cdn.discordapp.com/icons/1485621278114320517/4dbcb29b2de74524fec0e07a63925c2b.webp?size=256',
      desc: 'Date A Live community.',
    },
  },  

  // custom games(not steam)
  games: {
    // 'CG001': {
    //   name: 'Katawa Shoujo',
    //   cover: 'https://...',
    //   platform: 'PC',
    //   playtime: 0,
    // },
  },

  // steam appid exclusions 
  steamExclusions: [3656800],

  // appid -> gameId
  steamOverrides: {
    // '12345': 'CG001',
  },

  music: {
    'MU001': {
      spotifyId: '343P4NOfSrRoWq3l9hNfZl',
      name: 'Sparkling Daydream',
      artist: 'ZAQ',
      album: 'NOISY Lab.',
      cover: 'https://i.scdn.co/image/ab67616d0000b27373d6f1bb38a4581030995c34',
      url: 'https://open.spotify.com/track/343P4NOfSrRoWq3l9hNfZl',
    },
    // custom song
    // 'MU002': {
    //   name: 'Track Name',
    //   artist: 'Artist',
    //   album: 'Album',
    //   cover: 'https://...',
    //   url: null,
    // },
  },

  collections: {
    'CL001': {
      name: 'The best moege',
      display: { tag: true, sort: false, item: false },
      items: ['ST888790', 'ST1144400', 'ST1829980', 'ST1340140'],
    },
  },
  
  libraryHidden: ['BK000'],
  
};

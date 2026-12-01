// Game Detail Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Game data object containing details for each game
    const gameData = {
        'ai-adoption': {
            title: {
                en: 'AI Adoption Program',
                zh: 'AI领养计划'
            },
            role: {
                en: 'Main Designer + Team Leader',
                zh: '主设计师 + 团队领导'
            },
            category: {
                en: 'Game Jam, PC Game',
                zh: '游戏马拉松, PC游戏'
            },
            image: 'assets/img/ai-adoption.jpg',
            gallery: ['assets/img/ai-adoption.jpg'],
            description: {
                en: 'Emotional interaction game about AI characters adopting humans. 2023 Game Jam Entry exploring dystopian themes. In this game, you play as an AI entity in a future where AI has become the dominant form of intelligence. You must select and "adopt" a human companion, making choices that affect their well-being and your relationship.\n\nWe designed a world where humans are treated as goods, similar to Promised Neverland, and are monitored by numerous cameras with a sign behind them. You take on the role of a rancher, running a ranch where humans are the "animals" of your ranch. Your task is to carefully develop them with strategies to make them into qualified goods.\n\nReflection: We had one week to create this game, and it was my first time participating in a game jam in Boston. The theme of this game jam was "Behind You." Since it was only a few days before Halloween, most of us considered horror-related content and themes when discussing game ideas. However, due to the broad nature of this theme, I thought about reducing the game\'s direct relevance to the theme to allow for more creative freedom. One of my team members suggested incorporating AI elements to enrich the game\'s content, so I needed to design how AI would combine with the horror aspect. I was reminded of how AI and robots often dominate humans in sci-fi movies, which frequently reflects humanity\'s fear of technological advancement.',
                zh: '关于AI角色领养人类的情感互动游戏。2023年游戏马拉松参赛作品，探索反乌托邦主题。在这个游戏中，你扮演未来世界中AI已成为主导智能形式的AI实体。你必须选择并"领养"一个人类伙伴，做出影响他们福祉和你们关系的选择。\n\n我们设计了一个人类被视为商品的世界，类似于《约定的梦幻岛》，他们被众多摄像头监控，背后有标志。你将扮演一名牧场主，经营一个以人类为"动物"的牧场。你的任务是用策略谨慎地培养他们，使他们成为合格的商品。\n\n反思：我们有一周的时间创建这个游戏，这是我第一次在波士顿参加游戏马拉松。这次游戏马拉松的主题是"在你身后"。由于距离万圣节只有几天，在讨论游戏创意时，我们大多数人都考虑了与恐怖相关的内容和主题。然而，由于这个主题的广泛性，我考虑减少游戏与主题的直接相关性，以允许更多的创作自由。我的一位团队成员建议融入AI元素来丰富游戏内容，所以我需要设计AI如何与恐怖方面结合。这让我想起了科幻电影中AI和机器人如何经常主宰人类，这经常反映了人类对技术进步的恐惧。'
            },
            features: {
                en: [
                    'Your choices affect the human\'s well-being and your relationship with them',
                    'You run a ranch where humans are the "animals", developed with strategy into qualified goods',
                    'Made in one week for the "Behind You" theme'
                ],
                zh: [
                    '你的选择会影响人类的状态，以及你和他们的关系',
                    '你经营一座以人类为「动物」的牧场，用策略把他们培养成合格的商品',
                    '一周内为「在你身后」主题制作'
                ]
            },
            technologies: {
                en: ['Unity', 'C#'],
                zh: ['Unity', 'C#']
            },
            links: [
                {
                    text: {
                        en: 'Play on itch.io',
                        zh: '在itch.io上游玩'
                    },
                    url: 'https://itch.io/jam/jam-o-lantern-2023/rate/2349931',
                    icon: 'fas fa-gamepad'
                },
                {
                    text: {
                        en: 'Download Game',
                        zh: '下载游戏'
                    },
                    url: 'Download/AI Adoption Program Unseen.zip',
                    icon: 'fas fa-download'
                }
            ]
        },
        'quoted-out': {
            title: {
                en: 'Quoted Out!',
                zh: '引述出来！'
            },
            role: {
                en: 'Main Designer + Team Leader',
                zh: '主设计师 + 团队领导'
            },
            category: {
                en: 'Game Jam, PC Game',
                zh: '游戏马拉松, PC游戏'
            },
            image: 'assets/img/quoted-out.jpg',
            gallery: ['assets/img/quoted-out.jpg'],
            facts: [
                { label: { en: 'Role', zh: '职位' }, value: { en: 'Main Designer · Team Lead', zh: '主设计师 · 队长' } },
                { label: { en: 'Event', zh: '赛事' }, value: { en: 'Global Game Jam 2024', zh: '2024 全球游戏马拉松' } },
                { label: { en: 'Timeframe', zh: '时间' }, value: { en: 'Two weeks (weekends)', zh: '两周（周末开发）' } },
                { label: { en: 'Team', zh: '团队' }, value: { en: 'Small team · one artist', zh: '小团队 · 一名美术' } }
            ],
            challenge: {
                en: 'The 2024 Global Game Jam theme was "Make Me Laugh" — but nobody on the team had made a comedy game before, we only had weekends across two weeks, and just one artist. The design had to reliably produce player-made humor instead of scripted jokes, within those constraints.',
                zh: '2024 全球游戏马拉松的主题是"让我笑"——但团队没人做过喜剧游戏，我们只有两周里的周末时间，美术只有一个人。设计必须在这些约束下让幽默由玩家自己创造，而不是依赖写死的笑点。'
            },
            designed: {
                en: [
                    { t: 'Theme direction', d: 'pitched three interpretations (content, character, gameplay); led the team to "players make each other laugh"' },
                    { t: 'Montage-editing core mechanic', d: 'swap interview answers so ordinary lines cut into absurd, hilarious videos' },
                    { t: 'Single-screen framing', d: 'the player is a video editor — one editing-UI screen, minimal art load for a single artist' },
                    { t: 'One-minute rounds', d: 'fast interviewer/interviewee rotation keeps every player in the loop' }
                ],
                zh: [
                    { t: '主题方向', d: '提出内容、角色、玩法三种解读，带队选定"让玩家彼此逗笑"' },
                    { t: '蒙太奇剪辑核心机制', d: '交换采访回答，让正常对话剪出荒谬爆笑的视频' },
                    { t: '单屏框定', d: '玩家是视频剪辑师——全部玩法在一个剪辑软件界面里，为唯一美术压缩工作量' },
                    { t: '一分钟一局', d: '采访者/受访者快速轮换，所有玩家持续参与' }
                ]
            },
            outcome: {
                en: 'Winner at Global Game Jam 2024. Playable build and demo video below.',
                zh: '2024 全球游戏马拉松获奖作品。可玩版本与演示视频见下方链接。'
            },
            description: {
                en: 'Dialogue-based party game where players create humorous videos by editing interviews. 2024 Global Game Jam Winner. Players take turns being the interviewer and interviewee, with the goal of creating the most entertaining or absurd edited interview by selecting and rearranging dialogue snippets.\n\nIn this game, you play as a video editor. By editing the collected conversations, you create a video that makes people laugh out loud.\n\nReflection: The overall production time for this game was two weeks. Since I was also responsible for designing and planning two other game projects and continuing my studies, we mostly worked on the game during weekends and free time. The theme of this Game Jam was "Make Me Laugh," with a gameplay duration of around one minute. Since most of us had no experience making comedy games, we tried to interpret the theme from directions we were familiar with.\n\nAt the beginning of the game\'s production, I proposed three different ideas, interpreting the theme from three different angles: content, character traits, and gameplay. We ultimately adopted the gameplay direction, where the player needs to make others laugh. During our discussions, I thought of using montage editing techniques to swap responses, turning normal content into nonsensical, funny game content. Additionally, considering we only had one artist on the team, we needed to minimize art demands. I designed the player\'s role as an editor, with everything completed within the game\'s editing software, reducing the need for frequent scene changes.',
                zh: '基于对话的派对游戏，玩家通过编辑采访创建幽默视频。2024年全球游戏马拉松获奖作品。玩家轮流担任采访者和受访者，通过选择和重新排列对话片段来创建最有趣或荒谬的编辑采访。\n\n在这个游戏中，你扮演一名视频编辑。通过编辑收集到的对话，你创建一个让人们开怀大笑的视频。\n\n反思：这个游戏的总制作时间为两周。由于我还负责设计和规划另外两个游戏项目并继续学习，我们主要在周末和空闲时间制作游戏。这次游戏马拉松的主题是"让我笑"，游戏时长约一分钟。由于我们大多数人都没有制作喜剧游戏的经验，我们尝试从熟悉的方向解释主题。\n\n在游戏制作初期，我提出了三种不同的想法，从三个不同角度解释主题：内容、角色特征和游戏玩法。我们最终采用了游戏玩法方向，玩家需要让其他人笑。在讨论过程中，我想到使用蒙太奇编辑技术来交换回答，将正常内容变成荒谬有趣的游戏内容。此外，考虑到团队中只有一名艺术家，我们需要最小化艺术需求。我将玩家的角色设计为编辑，所有内容都在游戏的编辑软件中完成，减少了频繁场景变化的需要。'
            },
            features: {
                en: [
                    'Players take turns as interviewer and interviewee',
                    'Swap interview answers to cut ordinary lines into absurd videos',
                    'One-minute rounds'
                ],
                zh: [
                    '玩家轮流当采访者和受访者',
                    '交换采访回答，把正常对话剪成荒谬的视频',
                    '一分钟一局'
                ]
            },
            technologies: {
                en: ['Unity', 'C#'],
                zh: ['Unity', 'C#']
            },
            links: [
                {
                    text: {
                        en: 'Global Game Jam Page',
                        zh: '全球游戏马拉松页面'
                    },
                    url: 'https://globalgamejam.org/games/2024/funny-street-quiz-2',
                    icon: 'fas fa-gamepad'
                },
                {
                    text: {
                        en: 'Watch Demo Video',
                        zh: '观看演示视频'
                    },
                    url: 'https://www.youtube.com/watch?v=AJqIjL--6O8',
                    icon: 'fab fa-youtube'
                },
                {
                    text: {
                        en: 'Download Game',
                        zh: '下载游戏'
                    },
                    url: 'Download/Quated Out!Exe.zip',
                    icon: 'fas fa-download'
                }
            ]
        },
        'party-paidui': {
            title: {
                en: 'Party! Paidui! Fiesta!',
                zh: '派对！排队！嘉年华！'
            },
            role: {
                en: 'Co-designer & Developer',
                zh: '联合设计师 & 开发者'
            },
            category: {
                en: 'PC Game',
                zh: 'PC游戏'
            },
            image: 'assets/img/party-paidui.jpg',
            gallery: ['assets/img/party-paidui.jpg'],
            description: {
                en: 'A party management game. You organize the party, deal with unexpected events and demanding guests, balance resources and manage the queue.',
                zh: '一款派对管理游戏。你要组织派对，应对意外事件和要求苛刻的客人，平衡资源并管理队列。如果无法点开itch.io的链接，可以点击最后的下载按钮。'
            },
            features: {
                en: [
                    'Party management simulation',
                    'Balance resources and manage the queue',
                    'Unexpected events and demanding guests'
                ],
                zh: [
                    '派对管理模拟',
                    '平衡资源、管理队列',
                    '意外事件和要求苛刻的客人'
                ]
            },
            technologies: {
                en: ['Unity', 'C#'],
                zh: ['Unity', 'C#']
            },
            links: [
                {
                    text: {
                        en: 'Play on itch.io',
                        zh: '在itch.io上游玩'
                    },
                    url: 'https://valentinali.itch.io/party-paidui-fiesta',
                    icon: 'fas fa-gamepad'
                },
                {
                    text: {
                        en: 'Game Design Document',
                        zh: '游戏设计文档'
                    },
                    url: 'https://docs.google.com/document/d/1mYObztv9K2MpnWNcOTlbD0vit0fEi5UNTJSMXR29Y7Y/edit?usp=sharing',
                    icon: 'fas fa-file-alt'
                },
                {
                    text: {
                        en: 'Download Game',
                        zh: '下载游戏'
                    },
                    url: 'https://pan.baidu.com/s/1J9IwgQwitRc8VcBPdQRyPA?pwd=8ibs',
                    icon: 'fas fa-download'
                }
            ]
        },
        'back-home': {
            title: {
                en: 'Back Home',
                zh: '回家'
            },
            role: {
                en: 'Sole Developer',
                zh: '独立开发者'
            },
            category: {
                en: 'PC Game',
                zh: 'PC游戏'
            },
            image: 'assets/img/back-home.jpg',
            gallery: ['assets/img/back-home.jpg'],
            description: {
                en: 'Back Home is a life sim where a girl collects daily items with limited money. Your choices shape her relationships with other characters and unlock multiple endings.',
                zh: '《回家》是一款生活模拟游戏，女孩在有限的金钱下收集日常物品。你的选择会影响她与其他角色的关系，并解锁多种结局。'
            },
            features: {
                en: [
                    'Collect daily items with a limited budget',
                    'Choices shape relationships with other characters',
                    'Multiple endings'
                ],
                zh: [
                    '在有限的预算内收集日常物品',
                    '选择会影响与其他角色的关系',
                    '多种结局'
                ]
            },
            technologies: {
                en: ['Unity', 'C#'],
                zh: ['Unity', 'C#']
            },
            links: [
                {
                    text: {
                        en: 'Play on itch.io',
                        zh: '在itch.io上游玩'
                    },
                    url: 'https://xiaowei723.itch.io/backhome-final',
                    icon: 'fas fa-gamepad'
                },
                {
                    text: {
                        en: 'Game Design Document',
                        zh: '游戏设计文档'
                    },
                    url: 'https://docs.google.com/document/d/1KvKhpyxZNfu3qTfZFWq6XhXn9dfFgQJ2uG56p0Py3tc/edit?usp=sharing',
                    icon: 'fas fa-file-alt'
                },
                {
                    text: {
                        en: 'Download Game',
                        zh: '下载游戏'
                    },
                    url: 'Download/Back Home.zip',
                    icon: 'fas fa-download'
                }
            ]
        },
        'dorm-unpacking': {
            title: {
                en: 'Dorm Unpacking',
                zh: '宿舍整理'
            },
            role: {
                en: 'Sole Developer',
                zh: '独立开发者'
            },
            category: {
                en: 'PC Game',
                zh: 'PC游戏'
            },
            image: 'assets/img/dorm-unpacking.jpg',
            gallery: ['assets/img/dorm-unpacking.jpg'],
            description: {
                en: 'Dorm Unpacking is a puzzle game where you unpack and place items in a dorm room and earn points for how thoughtfully you organize them. Along the way you piece together the story of the room\'s occupant from their possessions.',
                zh: '《宿舍整理》是一款解谜游戏：你在宿舍里拆包、摆放物品，摆得越周到得分越高；同时从房间主人的物品里拼出他的故事。'
            },
            features: {
                en: [
                    'Unpack and place items in a dorm room',
                    'Score based on how thoughtfully items are organized',
                    'Learn about the occupant through their possessions'
                ],
                zh: [
                    '在宿舍里拆包、摆放物品',
                    '按摆放是否周到计分',
                    '通过个人物品了解房间主人'
                ]
            },
            technologies: {
                en: ['Unity', 'C#'],
                zh: ['Unity', 'C#']
            },
            links: [
                {
                    text: {
                        en: 'Play on itch.io',
                        zh: '在itch.io上游玩'
                    },
                    url: 'https://xiaoweii.itch.io/final-project',
                    icon: 'fas fa-gamepad'
                },
                {
                    text: {
                        en: 'Download Game',
                        zh: '下载游戏'
                    },
                    url: 'Download/Dorm Unpack.zip',
                    icon: 'fas fa-download'
                }
            ]
        },
        'zombie-juice': {
            title: {
                en: 'Zombie Juice',
                zh: '僵尸果汁'
            },
            role: {
                en: 'Co-designer & Developer',
                zh: '联合设计师 & 开发者'
            },
            category: {
                en: 'Board Game',
                zh: '桌游'
            },
            image: 'assets/img/zombie-juice.jpg',
            gallery: ['assets/img/zombie-juice.jpg'],
            description: {
                en: 'Match-3 board game with day/night cycle mechanics. Run a smoothie shop serving both humans and zombies. During the day, create refreshing smoothies for human customers, but at night, concoct special brain-flavored juices for your undead clientele. Balance your recipes and manage your inventory.\n\nIn 2025, a zombie virus infected Earth, and humans and zombies went to war. After many years of conflict, humans and zombies finally found a way to coexist peacefully, and both were looking for delicious food. Welcome to Zomba Juice, a restaurant that serves tasty smoothies to both zombies and humans! Swap and match smoothie ingredients to fulfill human orders during the day and zombie orders at night. What? The zombies want brains in their smoothies? That\'s right! You can use poison to kill your human customers during the day to harvest their brains for the night shift when you serve the zombies delicious smoothies.\n\nReflection: This was my final game project for the game design course. It is a game based on the match-three mechanics, designed to adapt and conceptualize gameplay. I was one of the main designers for the rules and logic. During the design process, we first determined the theme and background to be a juice and milkshake shop in a fantasy world. This decision was made because the four members of my team and I all enjoy simulation management games, and a match-three game, with its numerous different elements, can perfectly integrate with simulation management gameplay. To enrich the game content, we designed a day-night cycle system. This system allows players to have two different choices when facing customers, adding a strategic layer to the game. Players need to adjust their strategies to maintain the balance between day and night.',
                zh: '带有昼夜循环机制的三消桌游。经营一家同时为人类和僵尸服务的冰沙店。白天，为人类顾客制作清爽的冰沙，但在晚上，为你的不死客户调制特殊的脑味果汁。平衡你的配方并管理你的库存。\n\n2025年，僵尸病毒感染了地球，人类和僵尸开战。经过多年的冲突，人类和僵尸终于找到了和平共处的方式，双方都在寻找美味的食物。欢迎来到Zomba Juice，一家为僵尸和人类提供美味冰沙的餐厅！交换和匹配冰沙配料，白天满足人类订单，晚上满足僵尸订单。什么？僵尸想要脑子在他们的冰沙里？没错！你可以使用毒药在白天杀死人类顾客，收获他们的脑子，在夜班为僵尸提供美味的冰沙。\n\n反思：这是我游戏设计课程的最终游戏项目。它是一个基于三消机制的游戏，旨在适应和概念化游戏玩法。我是规则和逻辑的主要设计师之一。在设计过程中，我们首先确定主题和背景为奇幻世界中的果汁和奶昔店。之所以做出这个决定，是因为我和我的四位团队成员都喜欢模拟管理游戏，而三消游戏，凭借其众多不同元素，可以完美地与模拟管理游戏玩法结合。为了丰富游戏内容，我们设计了昼夜循环系统。这个系统允许玩家在面对顾客时有两种不同的选择，为游戏增加了战略层面。玩家需要调整策略，保持昼夜之间的平衡。'
            },
            features: {
                en: [
                    'Day/night cycle: serve humans by day and zombies at night',
                    'Swap and match smoothie ingredients to fill orders',
                    'Manage recipes and inventory'
                ],
                zh: [
                    '昼夜循环：白天服务人类，晚上服务僵尸',
                    '交换并匹配冰沙配料来完成订单',
                    '管理配方和库存'
                ]
            },
            technologies: {
                en: ['Physical board game', 'Rule system', 'Recipe and inventory balance'],
                zh: ['实体桌游', '规则系统', '配方与库存平衡']
            },
            links: [
                {
                    text: {
                        en: 'View Design Document',
                        zh: '查看设计文档'
                    },
                    url: 'https://www.canva.com/design/DAF_nJigNuY/_StFwFH1fXH1CLmLNF8Ww/edit',
                    icon: 'fas fa-file-alt'
                }
            ]
        },
        'beneath-ruins': {
            title: {
                en: 'Beneath the Ruins',
                zh: '废墟之下'
            },
            role: {
                en: 'Sole Developer',
                zh: '独立开发者'
            },
            category: {
                en: 'Board Game',
                zh: '桌游'
            },
            image: 'assets/img/beneath-ruins.jpg',
            gallery: ['assets/img/beneath-ruins.jpg'],
            description: {
                en: 'Post-apocalyptic survival board game with resource management. Survive in a harsh environment after a catastrophic event. Players must explore the ruins of civilization, gather scarce resources, build shelters, and form alliances or rivalries with other survivors.\n\nA catastrophe destroyed the city, leaving it in ruins. Several people are trapped in the buildings, and they must survive in the harsh environment. Food, water, medical supplies, weapons, and equipment—each is crucial for their survival.\n\nReflection: This was my first complete board game, and I made all of it myself. I settled on a card game about resource management and survival. Cards get shuffled constantly, so I had to use professional card stock instead of cutting and printing them myself.',
                zh: '后启示录生存桌游，具有资源管理元素。在灾难性事件后的恶劣环境中生存。玩家必须探索文明的废墟，收集稀缺资源，建造庇护所，并与其他幸存者形成联盟或竞争关系。\n\n一场灾难摧毁了城市，只留下废墟。几个人被困在建筑物中，他们必须在恶劣的环境中生存。食物、水、医疗用品、武器和装备——每一样都对他们的生存至关重要。\n\n反思：这是我第一次独立做完整的桌游。我最终做成了一款以资源管理和生存为主的卡牌游戏。卡牌需要反复洗牌，所以不能自己剪裁打印，要用专业卡纸。'
            },
            features: {
                en: [
                    'Post-apocalyptic survival card game',
                    'Resource management: food, water, medical supplies, weapons, equipment',
                    'Players form alliances or rivalries with other survivors'
                ],
                zh: [
                    '后启示录生存卡牌游戏',
                    '资源管理：食物、水、医疗用品、武器、装备',
                    '玩家与其他幸存者结成联盟或对立'
                ]
            },
            technologies: {
                en: ['Physical card game', 'Card system'],
                zh: ['实体卡牌游戏', '卡牌系统']
            },
            links: [
                {
                    text: {
                        en: 'View Rules Document',
                        zh: '查看规则文档'
                    },
                    url: 'https://docs.google.com/document/d/1qnsKgKxGZD807CMnPaZ1Sj9cDMblbHPJocQRZWjhGZg/edit',
                    icon: 'fas fa-file-alt'
                }
            ]
        },
        'wallet-war': {
            title: {
                en: 'Wallet War',
                zh: '钱包战争'
            },
            role: {
                en: 'Sole Developer',
                zh: '独立开发者'
            },
            category: {
                en: 'Board Game',
                zh: '桌游'
            },
            image: 'assets/img/wallet-war.jpg',
            gallery: ['assets/img/wallet-war.jpg'],
            description: {
                en: 'Card game about managing finances and competing for wallet space. Adapted from the classic board game "Love Letter". Players strategically play cards representing different financial instruments and expenses, trying to optimize their wallet while sabotaging opponents\' financial plans.\n\nThe story takes place in modern society. A girl studying in a big city has her own wallet, but its capacity is limited. Meanwhile, various expenses are competing for space in her wallet, each aiming to get as much money from it as possible. And so, the wallet wars begin.\n\nReflection: This project is mainly an adaptation of the classic board game "Love Letter." Players can easily play a round by drawing and using cards. During the design process, I realized that it was not only necessary to adapt the concept and background but also to ensure that the functionality of the cards matched well with the game\'s concept, greatly affecting the game\'s playability.',
                zh: '关于管理财务和争夺钱包空间的卡牌游戏。改编自经典桌游《情书》。玩家战略性地打出代表不同金融工具和支出的卡牌，试图优化自己的钱包，同时破坏对手的财务计划。\n\n故事发生在现代社会。一个在大城市学习的女孩有自己的钱包，但其容量有限。同时，各种支出正在争夺她钱包中的空间，每种支出都旨在从中获取尽可能多的钱。于是，钱包战争开始了。\n\n反思：这个项目主要是对经典桌游《情书》的改编。玩家可以通过抽牌和使用牌轻松地玩一轮。在设计过程中，我意识到不仅需要改编概念和背景，还需要确保卡牌的功能与游戏概念很好地匹配，这极大地影响了游戏的可玩性。'
            },
            features: {
                en: [
                    'Card game adapted from "Love Letter"',
                    'Cards stand for financial instruments and expenses competing for wallet space',
                    'Bluffing and deduction'
                ],
                zh: [
                    '改编自《情书》的卡牌游戏',
                    '卡牌代表争夺钱包空间的金融工具和支出',
                    '虚张声势与推理'
                ]
            },
            technologies: {
                en: ['Card game design', 'Game balance'],
                zh: ['卡牌游戏设计', '游戏平衡']
            },
            links: []
        },
        'princess-lianan': {
            title: {
                en: 'Princess Lianan',
                zh: '莲安公主'
            },
            role: {
                en: 'Sole Developer',
                zh: '独立开发者'
            },
            category: {
                en: 'PC Game',
                zh: 'PC游戏'
            },
            image: 'assets/img/princess-lianan.jpg',
            gallery: ['assets/img/princess-lianan.jpg'],
            description: {
                en: 'Fantasy RPG adventure with princess protagonist. Features turn-based combat and multiple endings based on player choices. Play as Princess Lianan, who must embark on a journey to save her kingdom from a mysterious curse. Along the way, she\'ll encounter allies and enemies, develop her magical abilities, and make choices that determine the fate of her realm.',
                zh: '以公主为主角的奇幻RPG冒险。具有回合制战斗和基于玩家选择的多种结局。扮演莲安公主，她必须踏上旅程拯救她的王国免受神秘诅咒。在途中，她将遇到盟友和敌人，发展她的魔法能力，并做出决定她领域命运的选择。'
            },
            technologies: {
                en: ['RPG Maker', 'JavaScript', 'Custom Battle System', 'Narrative Design'],
                zh: ['RPG制作大师', 'JavaScript', '自定义战斗系统', '叙事设计']
            },
            links: [
                {
                    text: {
                        en: 'Play on 66RPG',
                        zh: '在66RPG上游玩'
                    },
                    url: 'https://www.66rpg.com/game/946423',
                    icon: 'fas fa-gamepad'
                }
            ]
        },
        'above-fountain': {
            title: {
                en: 'Above the Fountain',
                zh: '喷泉之上'
            },
            role: {
                en: 'Sole Developer',
                zh: '独立开发者'
            },
            category: {
                en: 'PC Game',
                zh: 'PC游戏'
            },
            image: 'assets/img/above-fountain.jpg',
            gallery: ['assets/img/above-fountain.jpg'],
            description: {
                en: 'First-person narrative puzzle game where players explore surreal worlds. Features mind-bending puzzles and non-linear exploration. Journey through a series of interconnected dreamlike environments, each centered around a mysterious fountain. Solve environmental puzzles that challenge your perception and uncover the story of how these surreal worlds came to be.',
                zh: '第一人称叙事解谜游戏，玩家探索超现实世界。具有令人费解的谜题和非线性探索。穿越一系列相互连接的梦幻般环境，每个环境都以一个神秘的喷泉为中心。解决挑战你认知的环境谜题，揭示这些超现实世界如何形成的故事。'
            },
            technologies: {
                en: ['Unity', 'C#', 'Shader Programming', 'Environmental Storytelling'],
                zh: ['Unity', 'C#', '着色器编程', '环境叙事']
            },
            links: [
                {
                    text: {
                        en: 'Play on 66RPG',
                        zh: '在66RPG上游玩'
                    },
                    url: 'https://www.66rpg.com/game/1280015',
                    icon: 'fas fa-gamepad'
                }
            ]
        },
        'silent-majority': {
            title: {
                en: 'The Silent Majority',
                zh: '沉默的大多数'
            },
            role: {
                en: 'Sole Developer',
                zh: '独立开发者'
            },
            category: {
                en: 'PC Game',
                zh: 'PC游戏'
            },
            image: 'assets/img/silent-majority.jpg',
            gallery: ['assets/img/silent-majority.jpg'],
            description: {
                en: 'Social experiment visual novel exploring cyber violence and online mob mentality. Features moral dilemmas with no clear right answers. Experience the story from multiple perspectives as you navigate the aftermath of a viral social media incident. Your choices will influence public opinion, affect the lives of those involved, and reveal the complexities of online interactions.',
                zh: '探索网络暴力和在线群体心理的社会实验视觉小说。具有没有明确正确答案的道德困境。当你应对病毒式社交媒体事件的后果时，从多个角度体验故事。你的选择将影响公众舆论，影响相关人员的生活，并揭示在线互动的复杂性。'
            },
            technologies: {
                en: ['Visual Novel Engine', 'Narrative Design', 'Choice-Based Gameplay', 'Social Simulation'],
                zh: ['视觉小说引擎', '叙事设计', '基于选择的游戏玩法', '社会模拟']
            },
            links: [
                {
                    text: {
                        en: 'Play on 66RPG',
                        zh: '在66RPG上游玩'
                    },
                    url: 'https://www.66rpg.com/game/950049',
                    icon: 'fas fa-gamepad'
                }
            ]
        },
        'petch': {
            title: {
                en: 'Petch',
                zh: 'Petch'
            },
            role: {
                en: 'Game Designer',
                zh: '游戏设计师'
            },
            category: {
                en: 'AI Social Platform, Social PvP',
                zh: 'AI社交平台，社交PvP'
            },
            image: 'assets/img/petch.jpg',
            gallery: ['assets/img/petch.jpg'],
            // Device: personality dex. Groups / codes are the standard 16 four-letter types. A card field row is
            // rendered only when `cards[CODE][field]` exists (none yet, so the card shows card art + group + cardNote).
            // cardNote restates designed[0] ("16 personality archetypes architected to drive builds and matchups").
            // Stats are only the three facts already on this page (16 archetypes, 16-tile board, ~1,000 playtesters).
            device: {
                type: 'dex',
                win: 'personality_dex.exe',
                figure: 'assets/img/petch.jpg',
                stats: [
                    { value: '16', label: { en: 'ARCHETYPES', zh: '种性格原型' } },
                    { value: '16', label: { en: 'TILE PVP BOARD', zh: '格 PvP 棋盘' } },
                    { value: '~1,000', label: { en: 'PLAYTESTERS', zh: '名测试玩家' } }
                ],
                groups: [
                    { key: 'nt', name: { en: 'Analysts', zh: '分析家' }, codes: ['INTJ', 'INTP', 'ENTJ', 'ENTP'] },
                    { key: 'nf', name: { en: 'Diplomats', zh: '外交家' }, codes: ['INFJ', 'INFP', 'ENFJ', 'ENFP'] },
                    { key: 'sj', name: { en: 'Sentinels', zh: '守护者' }, codes: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'] },
                    { key: 'sp', name: { en: 'Explorers', zh: '探险家' }, codes: ['ISTP', 'ISFP', 'ESTP', 'ESFP'] }
                ],
                fields: [
                    { key: 'archetype', label: { en: 'Archetype name', zh: '原型名' } },
                    { key: 'trait', label: { en: 'Trait', zh: '特质' } },
                    { key: 'pairs', label: { en: 'Pairs well with', zh: '适合搭配' } }
                ],
                cards: {}, // e.g. INTJ: { archetype: { en, zh }, trait: { en, zh }, pairs: { en, zh } }
                cardNote: {
                    en: 'One of the 16 personality archetypes that drive builds and matchups.',
                    zh: '16 种性格原型之一，驱动构筑与对位。'
                },
                // from `designed` + `tradeoff`: builds stay at trait pairs, the match-style board carries the depth
                flow: [
                    { en: 'Personality test', zh: '性格测试' },
                    { en: 'Archetype', zh: '性格原型' },
                    { en: 'Trait-pair build', zh: '性格配对构筑' },
                    { en: '16-tile PvP board', zh: '16 格 PvP 棋盘' }
                ],
                // Petch's own art, one head icon (grid tile) + one archetype card per code
                art: {
                    INTJ: { head: 'assets/img/petch/head-intj.png', card: 'assets/img/petch/card-intj.jpg' },
                    INTP: { head: 'assets/img/petch/head-intp.png', card: 'assets/img/petch/card-intp.jpg' },
                    ENTJ: { head: 'assets/img/petch/head-entj.png', card: 'assets/img/petch/card-entj.jpg' },
                    ENTP: { head: 'assets/img/petch/head-entp.png', card: 'assets/img/petch/card-entp.jpg' },
                    INFJ: { head: 'assets/img/petch/head-infj.png', card: 'assets/img/petch/card-infj.jpg' },
                    INFP: { head: 'assets/img/petch/head-infp.png', card: 'assets/img/petch/card-infp.jpg' },
                    ENFJ: { head: 'assets/img/petch/head-enfj.png', card: 'assets/img/petch/card-enfj.jpg' },
                    ENFP: { head: 'assets/img/petch/head-enfp.png', card: 'assets/img/petch/card-enfp.jpg' },
                    ISTJ: { head: 'assets/img/petch/head-istj.png', card: 'assets/img/petch/card-istj.jpg' },
                    ISFJ: { head: 'assets/img/petch/head-isfj.png', card: 'assets/img/petch/card-isfj.jpg' },
                    ESTJ: { head: 'assets/img/petch/head-estj.png', card: 'assets/img/petch/card-estj.jpg' },
                    ESFJ: { head: 'assets/img/petch/head-esfj.png', card: 'assets/img/petch/card-esfj.jpg' },
                    ISTP: { head: 'assets/img/petch/head-istp.png', card: 'assets/img/petch/card-istp.jpg' },
                    ISFP: { head: 'assets/img/petch/head-isfp.png', card: 'assets/img/petch/card-isfp.jpg' },
                    ESTP: { head: 'assets/img/petch/head-estp.png', card: 'assets/img/petch/card-estp.jpg' },
                    ESFP: { head: 'assets/img/petch/head-esfp.png', card: 'assets/img/petch/card-esfp.jpg' }
                },
                // decorative pixel dogs: one at the end of the flow strip, one at the end of the stats row
                pixels: { flow: 'assets/img/petch/pixel-westie.png', stats: 'assets/img/petch/pixel-golden.png' }
            },
            facts: [
                { label: { en: 'Role', zh: '职位' }, value: { en: 'Game Designer', zh: '游戏设计师' } },
                { label: { en: 'Studio', zh: '公司' }, value: { en: 'Petch · Irvine, CA', zh: 'Petch · 加州尔湾' } },
                { label: { en: 'When', zh: '时间' }, value: { en: 'Jul 2025 – Present', zh: '2025.7 – 至今' } },
                { label: { en: 'Worked with', zh: '协作' }, value: { en: 'PMs · engineers · UI/UX', zh: '产品 · 工程 · UI/UX' } }
            ],
            challenge: {
                en: 'Pet personality data is fun to read but hard to play. The challenge: turn MBTI-style personality into actual gameplay — builds, matchups, and social PvP — while staying light enough for a pet-owner audience.',
                zh: '宠物性格数据读起来有趣，玩起来却很难。挑战在于把 MBTI 式性格变成真正的玩法——构筑、对位与社交 PvP——同时保持宠物主人群体能接受的轻量感。'
            },
            designed: {
                en: [
                    { t: 'Pet personality (MBTI) systems', d: '16 personality archetypes architected to drive builds and matchups' },
                    { t: 'Roguelike social PvP mode', d: '16-tile match-style mechanic with strategic trait pairing and high replayability' },
                    { t: 'Playable prototypes', d: 'Unity, React Native, C#; UI/UX flows in Figma and Canvas' },
                    { t: 'Feedback-driven iteration', d: 'systems iterated continuously with PMs, gameplay engineers, and UI/UX designers' }
                ],
                zh: [
                    { t: '宠物性格（MBTI）系统', d: '架构 16 种性格原型，驱动构筑与对位' },
                    { t: 'Roguelike 社交 PvP 模式', d: '16 格消除式机制，特质搭配策略与高重玩性' },
                    { t: '可玩原型', d: 'Unity、React Native、C#；Figma 与 Canvas 设计 UI/UX 流程' },
                    { t: '反馈驱动迭代', d: '与产品经理、玩法工程师、UI/UX 设计师持续协作迭代' }
                ]
            },
            tradeoff: {
                en: 'Depth vs. lightness: 16 personality archetypes could carry a full roguelike PvP, but pet owners wanted something light, so builds stayed at trait pairs and the match-style board carried the depth.',
                zh: '深度还是轻量：16 种性格原型足够撑起完整的 roguelike PvP，但宠物主人要的是轻量，所以构筑只留性格配对，深度交给消除式棋盘。'
            },
            outcome: {
                en: 'In active development (Jul 2025 – present) — playtested by roughly 1,000 players in the first year, iterating on live feedback.',
                zh: '开发进行中（2025.7 至今）——第一年约 1000 名玩家参与测试，基于真实反馈持续迭代。'
            },
            description: {
                en: 'Petch is an AI-powered social platform for pets and pet lovers. It uses AI chatbots, pet personality tests, and behavioral data to help owners better understand their pets, connect with like-minded owners, and reach services such as insurance and e-commerce.\n\nAs the Game Designer (Pet Personality & Social Interaction), I build the interactive experiences that reflect pet personalities and foster owner engagement — playful, gamified systems that make discovering your pet\'s traits and forming community bonds fun and meaningful.\n\nReflection: Working on Petch gave me valuable experience in designing gamification systems for social platforms. The challenge was to create engaging mechanics that would encourage user participation while maintaining the authenticity of pet-owner relationships. I learned how to balance entertainment value with meaningful social connections, and how AI can be used to enhance rather than replace genuine human-pet bonds.',
                zh: 'Petch 是一个 AI 驱动的宠物社交平台。它用 AI 聊天机器人、宠物性格测试和行为数据，帮助主人更了解宠物、认识志同道合的主人，并接入保险、电商等服务。\n\n作为游戏设计师（宠物性格与社交互动方向），我负责构建反映宠物性格并促进主人参与的互动体验——用有趣的游戏化系统，让发现宠物特质、建立社区纽带变得好玩且有意义。\n\n反思：在Petch的工作让我在为社交平台设计游戏化系统方面获得了宝贵经验。挑战在于创建引人入胜的机制，既能鼓励用户参与，又能保持宠物-主人关系的真实性。我学会了如何平衡娱乐价值与有意义的社交连接，以及如何使用AI来增强而不是取代真正的人宠纽带。'
            },
            features: {
                en: [
                    '16 pet personality archetypes (MBTI-based systems)',
                    'Roguelike social PvP mode with a 16-tile match-style mechanic',
                    'Personality-driven builds and strategic trait pairing',
                    'Prototypes in Unity, React Native and C#'
                ],
                zh: [
                    '16 种宠物性格原型（MBTI 性格系统）',
                    'Roguelike 社交 PvP 模式，16 格消除式机制',
                    '性格驱动的构筑与特质搭配策略',
                    '用 Unity、React Native、C# 做原型'
                ]
            },
            technologies: {
                en: ['Unity', 'React Native', 'C#', 'Figma', 'Canvas'],
                zh: ['Unity', 'React Native', 'C#', 'Figma', 'Canvas']
            },
            links: [
                {
                    text: {
                        en: 'Petch website',
                        zh: 'Petch 官网'
                    },
                    url: 'https://www.petchapp.com/',
                    icon: 'fas fa-external-link-alt'
                }
            ]
        },
        'dramai-ai': {
            title: {
                en: 'Dramai.AI',
                zh: 'Dramai.AI'
            },
            role: {
                en: 'AI Game Designer — Cuboid.AI',
                zh: 'AI 游戏设计师 — Cuboid.AI'
            },
            category: {
                en: 'Interactive Live-Stream Game, AI Comics & Short Drama, Startup',
                zh: '互动直播游戏，AI 漫画与短剧，创业公司'
            },
            image: 'assets/img/dramai.jpg',
            // Live stream view first, then the AI comic panels (Tariffs on Mars, then 100 Times in Love)
            gallery: ['assets/img/dramai.jpg', 'assets/img/dramai-7.jpg', 'assets/img/dramai-1.jpg', 'assets/img/dramai-2.jpg', 'assets/img/dramai-3.jpg', 'assets/img/dramai-4.jpg', 'assets/img/dramai-5.jpg', 'assets/img/dramai-6.jpg'],
            // Pixel TV: a scene is a short video (file, poster, duration, tool copied from the media
            // manifest -- no runtime fetch) or a still image. One channel per show / group.
            // The stats strip and the promo calendar are facts stated by the owner (not computed from the scenes shown here).
            tv: {
                win: 'dramai_tv.exe',
                stats: [
                    { value: '2', label: { en: 'SHOWS', zh: '档节目' } },
                    { value: '120+', label: { en: 'AI IMAGES', zh: '张 AI 图片' } },
                    { value: '120+', label: { en: 'AI VIDEOS', zh: '条 AI 视频' } },
                    { value: '3/DAY', label: { en: 'PROMO VIDEOS, FOR A MONTH', zh: '条宣传视频／天 · 一个月' } }
                ],
                promo: { days: 30, perDay: 3, title: { en: '3 PROMO VIDEOS A DAY, FOR A MONTH', zh: '一个月，每天 3 条宣传视频' } },
                kinds: {
                    live: { en: 'Live stream', zh: '直播' },
                    comic: { en: 'AI comic', zh: 'AI 漫画' },
                    drama: { en: 'AI short drama', zh: 'AI 短剧' },
                    reel: { en: 'Showreel', zh: '混剪' },
                    promo: { en: 'Promo video', zh: '宣传视频' }
                },
                imageTools: ['Lovart', 'GPT'],
                toolNames: { Keling: { en: 'Keling', zh: '可灵' }, Veo3: { en: 'Veo3', zh: 'Veo3' } },
                channels: [
                    {
                        name: { en: 'The show', zh: '节目' },
                        note: { en: 'A 30-second cut of the clips below, then the show\'s title screen and live view.', zh: '先是一条 30 秒混剪，然后是节目封面和直播画面。' },
                        scenes: [
                            { kind: 'reel', video: 'assets/video/dramai/reel.mp4', poster: 'assets/video/dramai/reel.jpg', duration: 31.93 },
                            { kind: 'live', image: 'assets/img/dramai.jpg' },
                            { kind: 'live', image: 'assets/img/dramai-7.jpg' }
                        ]
                    },
                    {
                        name: { en: 'Tariffs on Mars', zh: 'Tariffs on Mars' },
                        genre: { en: 'Satire', zh: '讽刺剧' },
                        scenes: [
                            { kind: 'drama', video: 'assets/video/dramai/mars-01.mp4', poster: 'assets/video/dramai/mars-01.jpg', duration: 5.1, tool: 'Keling' },
                            { kind: 'drama', video: 'assets/video/dramai/mars-02.mp4', poster: 'assets/video/dramai/mars-02.jpg', duration: 5.1, tool: 'Keling' },
                            { kind: 'drama', video: 'assets/video/dramai/mars-03.mp4', poster: 'assets/video/dramai/mars-03.jpg', duration: 5.1, tool: 'Keling' },
                            { kind: 'drama', video: 'assets/video/dramai/mars-04.mp4', poster: 'assets/video/dramai/mars-04.jpg', duration: 5.1, tool: 'Keling' },
                            { kind: 'drama', video: 'assets/video/dramai/mars-05.mp4', poster: 'assets/video/dramai/mars-05.jpg', duration: 5.1, tool: 'Keling' },
                            { kind: 'drama', video: 'assets/video/dramai/mars-06.mp4', poster: 'assets/video/dramai/mars-06.jpg', duration: 5.1, tool: 'Keling' },
                            { kind: 'comic', image: 'assets/img/dramai-1.jpg' },
                            { kind: 'comic', image: 'assets/img/dramai-2.jpg' },
                            { kind: 'comic', image: 'assets/img/dramai-3.jpg' }
                        ]
                    },
                    {
                        name: { en: '100 Times in Love', zh: '100 Times in Love' },
                        genre: { en: 'Romance', zh: '恋爱剧' },
                        scenes: [
                            { kind: 'drama', video: 'assets/video/dramai/love-01.mp4', poster: 'assets/video/dramai/love-01.jpg', duration: 13.03, tool: 'Keling' },
                            { kind: 'drama', video: 'assets/video/dramai/love-02.mp4', poster: 'assets/video/dramai/love-02.jpg', duration: 16.9, tool: 'Keling' },
                            { kind: 'drama', video: 'assets/video/dramai/love-03.mp4', poster: 'assets/video/dramai/love-03.jpg', duration: 10.22, tool: 'Keling' },
                            { kind: 'drama', video: 'assets/video/dramai/love-04.mp4', poster: 'assets/video/dramai/love-04.jpg', duration: 8.61, tool: 'Keling' },
                            { kind: 'drama', video: 'assets/video/dramai/love-05.mp4', poster: 'assets/video/dramai/love-05.jpg', duration: 13.49, tool: 'Keling' },
                            { kind: 'drama', video: 'assets/video/dramai/love-06.mp4', poster: 'assets/video/dramai/love-06.jpg', duration: 5.3, tool: 'Veo3' },
                            { kind: 'comic', image: 'assets/img/dramai-4.jpg' },
                            { kind: 'comic', image: 'assets/img/dramai-5.jpg' },
                            { kind: 'comic', image: 'assets/img/dramai-6.jpg' }
                        ]
                    },
                    {
                        name: { en: 'Promo videos', zh: '宣传视频' },
                        note: { en: 'Three promo videos a day for one month.', zh: '一个月里每天 3 条宣传视频。' },
                        scenes: [
                            { kind: 'promo', video: 'assets/video/dramai/promo-01.mp4', poster: 'assets/video/dramai/promo-01.jpg', duration: 22.31, tool: 'Keling' },
                            { kind: 'promo', video: 'assets/video/dramai/promo-02.mp4', poster: 'assets/video/dramai/promo-02.jpg', duration: 12.35, tool: 'Keling' },
                            { kind: 'promo', video: 'assets/video/dramai/promo-03.mp4', poster: 'assets/video/dramai/promo-03.jpg', duration: 12.68, tool: 'Keling' }
                        ]
                    }
                ],
                steps: [
                    { title: { en: 'Beat', zh: '一场戏' }, text: { en: 'I write the beat for the scene from the show\'s storyline.', zh: '我根据节目的故事线写出这一场戏。' }, tag: { type: 'me' } },
                    { title: { en: 'Image', zh: '出图' }, text: { en: 'I prompt and pick the key image for the scene.', zh: '我写提示词、挑出这场戏的关键画面。' }, tag: { type: 'tool', text: { en: 'Lovart · GPT', zh: 'Lovart · GPT' } } },
                    { title: { en: 'Clip', zh: '成片' }, text: { en: 'I animate it into a short clip, with the image as its first or last frame.', zh: '我把这张图做成短片，图就是片子的首帧或末帧。' }, tag: { type: 'tool', text: { en: 'Keling · Veo3', zh: '可灵 · Veo3' } } },
                    { title: { en: 'On air', zh: '上线' }, text: { en: 'Clips and daily promo videos went out with the show.', zh: '片段和每天的宣传视频随节目发出。' } }
                ]
            },
            facts: [
                { label: { en: 'Role', zh: '职位' }, value: { en: 'AI Game Designer', zh: 'AI 游戏设计师' } },
                { label: { en: 'Studio', zh: '公司' }, value: { en: 'Cuboid.AI · Burlingame, CA', zh: 'Cuboid.AI · 加州' } },
                { label: { en: 'When', zh: '时间' }, value: { en: 'Apr – Jul 2025', zh: '2025.4 – 2025.7' } },
                { label: { en: 'Worked with', zh: '协作' }, value: { en: 'AI developer team', zh: 'AI 开发团队' } }
            ],
            challenge: {
                en: 'A live stream can\'t be edited: left alone, multi-agent LLM stories drift on air — agents forget goals, contradict each other, and fill the screen with text nobody watches. The design problem was keeping AI-generated drama watchable and playable in real time — letting viewers join in through chat without scripting away the surprise — and giving each show pictures worth tuning in for.',
                zh: '直播没法剪辑：多智能体 LLM 叙事放着不管就会在直播里失控——智能体忘记目标、互相矛盾、满屏没人看的文字。设计问题在于让 AI 生成的戏剧实时可看、可玩——观众能通过聊天参与，又不用剧本扼杀意外性；同时每档节目要有值得点进来看的画面。'
            },
            designed: {
                en: [
                    { t: 'Live show loop', d: 'storytelling and gameplay foundation built with the AI developer team: AI agents act out the story on stream, viewers join in through live chat' },
                    { t: 'Multi-agent narrative systems', d: 'emotional logic, role constraints, and conflict rules for a cast of ~10 agents' },
                    { t: 'Prompt guardrails', d: 'reduced hallucination and out-of-character behavior, keeping narration aligned with gameplay goals' },
                    { t: 'AI comics & short drama', d: '120+ images and 120+ clips for both shows, "100 Times in Love" and "Tariffs on Mars": image first in Lovart or GPT, then animated in Keling or Veo3' },
                    { t: 'UX planning', d: 'flowcharts and UX flows in Figma' }
                ],
                zh: [
                    { t: '直播节目循环', d: '与 AI 开发团队共同搭建叙事与玩法基础：AI 智能体在直播里演出故事，观众通过聊天参与' },
                    { t: '多智能体叙事系统', d: '为约 10 个智能体定义情绪逻辑、角色约束与冲突规则' },
                    { t: 'Prompt 护栏', d: '降低幻觉与 OOC（出戏）行为，保证叙事与玩法目标一致' },
                    { t: 'AI 漫画与 AI 短剧', d: '为两档节目《100 Times in Love》《Tariffs on Mars》制作 120+ 张图和 120+ 条片段：先用 Lovart 或 GPT 出图，再用可灵或 Veo3 做成视频' },
                    { t: 'UX 规划', d: '用 Figma 梳理流程与 UX' }
                ]
            },
            tradeoff: {
                en: 'Guardrails vs. surprise: I chose hard role constraints and conflict rules in the prompts, trading some agent spontaneity for fewer hallucinations and out-of-character lines.',
                zh: '护栏还是惊喜：我选了在提示词里写死角色约束和冲突规则，用一部分智能体的即兴换来更少的幻觉和出戏台词。'
            },
            outcome: {
                en: 'Two shows went live on dramai.world — "100 Times in Love" and "Tariffs on Mars" — played by around 10 AI agents. For them I produced 120+ AI images and 120+ AI videos, plus three promo videos a day for a month.',
                zh: '两档节目在 dramai.world 上线直播——《100 Times in Love》和《Tariffs on Mars》，由约 10 个 AI 智能体出演。我为它们制作了 120+ 张 AI 图片和 120+ 条 AI 视频，另有一个月每天 3 条宣传视频。'
            },
            description: {
                en: 'Dramai.AI is an interactive live-stream game: a cast of AI agents lives in a pixel town and plays out a drama in real time, while viewers watch the stream and join in through live chat.\n\nIt ran as two shows: "100 Times in Love", a romance, and "Tariffs on Mars", a satire about a cold war over Mars. Each agent has its own personality, goals and relationships, so the story comes out of the cast instead of a fixed script.\n\nMy work had two halves. On the systems side, I designed how the agents behave: emotional logic, role constraints, conflict rules, and the prompt guardrails that keep them in character on air. On the content side, I produced the visual story material for the shows with AI tools: comic panels and short-drama clips for both storylines, made with Lovart, GPT, Keling and Veo3, so each show had something to watch and not only something to read.\n\nReflection: on a live stream, AI characters are judged like performers. Staying in character matters more than being clever, which is why I leaned on guardrails. And viewers come for pictures before paragraphs, which is why the comics and short dramas were part of the design work, not decoration.',
                zh: 'Dramai.AI 是一个互动直播游戏：一组 AI 智能体住在像素小镇里实时演出剧情，观众一边看直播，一边通过聊天参与。\n\n它以两档节目的形式上线：恋爱题材的《100 Times in Love》，和讲火星冷战的讽刺剧《Tariffs on Mars》。每个智能体都有自己的性格、目标和关系，所以故事是角色演出来的，不是写死的剧本。\n\n我的工作分两半。系统这边，我设计智能体怎么行动：情绪逻辑、角色约束、冲突规则，以及让它们在直播里不出戏的提示词护栏。内容这边，我用 AI 工具制作节目的视觉故事内容：两条故事线的漫画分镜和短剧片段，工具是 Lovart、GPT、可灵和 Veo3，让每档节目有东西可看，而不只是有字可读。\n\n反思：在直播里，AI 角色是被当成演员来评判的。不出戏比耍聪明更重要，所以我选择依靠护栏。观众先看画面再看文字，所以漫画和短剧是设计工作的一部分，不是装饰。'
            },
            features: {
                en: [
                    'Multi-agent AI system with distinct personalities and goals',
                    'Real-time interactive storytelling with emergent narratives',
                    'Persistent virtual world with evolving relationships',
                    'Human-AI collaborative content creation',
                    'Dynamic character development and story branching',
                    'Social simulation with complex behavioral patterns',
                    'Cross-platform accessibility for diverse user engagement'
                ],
                zh: [
                    '具有不同个性和目标的多智能体AI系统',
                    '具有涌现叙事的实时互动叙事',
                    '具有不断发展关系的持续虚拟世界',
                    '人类-AI协作内容创作',
                    '动态角色发展和故事分支',
                    '具有复杂行为模式的社会模拟',
                    '跨平台可访问性，促进多样化用户参与'
                ]
            },
            technologies: {
                en: ['Interactive Live Streaming', 'Multi-Agent Systems', 'LLM Prompt Design', 'AI Image Generation', 'AI Short Drama & Video', 'Audience Participation', 'Interactive Storytelling'],
                zh: ['互动直播', '多智能体系统', 'LLM 提示词设计', 'AI 图像生成', 'AI 短剧与视频', '观众参与', '互动叙事']
            },
            links: [
                {
                    text: {
                        en: 'Visit Dramai.AI Platform',
                        zh: '访问Dramai.AI平台'
                    },
                    url: 'https://dramai.world/scene?sceneId=4',
                    icon: 'fas fa-external-link-alt'
                },
                {
                    text: {
                        en: 'Experience the Demo',
                        zh: '体验演示'
                    },
                    url: 'https://dramai.world/scene?sceneId=4',
                    icon: 'fas fa-play'
                },
                {
                    text: {
                        en: 'Learn More',
                        zh: '了解更多'
                    },
                    url: 'https://dramai.world/',
                    icon: 'fas fa-info-circle'
                }
            ]
        },
        'life-portal': {
            title: {
                en: 'Life Portal',
                zh: 'Life Portal'
            },
            role: {
                en: 'Solo designer & builder',
                zh: '独立设计与实现'
            },
            category: {
                en: 'AI life OS · Agents · Base-building game',
                zh: 'AI 生活系统 · 智能体 · 基建游戏'
            },
            image: 'assets/img/life-portal.jpg',
            gallery: ['assets/img/life-portal.jpg'],
            facts: [
                { label: { en: 'Role', zh: '职位' }, value: { en: 'Solo designer & builder', zh: '独立设计与实现' } },
                { label: { en: 'Studio', zh: '公司' }, value: { en: 'Personal product · in daily use', zh: '个人产品 · 每天在用' } },
                { label: { en: 'When', zh: '时间' }, value: { en: '2026 – present', zh: '2026 至今' } },
                // solo: the "My role" line joins it without "with"
                { label: { en: 'Worked with', zh: '协作' }, value: { en: 'No team — product, systems, backend, frontend, agents, art pipeline', zh: '无团队——产品、系统、后端、前端、智能体、美术管线' }, solo: true }
            ],
            challenge: {
                en: 'I needed a life-management system I would actually keep using, so I built one that runs like a game: health, money, habits, work and wants are stats, finished tasks earn coins, coins buy real rewards and feed a base-building game.',
                zh: '我需要一个自己真的会一直用的生活管理系统，所以把它做成了一场游戏：健康、钱、习惯、工作、想要的东西是属性，做完的事换金币，金币换现实奖励，也养一个基建游戏。'
            },
            tradeoff: {
                en: 'Prompts vs. code: after the butler agent kept breaking its own rules, I moved every invariant — permissions, undo, idempotency — out of the prompt and into code gates.',
                zh: '提示词还是代码：管家智能体反复违反自己的规则之后，我把所有不变量——权限、撤销、幂等——从提示词里挪进了代码闸门。'
            },
            designed: {
                en: [
                    { t: 'Stat bindings', d: 'energy bar = last night\'s sleep score; habit check-ins log events and earn points; coin modifier ×0.8 on sleep debt, ×1.2 when health is good' },
                    { t: 'Two agents with different jobs', d: 'a companion that can read real data and a butler that creates tasks and reminders behind a permission gate' },
                    { t: 'Invariants in code, not prompts', d: 'tool narrowing, input validation, idempotent writes, undo stack, program gates' },
                    { t: 'Own eval and trace', d: 'invariant tests for permissions and persona, per-turn token and cost tracing to SQLite, no external service' },
                    { t: 'Base-building game fed by real tasks', d: 'data-driven event engine, relationships, survival systems, chunked world' }
                ],
                zh: [
                    { t: '属性绑定', d: '精力条=昨晚睡眠分；习惯打卡入账得分；睡眠债金币 ×0.8，状态好 ×1.2' },
                    { t: '两个分工不同的智能体', d: '能看真实数据的陪伴者，和过权限门才能建任务提醒的管家' },
                    { t: '不变量进代码而非提示词', d: '工具收窄、拒收校验、幂等、撤销栈、程序闸' },
                    { t: '自研评测与追踪', d: '权限与人设不变量测试，逐轮 token 与花费写入 SQLite，不依赖外部服务' },
                    { t: '由真实任务驱动的基建游戏', d: '数据驱动事件引擎、人际关系、生存系统、分块世界' }
                ]
            },
            outcome: {
                en: 'In daily use. 46 systems and 377 concepts mapped in the systems atlas; 919 backend tests; prompt caching cut API cost by 60–80%.',
                zh: '每天在用。系统图谱覆盖 46 个系统、377 个概念；后端 919 项测试；提示词缓存把 API 成本降了 60–80%。'
            },
            description: {
                en: 'Life Portal is a life-management system I designed and built on my own, and use every day. It treats a life like a character sheet: health, money, habits, work and wants are stats fed by real data, finished tasks earn coins, and coins buy real-world rewards or feed a base-building game.\n\nTwo AI agents live inside it: a companion that reads the data and talks it through, and a butler that creates tasks and reminders only after passing a permission gate. I built it because no productivity app ever stuck; making it play like a game did. Product, systems design, backend, frontend, agents, evals and the art pipeline are all my own work.',
                zh: 'Life Portal 是我独立设计并实现、自己每天在用的生活管理系统。它把生活当成一张角色卡：健康、钱、习惯、工作和想要的东西是由真实数据驱动的属性；做完的事换金币，金币换现实奖励，也养一个基建游戏。\n\n系统里有两个 AI 智能体：能读数据、陪你把事情聊清楚的陪伴者，和必须先过权限门才能建任务、设提醒的管家。做它是因为没有一个效率工具让我坚持用下去，而做成游戏之后，我坚持下来了。产品、系统设计、后端、前端、智能体、评测和美术管线，全部由我一人完成。'
            },
            features: {
                en: [],
                zh: []
            },
            technologies: {
                en: ['FastAPI', 'SQLite', 'Claude API', 'Prompt caching', 'Streaming TTS', 'Vanilla JS', 'Playwright'],
                zh: ['FastAPI', 'SQLite', 'Claude API', 'Prompt caching', 'Streaming TTS', 'Vanilla JS', 'Playwright']
            },
            links: [
                {
                    text: {
                        en: 'Systems atlas',
                        zh: '系统图谱'
                    },
                    url: 'systems/',
                    icon: 'fas fa-project-diagram'
                }
            ]
        },
        'got-winter-is-coming': {
            title: {
                en: 'Game of Thrones: Winter is Coming',
                zh: '权力的游戏：凛冬将至'
            },
            role: {
                en: 'AI Designer — NetEase Games',
                zh: 'AI 设计师 — 网易游戏'
            },
            category: {
                en: 'Strategy MMO, Combat AI, NetEase Games',
                zh: '策略MMO，战斗AI，网易游戏'
            },
            image: 'assets/img/got-1.jpg',
            gallery: ['assets/img/got-1.jpg', 'assets/img/got-2.jpg', 'assets/img/got-3.jpg'],
            // Device: combat AI decision panel, built only from facts already on this page.
            // Layer lines are phrases lifted from `challenge` / `designed`; a layer lists only the lines it has.
            // The flow ends on the tuning step from `tradeoff` ("tuned it per encounter type" / "按遭遇战类型分别调参"),
            // and the "why" block shows `tradeoff` itself (read at render time, not copied here).
            device: {
                type: 'combat',
                win: 'combat_ai.exe',
                layers: [
                    {
                        id: 'threat',
                        name: { en: 'Threat evaluation', zh: '威胁评估' },
                        lines: [
                            { key: 'reads', text: { en: 'Reading threats', zh: '识别威胁' } },
                            { key: 'decides', text: { en: 'Choosing targets', zh: '选择目标' } }
                        ]
                    },
                    {
                        id: 'pacing',
                        name: { en: 'Pacing model', zh: '节奏模型' },
                        lines: [
                            { key: 'decides', text: { en: 'Pacing aggression', zh: '控制进攻节奏' } }
                        ]
                    }
                ],
                end: { en: 'Tuned per encounter type', zh: '按遭遇战类型分别调参' },
                whyTitle: { en: 'Why a model, not scripts', zh: '为什么用模型而不是脚本' },
                shots: ['assets/img/got-1.jpg', 'assets/img/got-2.jpg', 'assets/img/got-3.jpg'],
                shotsNote: {
                    en: 'Screenshots from the game. My work was the AI behind the fights, not the art.',
                    zh: '游戏截图。我负责的是战斗背后的 AI，不是画面。'
                }
            },
            facts: [
                { label: { en: 'Role', zh: '职位' }, value: { en: 'AI Designer', zh: 'AI 设计师' } },
                { label: { en: 'Studio', zh: '公司' }, value: { en: 'NetEase Games · Hangzhou', zh: '网易游戏 · 杭州' } },
                { label: { en: 'When', zh: '时间' }, value: { en: 'Aug – Sept 2024', zh: '2024.8 – 2024.9' } },
                { label: { en: 'Worked with', zh: '协作' }, value: { en: 'AI engineers · combat designers', zh: 'AI 工程师 · 战斗设计师' } }
            ],
            challenge: {
                en: 'NPC and bot combat had to feel intentional — reading threats, choosing targets, pacing aggression — across very different encounter types, without hand-scripting every fight.',
                zh: 'NPC 与机器人的战斗必须"像有想法"——识别威胁、选择目标、控制进攻节奏——还要覆盖差异很大的遭遇战类型，而不是逐场手写脚本。'
            },
            designed: {
                en: [
                    { t: 'Combat AI decision-making', d: 'threat evaluation, target selection, and combat pacing for NPCs and bots' },
                    { t: 'Encounter-type tuning', d: 'behavior tuned and balanced across multiple encounter types' },
                    { t: 'In-engine implementation', d: 'AI behaviors built in Unity with C#' },
                    { t: 'Cross-team communication', d: 'feature flows and design artifacts mapped in Figma, reviewed with project leads' }
                ],
                zh: [
                    { t: '战斗 AI 决策', d: 'NPC 与机器人的威胁评估、目标选择与战斗节奏' },
                    { t: '遭遇战类型调校', d: '针对多种遭遇战类型调整并平衡行为表现' },
                    { t: '引擎内实现', d: '使用 Unity + C# 实现 AI 行为' },
                    { t: '跨团队沟通', d: '用 Figma 梳理功能流程与设计文档，与项目负责人评审' }
                ]
            },
            tradeoff: {
                en: 'Scripted vs. systemic: instead of hand-scripting each encounter, I built one threat-evaluation and pacing model and tuned it per encounter type.',
                zh: '脚本还是系统：不逐场手写脚本，而是做一套威胁评估和节奏模型，再按遭遇战类型分别调参。'
            },
            outcome: {
                en: 'Delivered combat AI behaviors and tuning across multiple encounter types, reviewed and signed off with project leads.',
                zh: '交付覆盖多种遭遇战类型的战斗 AI 行为与调校，并与项目负责人完成评审确认。'
            },
            description: {
                en: 'Game of Thrones: Winter is Coming is a strategy MMO set in the Game of Thrones universe — players rule a house of Westeros, forge alliances, and fight for the Iron Throne. I joined the project at NetEase Games as an AI Designer, focused on making NPC and bot combat feel intentional.\n\nThe game combines city-building, resource management, and tactical combat in a persistent online world. Combat encounters range from PvE storyline fights to bot-backed PvP — each type needing its own AI behavior and pacing, which is where my work lived.',
                zh: '《权力的游戏：凛冬将至》是权力的游戏宇宙中的策略 MMO——玩家统领维斯特洛的家族，结成联盟，争夺铁王座。我以 AI 设计师身份在网易游戏加入该项目，专注于让 NPC 与机器人的战斗"像有想法"。\n\n游戏在持续在线的世界里结合了城市建设、资源管理与战术战斗。战斗遭遇从 PvE 剧情战到机器人参与的 PvP 各不相同——每种类型都需要专属的 AI 行为与节奏设计，这正是我的工作所在。'
            },
            features: {
                en: [
                    'Combat AI decision-making: threat evaluation, target selection, combat pacing for NPCs and bots',
                    'Behavior tuned across multiple encounter types, from PvE storyline fights to bot-backed PvP',
                    'AI behaviors implemented in Unity with C#'
                ],
                zh: [
                    '战斗 AI 决策：NPC 与机器人的威胁评估、目标选择、战斗节奏',
                    '针对多种遭遇战类型调校行为，从 PvE 剧情战到机器人参与的 PvP',
                    '用 Unity + C# 实现 AI 行为'
                ]
            },
            technologies: {
                en: ['Unity', 'C#', 'Figma'],
                zh: ['Unity', 'C#', 'Figma']
            },
            links: [
                {
                    text: {
                        en: 'Game website',
                        zh: '游戏官网'
                    },
                    url: 'https://got.gtarcade.com/#home',
                    icon: 'fas fa-gamepad'
                }
            ]
        },
        'revelation': {
            title: {
                en: 'Revelation',
                zh: '天谕'
            },
            role: {
                en: 'Game Narrative Designer — NetEase Games',
                zh: '游戏叙事设计师 — 网易游戏'
            },
            category: {
                en: 'Mobile MMO RPG, Narrative Design',
                zh: '移动MMORPG，叙事设计'
            },
            image: 'assets/img/revelation.jpg',
            gallery: ['assets/img/revelation.jpg', 'assets/img/revelation-2.jpg'],
            // Device: the narrative kit itself. One pixel "file" per `designed` item (title = t, note = d, read at
            // render time); a file gets tool tags only for the `technologies` names its own note mentions.
            device: {
                type: 'scroll',
                win: 'narrative_kit.txt',
                kitTitle: { en: 'Narrative kit', zh: '叙事包' },
                shots: ['assets/img/revelation.jpg', 'assets/img/revelation-2.jpg'],
                shotsNote: {
                    en: 'Screenshots from the game. My work was the narrative behind them.',
                    zh: '游戏截图。我负责的是背后的叙事。'
                }
            },
            facts: [
                { label: { en: 'Role', zh: '职位' }, value: { en: 'Game Narrative Designer', zh: '游戏叙事设计师' } },
                { label: { en: 'Studio', zh: '公司' }, value: { en: 'NetEase Games · Hangzhou', zh: '网易游戏 · 杭州' } },
                { label: { en: 'When', zh: '时间' }, value: { en: 'Jan – Mar 2021', zh: '2021.1 – 2021.3' } },
                { label: { en: 'Worked with', zh: '协作' }, value: { en: 'narrative directors · gameplay designers', zh: '叙事总监 · 玩法设计师' } }
            ],
            description: {
                en: 'Revelation is NetEase\'s mobile MMO RPG, bringing the Revelation Online world to mobile. I worked on the narrative team during the game\'s launch window, developing character kits and narrative arcs that align story, abilities, and worldbuilding.',
                zh: '《天谕》是网易旗下移动 MMORPG，将端游天谕的世界带到移动端。我在游戏上线窗口期加入叙事团队，开发角色配套叙事与故事线，让剧情、技能与世界观设定保持一致。'
            },
            designed: {
                en: [
                    { t: 'Character kits', d: 'character concepts and backstories aligned with abilities and worldbuilding' },
                    { t: 'Narrative arcs', d: 'storylines built to fit mechanics and the established world' },
                    { t: 'Narrative documentation', d: 'authored and maintained in Excel, Twine, and in-house scripting tools' }
                ],
                zh: [
                    { t: '角色叙事包', d: '角色概念与背景故事，与技能及世界观设定对齐' },
                    { t: '故事线设计', d: '围绕玩法机制与既有世界观构建剧情' },
                    { t: '叙事文档', d: '使用 Excel、Twine 与内部脚本工具编写并维护' }
                ]
            },
            outcome: {
                en: 'Contributed narrative content during the mobile version\'s China launch window in early 2021.',
                zh: '在手游版国服上线窗口期（2021 年初）参与叙事内容开发。'
            },
            technologies: {
                en: ['Excel', 'Twine', 'In-house scripting tools'],
                zh: ['Excel', 'Twine', '内部脚本工具']
            },
            links: []
        },
        'falling-kingdom': {
            title: {
                en: 'Falling Kingdom',
                zh: 'Falling Kingdom'
            },
            role: {
                en: 'Sole Designer',
                zh: '独立设计'
            },
            category: {
                en: 'Physical Board Game, Solo Project',
                zh: '实体桌游，个人项目'
            },
            image: 'assets/img/falling-kingdom.svg',
            gallery: ['assets/img/falling-kingdom.svg'],
            description: {
                en: 'Physical board game designed and produced independently.',
                zh: '独立设计并制作的实体桌游。'
            },
            features: {
                en: ['Independent physical game design', 'Physical prototyping and playtesting'],
                zh: ['独立实体桌游设计', '实体原型制作与游戏测试']
            },
            technologies: {
                en: ['Physical prototyping', 'Playtesting'],
                zh: ['实体原型', '游戏测试']
            },
            links: []
        }
    };

    // Function to get URL parameters
    function getUrlParameter(name) {
        name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
        const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
        const results = regex.exec(location.search);
        return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
    }

    // Function to get current language from localStorage
    function getCurrentLanguage() {
        const savedLang = localStorage.getItem('preferredLanguage');
        return savedLang && (savedLang === 'en' || savedLang === 'zh') ? savedLang : 'en';
    }

    // Listen for language change events from pixel-script.js
    document.addEventListener('languageChanged', function(event) {
        const lang = event.detail.language;
        loadGameDetails(currentGameId, lang);
    });

    // Update all elements with data-i18n attribute
    function updateI18nElements(lang) {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            // Get translations from pixel-script.js if available
            const translations = window.translations || {};
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });
    }

    // Render the description: first paragraph visible, the rest collapsed behind a toggle
    function renderDescription(text, lang) {
        const container = document.getElementById('game-description');
        container.innerHTML = '';

        const paragraphs = text.split(/\n{2,}/).map(p => p.trim()).filter(Boolean);
        if (paragraphs.length === 0) return;

        const lead = document.createElement('p');
        lead.textContent = paragraphs[0];
        container.appendChild(lead);

        if (paragraphs.length === 1) return;

        const more = document.createElement('div');
        more.className = 'desc-more';
        more.hidden = true;
        paragraphs.slice(1).forEach(pText => {
            const p = document.createElement('p');
            p.textContent = pText;
            more.appendChild(p);
        });

        const labels = {
            more: { en: 'Read more ▼', zh: '展开全文 ▼' },
            less: { en: 'Show less ▲', zh: '收起 ▲' }
        };
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'desc-toggle';
        toggle.textContent = labels.more[lang];
        toggle.setAttribute('aria-expanded', 'false');
        toggle.addEventListener('click', function() {
            const expanded = more.hidden;
            more.hidden = !expanded;
            toggle.textContent = expanded ? labels.less[lang] : labels.more[lang];
            toggle.setAttribute('aria-expanded', String(expanded));
        });

        container.appendChild(more);
        container.appendChild(toggle);
    }

    // Share/SEO tags derived from the game entry: description = first sentence of the overview
    const SITE_ROOT = 'https://pumpkinscone.com/Guo-Web/';
    function setMeta(attr, key, content) {
        let el = document.head.querySelector(`meta[${attr}="${key}"]`);
        if (!el) {
            el = document.createElement('meta');
            el.setAttribute(attr, key);
            document.head.appendChild(el);
        }
        el.setAttribute('content', content);
    }
    function updateShareMeta(game, lang) {
        const firstPara = String(game.description[lang] || '').split('\n')[0];
        const match = firstPara.match(/^.*?(?:[。！？]|[.!?](?=\s|$))/);
        const summary = (match ? match[0] : firstPara).trim();
        const title = `${game.title[lang]} · Violet Guo`;
        const pageUrl = `${SITE_ROOT}game-detail.html?id=${encodeURIComponent(currentGameId)}`;
        setMeta('name', 'description', summary);
        setMeta('property', 'og:type', 'article');
        setMeta('property', 'og:title', title);
        setMeta('property', 'og:description', summary);
        setMeta('property', 'og:url', pageUrl);
        setMeta('property', 'og:image', new URL(game.image, SITE_ROOT).href);
        let canonical = document.head.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = pageUrl;
    }

    // ---- "At a glance": problem / my role / trade-off / outcome, always open at the top of the page.
    // Derived from the entry's own fields (challenge, facts, tradeoff, outcome); a row without data is left out.
    const ROLE_FACTS = ['Role', 'Worked with'];
    const GLANCE = {
        title: { en: 'at_a_glance.txt', zh: '一眼看完.txt' },
        problem: { en: 'Problem', zh: '问题' },
        role: { en: 'My role', zh: '我的角色' },
        tradeoff: { en: 'Trade-off', zh: '取舍' },
        outcome: { en: 'Outcome', zh: '结果' }
    };
    const PROBLEM_MAX = { en: 220, zh: 160 };

    // Leading whole sentences of the challenge, within the length limit. A first sentence that is already over the limit
    // ends at its last clause break (colon / semicolon) before the limit instead, closed with a full stop.
    function glanceProblem(text, lang) {
        const max = PROBLEM_MAX[lang] || 220;
        const sentences = String(text || '').match(lang === 'zh' ? /[^。！？]+[。！？]?/g : /[\s\S]+?(?:[.!?](?=\s|$)|$)\s*/g) || [];
        let out = '';
        for (const s of sentences) {
            if ((out + s).trim().length > max) break;
            out += s;
        }
        out = out.trim();
        if (out) return out;
        const first = (sentences[0] || '').trim();
        const head = first.slice(0, max);
        const cut = Math.max(head.lastIndexOf(lang === 'zh' ? '：' : ': '), head.lastIndexOf(lang === 'zh' ? '；' : '; '));
        return cut > 0 ? head.slice(0, cut) + (lang === 'zh' ? '。' : '.') : first;
    }

    function glanceRole(game, lang) {
        const facts = game.facts || [];
        const role = facts.find(fact => fact.label.en === 'Role');
        const team = facts.find(fact => fact.label.en === 'Worked with');
        const roleText = role ? role.value[lang] : (game.role ? game.role[lang] : '');
        if (!roleText) return '';
        if (!team) return roleText;
        if (team.solo) return `${roleText} · ${team.value[lang]}`;
        return lang === 'zh' ? `${roleText} · 与${team.value[lang]}协作` : `${roleText} · with ${team.value[lang]}`;
    }

    function renderGlance(game, lang) {
        const box = document.getElementById('game-glance');
        const list = document.getElementById('game-glance-list');
        if (!box || !list) return;
        list.innerHTML = '';
        const rows = [
            ['problem', game.challenge ? glanceProblem(game.challenge[lang], lang) : ''],
            ['role', glanceRole(game, lang)],
            ['tradeoff', game.tradeoff ? game.tradeoff[lang] : ''],
            ['outcome', game.outcome ? game.outcome[lang] : '']
        ].filter(row => row[1]);
        rows.forEach(([key, text]) => {
            const row = document.createElement('div');
            row.className = 'glance-row';
            row.setAttribute('data-row', key);
            const dt = document.createElement('dt');
            dt.textContent = GLANCE[key][lang];
            const dd = document.createElement('dd');
            dd.textContent = text;
            row.appendChild(dt);
            row.appendChild(dd);
            list.appendChild(row);
        });
        box.setAttribute('data-win', GLANCE.title[lang]);
        box.hidden = rows.length < 2;
    }

    // ---- Pixel TV: an entry with `tv.channels` replaces the left column (still image + gallery)
    // with full-width windows: the TV set (square screen + shelves of thumbnails), a "how it's made" strip,
    // and the readme. A scene is either a short video (with its poster) or a still image.
    // Runtime state (tvState: current channel / scene / which shelves are unfolded) is NOT saved -- deliberate
    // exemption: it is view position only, like the rest of the page's runtime state (preferredLanguage stays
    // the only persisted key). A language switch re-renders but keeps tvState; a reload starts at channel 1, scene 1.
    // Every clickable carries serializable ids (data-tv-ch / data-tv-scene / data-tv-more); ONE delegated
    // listener (tvDispatch) looks them up. No per-button closures with business meaning.
    const TV_FOLD = 6; // thumbnails shown per shelf before the "+N" slot
    const TV_TEXT = {
        now: { en: 'Now showing', zh: '正在播放' },
        scene: { en: 'Scene', zh: '场次' },
        sceneAria: { en: 'scene', zh: '第' },
        me: { en: 'me', zh: '我' },
        meTag: { en: 'ME', zh: '我' },
        less: { en: 'LESS', zh: '收起' },
        selected: { en: 'SELECTED SCENES', zh: '精选场次' },
        image: { en: 'Image', zh: '图片' },
        video: { en: 'Video', zh: '视频' },
        script: { en: 'Script, direction, edit', zh: '剧本、导演、剪辑' },
        comic: { en: 'AI comic panel', zh: 'AI 漫画分镜' },
        comicScript: { en: 'Script and lettering', zh: '剧本与对白' },
        reel: { en: 'Cut from the clips below.', zh: '由下面的片段剪成。' }
    };
    const tvState = { gameId: null, ch: 0, scene: 0, open: {} };
    let tvNoise = '';

    // A small tile of pastel static, drawn once and reused for every channel change
    function tvNoiseUrl() {
        if (tvNoise) return tvNoise;
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 48;
        const ctx = canvas.getContext('2d');
        if (!ctx) return '';
        const palette = ['#ffffff', '#e9e6f7', '#9376e0', '#ff9eaa', '#6c5ce7', '#ffffff'];
        for (let y = 0; y < 48; y++) {
            for (let x = 0; x < 64; x++) {
                ctx.fillStyle = palette[Math.floor(Math.random() * palette.length)];
                ctx.fillRect(x, y, 1, 1);
            }
        }
        tvNoise = canvas.toDataURL();
        return tvNoise;
    }

    function tvEl(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }

    function tvButton(className, attrs, text) {
        const button = tvEl('button', className, text);
        button.type = 'button';
        Object.keys(attrs).forEach(key => button.setAttribute(key, String(attrs[key])));
        return button;
    }

    // The credit line for one scene, chosen by its kind (covers, live views and promo videos have none)
    function tvCredit(tv, scene, lang) {
        const sep = lang === 'zh' ? '：' : ': ';
        const gap = '　';
        const imageTools = tv.imageTools.join(' · ');
        if (scene.kind === 'drama') {
            const tool = tv.toolNames[scene.tool] ? tv.toolNames[scene.tool][lang] : scene.tool;
            return `${TV_TEXT.image[lang]}${sep}${imageTools}${gap}→${gap}${TV_TEXT.video[lang]}${sep}${tool}${gap}·${gap}${TV_TEXT.script[lang]}${sep}${TV_TEXT.me[lang]}`;
        }
        if (scene.kind === 'comic') {
            return `${TV_TEXT.comic[lang]}${sep}${imageTools}${gap}·${gap}${TV_TEXT.comicScript[lang]}${sep}${TV_TEXT.me[lang]}`;
        }
        if (scene.kind === 'reel') return TV_TEXT.reel[lang];
        return '';
    }

    function buildTvSet(tv, lang) {
        const pixel = tvEl('div', 'pixel-tv');

        // left: screen
        const set = tvEl('div', 'tv-set');
        const bar = tvEl('div', 'tv-bar');
        bar.appendChild(tvEl('span', 'tv-plate'));
        bar.appendChild(tvEl('span', 'tv-kind'));
        set.appendChild(bar);

        const screen = tvEl('div', 'tv-screen');
        screen.appendChild(tvEl('img', 'tv-frame'));
        const video = tvEl('video', 'tv-video');
        video.controls = true;
        video.preload = 'none'; // never autoplay, never preload: the viewer presses play
        video.setAttribute('playsinline', '');
        video.hidden = true;
        screen.appendChild(video);
        const fuzz = tvEl('div', 'tv-static');
        fuzz.setAttribute('aria-hidden', 'true');
        fuzz.style.backgroundImage = `url(${tvNoiseUrl()})`;
        fuzz.addEventListener('animationend', () => fuzz.classList.remove('is-on'));
        screen.appendChild(fuzz);
        set.appendChild(screen);

        const now = tvEl('div', 'tv-now');
        now.appendChild(tvEl('span', 'tv-now-label', TV_TEXT.now[lang]));
        now.appendChild(tvEl('span', 'tv-now-title'));
        const countWrap = tvEl('span', 'tv-count-wrap');
        countWrap.appendChild(tvEl('span', 'tv-count-label', TV_TEXT.scene[lang]));
        countWrap.appendChild(tvEl('span', 'tv-count'));
        now.appendChild(countWrap);
        set.appendChild(now);
        set.appendChild(tvEl('p', 'tv-credit'));
        pixel.appendChild(set);

        // right: stats + shelves
        const side = tvEl('div', 'tv-side');
        const stats = tvEl('dl', 'tv-stats');
        tv.stats.forEach(stat => { // facts stated in the data, shown as-is
            const cell = tvEl('div', 'tv-stat');
            cell.appendChild(tvEl('dd', 'tv-stat-num', stat.value));
            cell.appendChild(tvEl('dt', 'tv-stat-label', stat.label[lang]));
            stats.appendChild(cell);
        });
        side.appendChild(stats);
        side.appendChild(tvEl('h4', 'tv-selected', TV_TEXT.selected[lang]));

        tv.channels.forEach((channel, ci) => {
            const shelf = tvEl('div', 'tv-shelf');
            const head = tvButton('tv-shelf-head', { 'data-tv-ch': ci, 'aria-pressed': 'false' });
            head.appendChild(tvEl('span', 'tv-shelf-num', String(ci + 1)));
            head.appendChild(tvEl('span', 'tv-shelf-name', channel.name[lang]));
            if (channel.genre) head.appendChild(tvEl('span', 'tv-shelf-genre', channel.genre[lang]));
            shelf.appendChild(head);

            const grid = tvEl('div', 'tv-thumbs');
            channel.scenes.forEach((scene, si) => {
                const thumb = tvButton('tv-thumb', { 'data-tv-ch': ci, 'data-tv-scene': si, 'aria-pressed': 'false' });
                thumb.setAttribute('aria-label', `${channel.name[lang]} ${TV_TEXT.sceneAria[lang]} ${si + 1}`);
                const image = tvEl('img');
                image.loading = 'lazy';
                image.decoding = 'async';
                image.src = scene.video ? scene.poster : scene.image;
                image.alt = '';
                thumb.appendChild(image);
                thumb.appendChild(tvEl('span', 'tv-thumb-n', String(si + 1)));
                if (scene.video) thumb.appendChild(tvEl('span', 'tv-thumb-play'));
                if (si >= TV_FOLD) thumb.setAttribute('data-tv-extra', '');
                grid.appendChild(thumb);
            });
            if (channel.scenes.length > TV_FOLD) {
                grid.appendChild(tvButton('tv-thumb tv-more', { 'data-tv-more': ci, 'aria-expanded': 'false' }, `+${channel.scenes.length - TV_FOLD}`));
            }
            shelf.appendChild(grid);
            side.appendChild(shelf);
        });
        pixel.appendChild(side);
        return pixel;
    }

    function buildTvHow(tv, lang) {
        const how = tvEl('div', 'tv-how');
        how.setAttribute('data-win', 'how_its_made.txt');
        const body = tvEl('div', 'tv-how-body');
        const flow = tvEl('ol', 'tv-flow');
        tv.steps.forEach((step, index) => {
            const card = tvEl('li', 'tv-step-card');
            card.appendChild(tvEl('span', 'tv-step-num', String(index + 1)));
            card.appendChild(tvEl('h4', 'tv-step-title', step.title[lang]));
            card.appendChild(tvEl('p', 'tv-step-text', step.text[lang]));
            if (step.tag && step.tag.type === 'me') card.appendChild(tvEl('span', 'tv-tag is-me', TV_TEXT.meTag[lang]));
            if (step.tag && step.tag.type === 'tool') card.appendChild(tvEl('span', 'tv-tag is-tool', step.tag.text[lang]));
            flow.appendChild(card);
        });
        body.appendChild(flow);
        const log = tvEl('div', 'tv-log');
        log.setAttribute('data-win', 'promo_log');
        log.appendChild(tvEl('h4', 'tv-log-title', tv.promo.title[lang]));
        const cal = tvEl('ol', 'tv-cal'); // generated from tv.promo (days, perDay), not hand-written
        for (let day = 1; day <= tv.promo.days; day++) {
            const cell = tvEl('li', 'tv-day');
            cell.appendChild(tvEl('span', 'tv-day-n', String(day)));
            const dots = tvEl('span', 'tv-dots');
            for (let k = 0; k < tv.promo.perDay; k++) dots.appendChild(tvEl('i', 'tv-dot'));
            cell.appendChild(dots);
            cal.appendChild(cell);
        }
        log.appendChild(cal);
        body.appendChild(log);
        how.appendChild(body);
        return how;
    }

    function paintTv(win, game, lang, withStatic) {
        const tv = game.tv;
        const channel = tv.channels[tvState.ch];
        const total = channel.scenes.length;
        const scene = channel.scenes[tvState.scene];
        const img = win.querySelector('.tv-frame');
        const video = win.querySelector('.tv-video');

        // a different scene always stops whatever is playing before the screen swaps
        if (scene.video) {
            img.hidden = true;
            video.hidden = false;
            if (video.getAttribute('src') !== scene.video) {
                video.pause();
                video.setAttribute('poster', scene.poster);
                video.setAttribute('src', scene.video);
            }
        } else {
            if (video.getAttribute('src')) {
                video.pause();
                video.removeAttribute('src');
                video.removeAttribute('poster');
                video.load();
            }
            video.hidden = true;
            img.hidden = false;
            if (img.getAttribute('src') !== scene.image) img.src = scene.image;
            img.alt = `${channel.name[lang]} · ${tv.kinds[scene.kind][lang]} ${tvState.scene + 1}/${total}`;
        }

        win.querySelector('.tv-plate').textContent = `CH ${tvState.ch + 1}`;
        win.querySelector('.tv-kind').textContent = tv.kinds[scene.kind][lang];
        win.querySelector('.tv-now-title').textContent = channel.name[lang];
        win.querySelector('.tv-count').textContent = `${tvState.scene + 1}/${total}`;

        const credit = win.querySelector('.tv-credit');
        credit.innerHTML = '';
        const lines = [channel.note ? channel.note[lang] : '', tvCredit(tv, scene, lang)].filter(Boolean);
        lines.forEach(line => credit.appendChild(tvEl('span', 'tv-credit-item', line)));

        win.querySelectorAll('.tv-shelf').forEach((shelf, ci) => {
            const open = !!tvState.open[ci];
            shelf.classList.toggle('is-current', ci === tvState.ch);
            shelf.querySelector('.tv-shelf-head').setAttribute('aria-pressed', String(ci === tvState.ch));
            shelf.querySelectorAll('.tv-thumb[data-tv-scene]').forEach(thumb => {
                const current = ci === tvState.ch && Number(thumb.getAttribute('data-tv-scene')) === tvState.scene;
                thumb.setAttribute('aria-pressed', String(current));
                thumb.hidden = thumb.hasAttribute('data-tv-extra') && !open;
            });
            const more = shelf.querySelector('.tv-more');
            if (more) {
                const extra = tv.channels[ci].scenes.length - TV_FOLD;
                more.setAttribute('aria-expanded', String(open));
                more.textContent = open ? TV_TEXT.less[lang] : `+${extra}`;
            }
        });

        if (withStatic) {
            const fuzz = win.querySelector('.tv-static');
            fuzz.classList.remove('is-on');
            void fuzz.offsetWidth; // restart the burst
            fuzz.classList.add('is-on');
        }
    }

    // The single delegated listener: ids live in data-tv-* attributes, state changes go through tvState
    function tvDispatch(event) {
        const win = event.currentTarget;
        const target = event.target.closest('[data-tv-ch], [data-tv-more]');
        if (!target || !win.contains(target)) return;
        const entry = gameData[tvState.gameId];
        if (!entry || !entry.tv) return;
        const activeLang = document.documentElement.lang === 'zh' ? 'zh' : 'en';
        let withStatic = false;
        if (target.hasAttribute('data-tv-more')) {
            const key = Number(target.getAttribute('data-tv-more'));
            tvState.open[key] = !tvState.open[key];
        } else {
            const ch = Number(target.getAttribute('data-tv-ch'));
            const hasScene = target.hasAttribute('data-tv-scene');
            if (!entry.tv.channels[ch]) return;
            const scene = hasScene ? Number(target.getAttribute('data-tv-scene')) : 0;
            if (ch !== tvState.ch) {
                tvState.ch = ch;
                tvState.scene = scene;
                withStatic = true; // static only when the channel changes, not between scenes of one show
            } else if (hasScene) {
                tvState.scene = scene;
            } else {
                return;
            }
        }
        paintTv(win, entry, activeLang, withStatic);
    }

    // Builds the TV windows only; the layout switch (left column hidden, readme full width) is renderDevice's job
    function renderTv(game, lang, main, info) {
        const tv = game.tv;
        if (tvState.gameId !== currentGameId) {
            tvState.gameId = currentGameId;
            tvState.ch = 0;
            tvState.scene = 0;
            tvState.open = {};
        }
        main.classList.add('has-tv');
        const win = tvEl('div', 'tv-window');
        win.setAttribute('data-win', tv.win || 'preview.exe');
        win.appendChild(buildTvSet(tv, lang));
        win.addEventListener('click', tvDispatch);
        main.insertBefore(win, info);
        main.insertBefore(buildTvHow(tv, lang), info);
        paintTv(win, game, lang, false);
    }

    // ---- Devices: one full-width "what I built" window per entry, between the glance box and the readme.
    // Shared path for every device kind: an entry with a device hides the left column (still image + gallery)
    // and the readme goes full width in two columns (.has-device). Kinds:
    //   tv     -> game.tv (Dramai, unchanged)
    //   dex / combat / scroll -> game.device = { type, win, ...data }; DOM is generated from that data only.
    // Runtime state (devState: selected dex tile / combat layer / screenshot) is NOT saved -- deliberate
    // exemption, same as tvState: it is only this visit's viewing position. preferredLanguage stays the only
    // persisted key. A language switch re-renders but keeps devState; a reload starts from the defaults.
    // Every clickable is a <button type="button"> with aria-pressed and serializable ids in data-dev-act / data-dev-i;
    // ONE delegated listener (devDispatch) looks the action up in DEV_ACTIONS. No per-button closures.
    const DEV_TEXT = {
        reads: { en: 'What it reads', zh: '它看什么' },
        decides: { en: 'What it decides', zh: '它决定什么' },
        layers: { en: 'Decision layers', zh: '决策层' },
        shot: { en: 'screenshot', zh: '截图' }
    };
    const devState = { gameId: null, tile: 0, layer: 0, shot: 0 };

    function devLang() {
        return document.documentElement.lang === 'zh' ? 'zh' : 'en';
    }

    function devButton(className, act, index, text) {
        return tvButton(className, { 'data-dev-act': act, 'data-dev-i': index, 'aria-pressed': 'false' }, text);
    }

    function devStats(stats, lang) {
        const dl = tvEl('dl', 'tv-stats dev-stats');
        stats.forEach(stat => { // facts already stated on the page, shown as-is
            const cell = tvEl('div', 'tv-stat');
            cell.appendChild(tvEl('dd', 'tv-stat-num', stat.value));
            cell.appendChild(tvEl('dt', 'tv-stat-label', stat.label[lang]));
            dl.appendChild(cell);
        });
        return dl;
    }

    // Shared screenshot strip: one big view + a row of thumbnails (no popup)
    function devShots(shots, note, lang) {
        const box = tvEl('div', 'dev-shots');
        const view = tvEl('div', 'dev-shot-view');
        view.appendChild(tvEl('img', 'dev-shot-img'));
        box.appendChild(view);
        const row = tvEl('div', 'dev-shot-row');
        shots.forEach((src, i) => {
            const thumb = devButton('dev-shot-thumb', 'shot', i);
            thumb.setAttribute('aria-label', `${DEV_TEXT.shot[lang]} ${i + 1}/${shots.length}`);
            const img = tvEl('img'); // two or three thumbnails: loaded up front
            img.src = src;
            img.alt = '';
            thumb.appendChild(img);
            thumb.appendChild(tvEl('span', 'tv-thumb-n', String(i + 1)));
            row.appendChild(thumb);
        });
        box.appendChild(row);
        if (note) box.appendChild(tvEl('p', 'dev-note', note[lang]));
        return box;
    }

    function paintShots(win, shots, title, lang) {
        const img = win.querySelector('.dev-shot-img');
        if (!img) return;
        const i = Math.min(devState.shot, shots.length - 1);
        if (img.getAttribute('src') !== shots[i]) img.src = shots[i];
        img.alt = `${title} · ${DEV_TEXT.shot[lang]} ${i + 1}/${shots.length}`;
        win.querySelectorAll('.dev-shot-thumb').forEach(b => b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-dev-i')) === i)));
    }

    function pressOnly(win, act, index) {
        win.querySelectorAll(`[data-dev-act="${act}"]`).forEach(b => b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-dev-i')) === index)));
    }

    // A purely decorative image (pixel dogs): empty alt, hidden from assistive tech
    function devDecor(src, className) {
        const img = tvEl('img', className);
        img.src = src;
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        return img;
    }

    // -- dex (Petch): 4x4 grid of head icons + the chosen archetype's card + flow
    function buildDex(device, lang) {
        const body = tvEl('div', 'dev-body');
        const top = tvEl('div', 'dex-top');
        top.appendChild(devStats(device.stats, lang));
        if (device.pixels && device.pixels.stats) top.appendChild(devDecor(device.pixels.stats, 'dex-pixel'));
        body.appendChild(top);
        const cols = tvEl('div', 'dev-cols dex-cols');
        const grid = tvEl('div', 'dex-grid');
        let n = 0;
        device.groups.forEach(group => {
            const row = tvEl('div', `dex-row is-${group.key}`);
            row.appendChild(tvEl('span', 'dex-group', group.name[lang]));
            const tiles = tvEl('div', 'dex-tiles');
            group.codes.forEach(code => {
                const tile = devButton('dex-tile', 'tile', n);
                tile.setAttribute('data-dex-code', code);
                const head = tvEl('img');
                head.src = device.art[code].head;
                head.alt = code; // the code is printed on the icon; alt gives it to screen readers
                tile.appendChild(head);
                tiles.appendChild(tile);
                n++;
            });
            row.appendChild(tiles);
            grid.appendChild(row);
        });
        cols.appendChild(grid);

        const side = tvEl('div', 'dev-side');
        const card = tvEl('div', 'dex-card');
        const art = tvEl('img', 'dex-card-art');
        art.decoding = 'async';
        art.loading = devState.tile === 0 ? 'eager' : 'lazy'; // the default card is never lazy
        card.appendChild(art);
        card.appendChild(tvEl('span', 'dex-card-group'));
        card.appendChild(tvEl('dl', 'dex-card-fields')); // rows appear only for fields filled in `cards`
        card.appendChild(tvEl('p', 'dex-card-note', device.cardNote[lang]));
        side.appendChild(card);
        cols.appendChild(side);
        body.appendChild(cols);

        const strip = tvEl('div', 'dex-strip');
        const flow = tvEl('ol', 'dev-flow');
        device.flow.forEach(step => flow.appendChild(tvEl('li', 'dev-flow-step', step[lang])));
        strip.appendChild(flow);
        if (device.pixels && device.pixels.flow) strip.appendChild(devDecor(device.pixels.flow, 'dex-pixel'));
        body.appendChild(strip);
        return body;
    }

    function paintDex(win, device, lang) {
        const flat = [];
        device.groups.forEach(group => group.codes.forEach(code => flat.push({ code, group })));
        const pick = flat[devState.tile] || flat[0];
        pressOnly(win, 'tile', devState.tile);
        const card = win.querySelector('.dex-card');
        card.setAttribute('data-dex-code', pick.code);
        const art = card.querySelector('.dex-card-art');
        if (art.getAttribute('src') !== device.art[pick.code].card) art.src = device.art[pick.code].card;
        art.alt = `${pick.code} · ${pick.group.name[lang]}`;
        card.querySelector('.dex-card-group').textContent = pick.group.name[lang];
        const filled = (device.cards && device.cards[pick.code]) || {};
        const dl = card.querySelector('.dex-card-fields');
        dl.innerHTML = '';
        device.fields.filter(field => filled[field.key] && filled[field.key][lang]).forEach(field => {
            const row = tvEl('div', 'dex-field');
            row.setAttribute('data-field', field.key);
            row.appendChild(tvEl('dt', null, field.label[lang]));
            row.appendChild(tvEl('dd', null, filled[field.key][lang]));
            dl.appendChild(row);
        });
        dl.hidden = !dl.children.length;
    }

    // -- combat (Game of Thrones): 2-layer flow + fixed tuning end block; detail + "why" block beside the screenshots
    function buildCombat(device, lang, game) {
        const body = tvEl('div', 'dev-body');
        const flow = tvEl('ol', 'combat-flow');
        flow.setAttribute('aria-label', DEV_TEXT.layers[lang]);
        device.layers.forEach((layer, i) => {
            const li = tvEl('li', 'combat-step');
            const btn = devButton('combat-node', 'layer', i);
            btn.appendChild(tvEl('span', 'tv-step-num', String(i + 1)));
            btn.appendChild(tvEl('span', 'combat-node-name', layer.name[lang]));
            li.appendChild(btn);
            flow.appendChild(li);
        });
        const end = tvEl('li', 'combat-step is-end'); // not a button: the fixed last step
        end.appendChild(tvEl('span', 'combat-end', device.end[lang]));
        flow.appendChild(end);
        body.appendChild(flow);

        const cols = tvEl('div', 'dev-cols combat-cols');
        const left = tvEl('div', 'dev-main');
        // every layer's panel sits in the same grid cell, so the box keeps one height whichever layer is shown
        const detail = tvEl('div', 'combat-detail');
        detail.setAttribute('aria-live', 'polite');
        device.layers.forEach((layer, i) => {
            const panel = tvEl('div', 'combat-panel');
            panel.setAttribute('data-dev-i', i);
            panel.appendChild(tvEl('h4', 'dev-card-title', layer.name[lang]));
            const dl = tvEl('dl', 'dev-pairs');
            layer.lines.forEach(line => { // only the lines this layer has
                const row = tvEl('div', 'dev-pair');
                row.appendChild(tvEl('dt', null, DEV_TEXT[line.key][lang]));
                row.appendChild(tvEl('dd', null, line.text[lang]));
                dl.appendChild(row);
            });
            panel.appendChild(dl);
            detail.appendChild(panel);
        });
        left.appendChild(detail);
        if (game.tradeoff && game.tradeoff[lang]) {
            const why = tvEl('div', 'combat-why');
            why.appendChild(tvEl('h4', 'dev-card-title', device.whyTitle[lang]));
            why.appendChild(tvEl('p', 'combat-why-text', game.tradeoff[lang]));
            left.appendChild(why);
        }
        cols.appendChild(left);
        cols.appendChild(devShots(device.shots, device.shotsNote, lang));
        body.appendChild(cols);
        return body;
    }

    function paintCombat(win, device, lang, game) {
        const current = device.layers[devState.layer] ? devState.layer : 0;
        pressOnly(win, 'layer', current);
        win.querySelectorAll('.combat-panel').forEach(panel => {
            const on = Number(panel.getAttribute('data-dev-i')) === current;
            panel.classList.toggle('is-on', on);
            panel.setAttribute('aria-hidden', String(!on));
        });
        paintShots(win, device.shots, game.title[lang], lang);
    }

    // -- scroll (Revelation): the narrative kit as pixel files on a scroll, screenshots beside it
    function buildScroll(device, lang, game) {
        const body = tvEl('div', 'dev-body');
        const cols = tvEl('div', 'dev-cols');
        const scroll = tvEl('div', 'scroll-paper');
        scroll.appendChild(tvEl('h4', 'dev-label', device.kitTitle[lang]));
        const files = tvEl('ul', 'kit-files');
        const tools = (game.technologies && game.technologies[lang]) || [];
        ((game.designed && game.designed[lang]) || []).forEach(item => {
            const file = tvEl('li', 'kit-file');
            file.appendChild(tvEl('strong', 'kit-file-title', item.t));
            if (item.d) file.appendChild(tvEl('p', 'kit-file-note', item.d));
            // tags only for tools this item's own note names
            const used = tools.filter(tool => item.d && item.d.toLowerCase().includes(tool.toLowerCase()));
            if (used.length) {
                const tags = tvEl('span', 'kit-file-tags');
                used.forEach(tool => tags.appendChild(tvEl('span', 'tv-tag is-tool', tool)));
                file.appendChild(tags);
            }
            files.appendChild(file);
        });
        scroll.appendChild(files);
        cols.appendChild(scroll);
        cols.appendChild(devShots(device.shots, device.shotsNote, lang));
        body.appendChild(cols);
        return body;
    }

    function paintScroll(win, device, lang, game) {
        paintShots(win, device.shots, game.title[lang], lang);
    }

    // Lookup tables: device type -> builder / painter; data-dev-act -> devState field
    const DEVICES = {
        dex: { build: buildDex, paint: paintDex },
        combat: { build: buildCombat, paint: paintCombat },
        scroll: { build: buildScroll, paint: paintScroll }
    };
    const DEV_ACTIONS = {
        tile: { key: 'tile' },
        layer: { key: 'layer' },
        shot: { key: 'shot' }
    };

    function deviceKind(game) {
        if (game.tv && game.tv.channels && game.tv.channels.length) return 'tv';
        if (game.device && DEVICES[game.device.type]) return game.device.type;
        return null;
    }

    function devDispatch(event) {
        const win = event.currentTarget;
        const target = event.target.closest('[data-dev-act]');
        if (!target || !win.contains(target)) return;
        const action = DEV_ACTIONS[target.getAttribute('data-dev-act')];
        const entry = gameData[devState.gameId];
        if (!action || !entry || !entry.device) return;
        const index = Number(target.getAttribute('data-dev-i'));
        if (!Number.isInteger(index)) return;
        devState[action.key] = index;
        DEVICES[entry.device.type].paint(win, entry.device, devLang(), entry);
    }

    // The one layout path for every device kind (tv included)
    function renderDevice(game, lang) {
        const main = document.querySelector('.game-detail-main');
        const left = document.querySelector('.game-detail-left');
        if (!main) return;
        const info = main.querySelector('.game-detail-info');
        main.querySelectorAll('.tv-window, .tv-how, .dev-window').forEach(node => node.remove());
        const old = document.getElementById('section-figure');
        if (old) old.remove();
        main.classList.remove('has-tv');
        const kind = deviceKind(game);
        main.classList.toggle('has-device', !!kind);
        if (left) left.hidden = !!kind;
        if (!kind) return;
        if (kind === 'tv') {
            renderTv(game, lang, main, info);
            return;
        }
        const device = game.device;
        if (devState.gameId !== currentGameId) {
            devState.gameId = currentGameId;
            devState.tile = 0;
            devState.layer = 0;
            devState.shot = 0;
        }
        const win = tvEl('div', `dev-window is-${device.type}`);
        win.setAttribute('data-win', device.win);
        win.setAttribute('data-dev-type', device.type);
        win.appendChild(DEVICES[device.type].build(device, lang, game));
        win.addEventListener('click', devDispatch);
        main.insertBefore(win, info);
        DEVICES[device.type].paint(win, device, lang, game);

        // the entry's own still moves into the readme, at the top of its second column (above "What I Designed"):
        // measured at 1400px this leaves the two readme columns closer in height than above the fact tiles
        if (device.figure && info) {
            const fig = tvEl('div', 'game-info-section dev-figure');
            fig.id = 'section-figure';
            const img = tvEl('img');
            img.src = device.figure;
            img.alt = game.title[lang];
            fig.appendChild(img);
            info.insertBefore(fig, document.getElementById('section-features'));
        }
    }

    // Function to load game details
    function loadGameDetails(gameId, lang) {
        const game = gameData[gameId];
        
        if (!game) {
            // Handle case where game is not found
            document.getElementById('game-title').textContent = lang === 'en' ? 'Game Not Found' : '找不到游戏';
            document.getElementById('game-description').textContent = lang === 'en' ? 
                'Sorry, the requested game could not be found.' : 
                '抱歉，找不到请求的游戏。';
            return;
        }
        
        // Set page title and share metadata (the gameData entry is the source of truth)
        document.title = `${game.title[lang]} · Violet Guo`;
        updateShareMeta(game, lang);
        
        // Update game details
        document.getElementById('game-title').textContent = game.title[lang];
        document.getElementById('game-category').textContent = game.category[lang];
        document.getElementById('game-image').src = game.image;
        document.getElementById('game-image').alt = game.title[lang];
        renderDescription(game.description[lang], lang);
        
        // Update role if it exists
        if (game.role && game.role[lang]) {
            document.getElementById('role-value').textContent = game.role[lang];
        }

        // At-a-glance fact tiles: only shown when the game provides them. Role and Worked with already lead the
        // at-a-glance block ("My role"), so the tiles keep the rest (studio, dates) instead of repeating them
        const factsSection = document.getElementById('section-facts');
        const factsGrid = document.getElementById('game-facts');
        if (factsSection && factsGrid) {
            factsGrid.innerHTML = '';
            const roleLine = glanceRole(game, lang);
            const tiles = (game.facts || []).filter(fact => !(roleLine && ROLE_FACTS.includes(fact.label.en)));
            if (tiles.length) {
                tiles.forEach(fact => {
                    const tile = document.createElement('div');
                    tile.className = 'fact-tile';
                    const label = document.createElement('span');
                    label.className = 'fact-label';
                    label.textContent = fact.label[lang];
                    const value = document.createElement('span');
                    value.className = 'fact-value';
                    value.textContent = fact.value[lang];
                    tile.appendChild(label);
                    tile.appendChild(value);
                    factsGrid.appendChild(tile);
                });
                factsSection.style.display = '';
            } else {
                factsSection.style.display = 'none';
            }
        }

        renderGlance(game, lang);
        renderDevice(game, lang);

        // Optional case-study sections: only shown when the game provides them
        [
            { data: game.team, sectionId: 'section-team', textId: 'game-team' },
            { data: game.challenge, sectionId: 'section-challenge', textId: 'game-challenge' }
        ].forEach(({ data, sectionId, textId }) => {
            const section = document.getElementById(sectionId);
            if (!section) return;
            if (data && data[lang]) {
                document.getElementById(textId).textContent = data[lang];
                section.style.display = '';
            } else {
                section.style.display = 'none';
            }
        });

        // "What I Designed" list — falls back to the legacy features list.
        // Items are either strings or { t: 'short title', d: 'short note' } pairs.
        const featuresList = document.getElementById('game-features');
        featuresList.innerHTML = '';
        const designedItems = (game.designed && game.designed[lang]) || (game.features && game.features[lang]) || [];
        const featuresSection = document.getElementById('section-features');
        if (featuresSection) featuresSection.style.display = designedItems.length ? '' : 'none';
        designedItems.forEach(feature => {
            const li = document.createElement('li');
            if (typeof feature === 'object' && feature.t) {
                const strong = document.createElement('strong');
                strong.textContent = feature.t;
                li.appendChild(strong);
                if (feature.d) {
                    li.appendChild(document.createTextNode(' — ' + feature.d));
                }
            } else {
                li.textContent = feature;
            }
            featuresList.appendChild(li);
        });
        
        // Update technologies
        const techContainer = document.getElementById('game-technologies');
        techContainer.innerHTML = '';
        game.technologies[lang].forEach(tech => {
            const techTag = document.createElement('span');
            techTag.className = 'tech-tag pixel-border';
            techTag.textContent = tech;
            techContainer.appendChild(techTag);
        });
        
        // Update links (hide the whole section when a game has none)
        const linksContainer = document.getElementById('game-links');
        linksContainer.innerHTML = '';
        const linksSection = linksContainer.closest('.game-info-section');
        if (linksSection) {
            linksSection.style.display = (game.links && game.links.length) ? '' : 'none';
        }
        (game.links || []).forEach(link => {
            const linkElement = document.createElement('a');
            linkElement.className = 'game-link pixel-btn';
            if (link.url.startsWith('systems/')) {
                linkElement.href = `systems/?lang=${lang}`;
            } else {
                linkElement.href = link.url;
                linkElement.target = '_blank';
                linkElement.rel = 'noopener noreferrer';
            }
            
            const icon = document.createElement('i');
            icon.className = link.icon;
            linkElement.appendChild(icon);
            
            const linkText = document.createTextNode(' ' + link.text[lang]);
            linkElement.appendChild(linkText);
            
            linksContainer.appendChild(linkElement);
        });
        
        // Update gallery: only show images beyond the main preview
        const galleryContainer = document.getElementById('game-gallery');
        const extraImages = deviceKind(game) ? [] : (game.gallery || []).filter(src => src !== game.image);
        if (extraImages.length > 0) {
            galleryContainer.style.display = 'block';
            const galleryImages = galleryContainer.querySelector('.gallery-images');
            galleryImages.innerHTML = '';

            extraImages.forEach((imageSrc, index) => {
                const imageContainer = document.createElement('div');
                imageContainer.className = 'gallery-item';
                
                const img = document.createElement('img');
                // Only the first gallery image loads up front; the rest wait until they are near the viewport
                if (index > 0) {
                    img.loading = 'lazy';
                    img.decoding = 'async';
                }
                img.src = imageSrc;
                img.alt = `${game.title[lang]} Gallery Image`;
                img.className = 'gallery-image';
                
                imageContainer.appendChild(img);
                galleryImages.appendChild(imageContainer);
            });
        } else {
            galleryContainer.style.display = 'none';
        }
    }

    // Define game order for navigation
    const gameOrder = [
        'dramai-ai',
        'life-portal',
        'got-winter-is-coming',
        'petch',
        'revelation',
        'quoted-out',
        'ai-adoption',
        'party-paidui',
        'back-home',
        'dorm-unpacking',
        'zombie-juice',
        'beneath-ruins',
        'wallet-war',
        'princess-lianan',
        'above-fountain',
        'silent-majority'
    ];

    // Function to get next game ID
    function getNextGameId(currentId) {
        const currentIndex = gameOrder.indexOf(currentId);
        if (currentIndex === -1 || currentIndex === gameOrder.length - 1) {
            return gameOrder[0]; // Return to first game if current is last or not found
        }
        return gameOrder[currentIndex + 1];
    }

    // Get game ID from URL parameter
    const currentGameId = getUrlParameter('id');
    const currentLang = getCurrentLanguage();
    
    // Load game details
    if (currentGameId) {
        loadGameDetails(currentGameId, currentLang);
        
        // Set up next button functionality
        const nextBtn = document.getElementById('nextGameBtn');
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                const nextGameId = getNextGameId(currentGameId);
                window.location.href = `game-detail.html?id=${nextGameId}`;
            });
        }
    } else {
        // Redirect to games page if no ID is provided
        window.location.href = 'index.html#games';
    }
});

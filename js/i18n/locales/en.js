// English — HTML 키(data-i18n)와 스크립트 문구를 모두 둔다.
// 알 문구는 게임 Localization 테이블의 eng 컬럼 기준.

export default {
  'meta.title': 'Terradino · Sohyeon Kang, Unity Client Developer',

  'profile.name': 'Sohyeon Kang',
  'profile.role': 'Unity Client Developer',
  'nav.label': 'External links',
  'nav.blog': 'Tech Blog (KR)',

  'intro.eyebrow': 'Solo project · Game design · Art · Programming',
  'intro.title': 'Terradino <span class="project-title__en">Raise a Baby Dino</span>',
  'intro.lead': 'Inside a small glass, a forgotten life breathes again.',
  'intro.body':
    'A mobile idle raising sim where you hatch a dinosaur egg and raise it in a tiny terrarium that fits in your hand. Build affection through care, conversation and decorating, and your dinosaur grows from hatchling to juvenile to adult.',
  'intro.playAlt': 'Gameplay: interacting with Noa inside the terrarium',
  'intro.playCaption': 'In-game play',

  'info.role': 'Role',
  'info.roleValue': 'Solo developer <span class="info-table__sub">(design · art · programming)</span>',
  'info.period': 'Period',
  'info.periodValue': 'Oct 2025 – present',
  'info.engine': 'Engine · Language',
  'info.platform': 'Platform',
  'info.platformValue': 'Android <span class="info-table__sub">(Google Play · iOS planned)</span>',

  'log.01': 'Research Log 01',
  'log.02': 'Research Log 02',
  'log.03': 'Research Log 03',
  'log.04': 'Research Log 04',
  'log.05': 'Research Log 05',
  'log.06': 'Research Log 06',

  'badge.problem': 'Problem',
  'badge.solution': 'Solution',

  'results.title': 'Key Results',
  'results.di.title': 'Direct control over manager lifetimes',
  'results.di.desc': 'Separated global and per-scene systems with VContainer parent–child scopes.',
  'results.ads.key': 'Abstraction',
  'results.ads.title': 'Ad SDK abstraction',
  'results.ads.desc': 'Wrapped the ad SDK in IAdService, so switching SDKs only means changing the registration.',
  'results.auto.title': 'Asset pipeline automation',
  'results.auto.desc': 'Automated part setup and data conversion, cutting repetitive work by over 90%.',

  'arch.title': 'Architecture',
  'arch.scope.title': 'VContainer Parent–Child Scopes',
  'arch.scope.problem':
    'On scene transitions, singletons initialized out of order and the data manager hit null references. Initializing everything early in the Init scene fixed that, but managers used by only one scene then stayed in memory.',
  'arch.scope.solution':
    "Global systems are registered in the root ProjectLifetimeScope, and scene-only systems in each scene's child scope. Scene-only managers are now created and released together with their scene.",
  'arch.scope.root': 'ProjectLifetimeScope · global (parent)',
  'arch.scope.init': 'InitSceneScope · child',
  'arch.scope.play': 'PlaySceneScope · child',
  'arch.scope.more6': '+6 more',
  'arch.scope.more11': '+11 more',
  'arch.scope.link': 'Blog (KR): Applying DI →',

  'arch.ads.title': 'Ad SDK Abstraction · IAdService',
  'arch.ads.problem':
    'In a previous project, moving from AdMob to Unity Ads meant fixing ad code scattered across the codebase, because everything referenced the ad singleton directly.',
  'arch.ads.solution':
    'I abstracted the ad SDK behind an IAdService interface registered in the container. Changing ad platforms leaves the calling code untouched; only the registration changes.',

  'arch.bus.title': 'Generic IEventBus',
  'arch.bus.problem':
    'The achievement system in a previous project used an object-based event bus. Here, achievements such as egg taps fire far more often, so GC spikes from boxing and unboxing were a concern.',
  'arch.bus.solution': 'Switched to a generic IEventBus so value-type events are delivered without boxing.',
  'arch.bus.link': 'Blog (KR): Applying the Event Bus →',

  'ui.title': 'Resources · UI',
  'ui.addr.title': 'Resource Management with Addressables',
  'ui.addr.body': 'As a learning exercise, I set up Addressables to manage prefabs and table data for each growth stage.',
  'ui.module.title': 'UI Modularization',
  'ui.module.body':
    'The shared slide-up popup animation lives in an abstract class, while individual features such as refreshing the shop receipt or switching category tabs are separate classes. The shared animation is reused across popups.',

  'tools.title': 'Automation Tools',
  'tools.sheet.title': 'Spreadsheet → ScriptableObject',
  'tools.sheet.problem':
    'In a previous project, every added or changed data field meant editing the parsing code by hand, so maintenance grew with each new field.',
  'tools.sheet.solution':
    'I built a tool that converts Google Sheets into ScriptableObjects with C# Reflection. New fields need no parser changes, and a single menu command refreshes every table.',
  'tools.sheet.parse': 'Reflection parsing',
  'tools.sheet.link': 'Blog (KR): Spreadsheet conversion tool →',

  'tools.sprite.title': 'Dino Parts Sprite Tool',
  'tools.sprite.problem':
    'Setting up hundreds of dinosaur parts by hand led to occasional mistakes in bone data and naming, and took a long time.',
  'tools.sprite.solution':
    'I automated import settings, naming-based organization and Sprite Library assignment with an editor tool. For color variants of the same part, one button copies the rigging data (bone names, positions, rotations), cutting repetitive work by over 90%.',
  'tools.sprite.naming': 'Noa1_1_Front_Arm_L.png · Dino+Color_Growth_View_Part',
  'tools.sprite.alt': 'The Sprite Tool window, and the same rigging copied to three color variants with one click',
  'tools.sprite.caption': '“Copy rigging to matching parts” · bone data copied to every color variant at once',

  'talk.title': 'Dialogue System · Localization',
  'talk.gpt.title': 'Dialogue with the ChatGPT API',
  'talk.gpt.body':
    'Instead of fixed choices, the dinosaur reacts in real time to whatever the player types. Replies are short words shown in “Dino-speak”, with letters swapped for symbols, and each dinosaur has its own personality prompt.',
  'talk.gpt.cost': 'Conversations use chat tickets to keep token costs under control.',
  'talk.gpt.try': 'Try clicking Noa in the terrarium.',
  'talk.loc.title': 'Localization for a Global Release',
  'talk.loc.body':
    'All in-game text is organized in a localizationId table covering Korean, English and Japanese. The Translator finds each sentence by key and fills in its arguments, and handles Korean particles (이/가 and others) separately.',

  'docs.title': 'Documentation',
  'docs.body':
    'Even as a solo developer, I kept team-level discipline by writing and maintaining a game design document and a technical standards guide.',
  'docs.plan.title': 'From the Design Document',
  'docs.plan.states': 'Dinosaur AI state structure',
  'docs.plan.statesAlt': 'Design document excerpt: dinosaur AI states (Idle, Hungry, Sick, Walk, Happy, Playful) and their priorities',
  'docs.plan.screen': 'Main screen layout',
  'docs.plan.screenAlt': 'Design document excerpt: main screen mockup and layout notes',
  'docs.tech.title': 'From the Technical Standards Guide',
  'docs.tech.naming': 'Asset naming · import rules',
  'docs.tech.namingAlt': 'Technical guide excerpt: naming rules and import settings for dinosaur part assets',
  'docs.tech.data': 'Data management workflow',
  'docs.tech.dataAlt': 'Technical guide excerpt: spreadsheet data management workflow',
  'docs.note': 'The documents are in Korean. Click an image to see it full size.',

  'footer.notion': 'Notion Portfolio (KR)',
  'footer.reset': 'Back to the egg',

  'egg.code': 'TERRA PROJECT · SPECIMEN CODE NOA',
  'egg.tapLabel': 'Tap the egg',
  'egg.messages': [
    'A tiny heartbeat is echoing from within...',
    "It's trying to come out toward the light.",
    'The shell is starting to tremble...',
    "It feels like you'll meet them very soon!",
  ],
  'egg.hint': (remaining) => `Tap the egg · ${remaining} ${remaining === 1 ? 'tap' : 'taps'} left`,
  'egg.hatchedTitle': 'Noa has opened its eyes.',
  'egg.hatchedHint': 'Released to the Terrarium.',

  'noa.talkLabel': 'Talk to Noa',
  'noa.hint': 'Try clicking Noa!',
  'noa.thinking': 'Thinking',
};

/* Witchblade · помощник по «Балагану безумия» (Тёмный карнавал, акт II).
   Данные собраны из открытых гайдов по файлам игры (battlepass.ru, teamsmurf.com, cybersport.ru, cyber.sports.ru)
   и из игры; тексты наши. Тир-лист — ранняя оценка редакции, будет обновляться. */
(function(){
const H=[ // [имя, short, атрибут, бесплатно?, роль, заметка, тир соло, тир пати, винрейт %, забегов, главный скилл билда]
 ['Largo','largo','str',0,'Поддержка, танк','Один из сильнейших и меньше всех умирает за забег. Держит пати живой — отличная первая покупка за шестерёнки.','A','A',39.0,2409,'Croak of Genius'],
 ['Legion Commander','legion_commander','str',1,'Танк, боссы','Лучшая из бесплатных: лечит союзников, ульта в режиме усиливает всю команду. Сильнее всего на сложных уровнях.','S','S',39.8,13999,'Gladiators, Unite!'],
 ['Venomancer','venomancer','uni',0,'Зачистка, поддержка','Яд и варды сами чистят волны, мало умирает. Один из самых недооценённых героев режима.','B','B',33.3,4300,'Noxious Plague'],
 ['Muerta','muerta','int',0,'Урон','Самый частый совет на первые 100 шестерёнок. Стабильный урон с руки, хорошо масштабируется.','B','B',30.6,6803,'Gunslinger'],
 ['Timbersaw','shredder','str',1,'Танк, зачистка','Крепкий фронт и меньше всех смертей среди бесплатных. Главное — хватило бы маны: бери примочки на Chakram.','A','A',36.2,7739,'Chakram'],
 ['Gyrocopter','gyrocopter','agi',1,'Урон, зачистка','Самый популярный герой режима. Flak Cannon чистит любые пачки, но сам по себе хрупкий — нужен танк рядом.','B','B',32.8,11405,'Flak Cannon'],
 ['Sniper','sniper','agi',0,'Урон с дистанции','Самый пикаемый платный герой. Стреляет из-за спин, к концу забега машина урона.','B','B',31.9,15597,'Take Aim'],
 ['Hoodwink','hoodwink','agi',1,'Урон по капитанам','Мало умирает и наносит много урона при хороших сувенирах. Сильна на дистанции.','B','B',34.2,8330,'Acorn Shot'],
 ['Dark Seer','dark_seer','int',1,'Поддержка, танк','Собирает крипов в кучу и баффает команду. В пати полезнее, чем в соло.','A','A',36.4,5407,'Ion Shell'],
 ['Lina','lina','int',1,'Урон по боссам','Второй по популярности герой. Хороший урон, но хрупкая — играй от Fiery Soul.','B','B',32.2,14259,'Fiery Soul'],
 ['Kunkka','kunkka','str',1,'Танк, зачистка','Контроль толпы через Ghostship и Torrent, неплохо держит урон.','B','B',33.8,9769,'Ghostship'],
 ['Mirana','mirana','agi',0,'Урон, контроль','Неплохой винрейт, но мало данных. Играют через Solar Flare.','B','B',36.6,2648,'Solar Flare'],
 ['Axe','axe','str',0,'Танк','Около среднего: хорошо агрит толпу, но урона мало.','B','B',31.4,9237,'Counter Helix'],
 ['Troll Warlord','troll_warlord','agi',0,'Урон, танк','Слабейший из старых: после нерфа Аганима топоры без перезарядки больше не крутятся.','C','C',32.2,11977,'Fervor'],
 ['Marci','marci','uni',0,'Ближний урон','Хороший урон по одиночным целям, с толпами хуже.','A','A',39.3,2482,'Unleash'],
 ['Snapfire','snapfire','uni',0,'Урон по площади','Внизу по статистике до тихого патча. Теперь Lil’ Shredder и Mortimer Kisses сильнее: качай первым Scatterblast, бери сувенир Spread Shooter.','C','C',33.7,5571,'Lil’ Shredder'],
 ['Crystal Maiden','crystal_maiden','int',1,'Мана, урон','Слабейшая из старых бесплатных. Если нужна бесплатная — лучше Legion Commander, Hoodwink или Timbersaw.','C','C',33.1,6047,'Freezing Field'],
 ['Kez','kez','agi',0,'Ближний урон','Сложный и пока слабый: на высоких сложностях держится через Falcon Rush.','C','C',35.7,2443,'Falcon Rush'],
 ['Techies','techies','uni',0,'Урон по площади','Ниже среднего по силе — только если очень хочется.','C','C',34.8,1972,'Proximity Mines'],
 ['Void Spirit','void_spirit','uni',0,'Мобильный урон','Ниже среднего. Шестерёнки лучше потратить на другого.','C','C',34.1,3644,'Astral Step'],
 ['Bex & Bogg','bex','int',1,'Поддержка, контроль','Бесплатный, вышел 10 декабря. Пока чуть ниже среднего: героя ещё осваивают.','C','C',33.8,4965,''],
 ['Windranger','windrunner','uni',0,'Урон','Выше среднего по силе — хороший выбор из новой десятки.','B','B',36.1,5658,''],
 ['Oracle','oracle','int',0,'Поддержка, хил','Лучший из новой десятки (ярус A). Берут редко, а зря.','A','A',42.7,1463,''],
 ['Mars','mars','str',0,'Танк, контроль','Крепкий фронт, около среднего по силе.','B','B',31.7,7049,''],
 ['Keeper of the Light','keeper_of_the_light','int',0,'Поддержка, мана','Около среднего: даёт пати ману и урон по площади.','B','B',36.1,2116,''],
 ['Arc Warden','arc_warden','uni',0,'Урон','Чуть ниже среднего, но по винрейту за сутки неплох.','C','C',38.0,2205,''],
 ['Dazzle','dazzle','uni',0,'Поддержка, хил','Новый, пока ниже среднего.','C','C',32.6,2772,''],
 ['Dawnbreaker','dawnbreaker','str',0,'Танк, урон','Около среднего: крепкая и лечит пати.','B','B',33.8,3664,''],
 ['Ursa','ursa','agi',0,'Урон по боссам','Пока один из худших. 14 декабря усилили Fury Swipes — посмотрим, поможет ли.','D','D',30.1,3514,''],
 ['Invoker','invoker','int',0,'Урон','Сейчас один из худших в режиме: сложный, а сувениры не спасают.','D','D',31.7,7406,''],
 ['Spirit Breaker','spirit_breaker','str',0,'Инициатор','Худший в режиме (~25% побед). Не советуем.','D','D',25.6,4602,'']
];
const SOUV={ // личные сувениры героя: [название, что делает]
 'Crystal Maiden':[['Arctic Coat','Freezing Field с 1-го уровня, +1 уровень, поле можно двигать'],['Frosty Locket','Crystal Nova на всю карту, союзники внутри получают барьер'],['Chilling Cane','Режим: заклинания дороже по мане, но бьют сильнее. В тихом патче ослаблен']],
 'Gyrocopter':[['Wingman’s Badge','Call Down с 1-го уровня, с напарниками'],['Aviator’s Radio','Попадания Homing Missile вызывают мини-Call Down'],['Rocket Rig / Napalm Array','Barrage работает как турель']],
 'Dark Seer':[['Pocket Mirror','Wall of Replica с 1-го уровня'],['Damathryx’ Belt','Под Surge союзники лечатся от пройденной дистанции'],['Ishkafel’s Kaleidoscope','Сильный контроль через Ion Shell']],
 'Kunkka':[['Captain’s Wheel','Ghostship с 1-го уровня, на месте крушения бьёт Torrent'],['Claddish Cutlass','2 заряда Tidebringer, каждый задетый враг даёт скорость и урон'],['Tiny Boat','Мини-корабли из Torrent']],
 'Lina':[['Dragon Wings','Lina летит вместе с Dragon Slave, неуязвима в полёте'],['Brightest Core','Light Strike Array выпускает ещё 5 огненных шаров'],['Splintered Bolt','Laguna Blade с 1-го уровня']],
 'Legion Commander':[['Commander’s Warhorn','Ульта с 1-го уровня + 3 неуязвимых солдата'],['Bronze Legion Emblem','Каждые 3 с мини-Overwhelming Odds по врагу в радиусе'],['Stonehall Gauntlet','Для боссов']],
 'Timbersaw':[['Barbed Plate','Каждые 10 зарядов Reactive Armor — летающий мини-чакрам'],['Lifeline Chain','Цепь с барьером на союзника'],['Warped Saw','Усиленная пила']],
 'Hoodwink':[['Squirrel Scope','Sharpshooter с 1-го уровня'],['Bandit’s Net','Bushwhack растит дерево, оно взрывается'],['Conifer Caltrops','Scurry сажает деревья, они стреляют Acorn Shot']],
 'Axe':[['Bloody Banner','Berserker’s Call вокруг Акса 7 с, броня за каждого'],['Executioner’s Whetstone','Каждый крип от Culling Blade усиливает удар по капитану/боссу'],['Bloody Stew','Лечение Battle Hunger лечит и союзников рядом']],
 'Largo':[['Bottomless Gullet','Добил Catchy Lick — вечная сила и барьер'],['Frogling Flippers','Frogstomp бьёт сильнее от силы']],
 'Sniper':[['Drum Magazine','Во время Take Aim каждая атака разгоняет скорость атаки'],['Flak Bombs','Убитые под Shrapnel взрываются и станят']],
 'Mars':[['Colosseum','Двойная арена с копьями'],['Boomstick','Spear of Mars взрывается в конце и отбрасывает']],
 'Muerta':[['Deadeye Flintlocks','Выстрелы рикошетят как Dead Shot (нужен выученный Dead Shot)']],
 'Snapfire':[['Autocannon','Во время ульты сам стреляет Scatterblast'],['Dragon Shells','2 заряда Scatterblast, враги горят в магме'],['Spread Shooter','Атаки Lil’ Shredder бьют ещё по 2 целям'],['Sugarsnaps','Только с ним Firesnap Cookie лечит — сама печенька не лечит']],
 'Techies':[['Cluster Charge','Sticky Bomb выпускает ещё 2 бомбы'],['Bombastic Ordnance','Мины с 1-го уровня и прыжок к ним'],['Spare Coil','Взрыв Reactive Tazer шире, заряд бьёт врагов рядом раз в секунду (переделан в тихом патче)']],
 'Invoker':[['Buluphont’s Aureal Halo','Deafening Blast во все стороны'],['Gaster’s Focusing Lens','Alacrity дольше, атаки союзников пускают огненные шары']],
 'Keeper of the Light':[['Celestial Saddle','Illuminate накладывает Solar Bind']],
 'Oracle':[['Fatespinner’s Threads','Урон, отменённый Fate’s Edict, отражается'],['Flameweaver’s Spark','Каждый скилл дополнительно кастует Purifying Flames']],
 'Dazzle':[['Dezun Charm','Shadow Wave вешает физический барьер'],['Gravedigger’s Cloak','Под Shallow Grave лечишься за каждого убитого крипа']],
 'Arc Warden':[['Attunement Core','Двойник без штрафов и на 6 с дольше'],['Double Bubble','2 заряда Magnetic Field, бонусы складываются']],
 'Kez':[['Adept’s Talon','Парирование любого урона, 50% вампиризма с парирований'],['Shadowhawk’s Charm','Дольше невидимость и больше сброс перезарядки (усилен в тихом патче)']],
 'Spirit Breaker':[['Frenzied Whistle','Charge сам перезапускается на дальнего врага, до 2 раз'],['Heavy Dice','Шанс повторного баша по той же цели']],
 'Troll Warlord':[['Berserker’s Kit','Whirling Axes всегда с эффектами Berserker’s Rage']],
 'Ursa':[['Bear Scout’s Sash','Fury Swipes призывает 3 неуязвимых медведей'],['Dirty Claws','Earthshock вешает заряды Fury Swipes']],
 'Void Spirit':[['Dimensional Blade','Astral Step с 1-го уровня + длинный клив'],['Aether Echoes','Телепорты оставляют стягивающих двойников']],
 'Windranger':[['Behemoth’s Sinew','Каждый крип от Powershot навсегда усиливает его'],['Bladed Fletchettes','Windrun становится аурой для союзников']]
};
// ── Билды: [скилл, стиль, доля %, разница винрейта п.п. (null = мало данных/нет), стартовый сувенир, [предметы], обувь, заметка]
// Данные: battlepass.ru (сложность «Шут», ~14,5 тыс. забегов, 5 дек). Разница — к среднему винрейту героя.
const BUILDS={
 'Largo':[['Island Elixir','Поддержка',18,1.1,'Stomping Metronome',['Aghanim’s Scepter','Kaya and Sange','Ristul’s Devotion'],'Guardian Greaves','Хил команды — самый высокий винрейт у Ларго.'],['Frogstomp','Танк',21,0.7,'Stomping Metronome',['Aghanim’s Scepter','Kaya and Sange','Shiva’s Guard','Havoc Hammer'],'Guardian Greaves','Танк в гуще: Havoc Hammer стягивает пачки под стомп.'],['Croak of Genius','Маг',21,0.2,'Stomping Metronome',['Aghanim’s Scepter','Kaya and Sange','Bloodstone','Timeless Relic'],'Guardian Greaves','Swan Song Score вторым сувениром — враги взрываются.'],['Bullbelly Blitz','Танк',20,-0.9,'Stomping Metronome',['Aghanim’s Scepter','Kaya and Sange','Ristul’s Devotion'],'Guardian Greaves','Рабочий, но слабее остальных.']],
 'Legion Commander':[['Gladiators, Unite!','Танк',41,2.8,'Commander’s Warhorn',[],'','Лучший билд героя: ульта с 1-го уровня и неуязвимые солдаты.'],['Moment of Courage','Физ',25,0,'',[],'','Контратаки с вампиризмом.'],['Overwhelming Odds','Маг',19,0,'Bronze Legion Emblem',[],'','Мини-Odds каждые 3 с — чистка пачек.'],['Press The Attack','Поддержка',15,0,'',[],'','Хил и скорость атаки союзникам.']],
 'Venomancer':[['Snakekiss','Поддержка',23,1.9,'Serpent Locket',['Octarine Core','Aghanim’s Scepter','Bloodstone'],'Boots of Bearing','Лучший по винрейту: баффает атаки союзников.'],['Noxious Plague','Маг',34,0.5,'Spiteblood Gland',['Aghanim’s Scepter','Octarine Core','Bloodstone'],'Boots of Bearing','Самый популярный, ульта с 1-го уровня.'],['Venomous Gale','Маг',17,0.3,'Miasma Fang',['Aghanim’s Scepter','Octarine Core','Bloodstone'],'Boots of Bearing','Ядовитые кольца со смертей режут маг. защиту.'],['Plague Ward','Маг',26,-2.7,'Nesting Urn',['Octarine Core','Aghanim’s Scepter','Bloodstone'],'Boots of Bearing','Слабейший: варды проще ломаются на высоких сложностях.']],
 'Muerta':[['Gunslinger','Физ',39,1.5,'Veilwalker’s Shroud',['Daedalus','Hydra’s Breath','Mjollnir','Parasma'],'Power Treads','Мета: двойные выстрелы, урон с руки.'],['Pierce the Veil','Маг',33,0.9,'Veilwalker’s Shroud',['Daedalus','Mjollnir','Hydra’s Breath','Parasma'],'Power Treads','Атаки становятся магическими, Shroud продлевает ульту за убийства.'],['Dead Shot','Физ',14,-0.9,'Deadeye Flintlocks',['Mjollnir','Daedalus','Aghanim’s Scepter'],'Power Treads','Рикошеты по толпе. Flintlocks требуют выученный Dead Shot.'],['The Calling','Маг',14,-4.4,'Revenant Charm',['Aghanim’s Scepter','Octarine Core','Yasha and Kaya'],'Power Treads','Худший билд Муэрты — не советуем.']],
 'Timbersaw':[['Chakram','Маг',40,1.9,'Warped Saw',['Kaya and Sange','Aghanim’s Scepter','Shiva’s Guard','Bloodstone'],'Guardian Greaves','Второй чакрам и +1 уровень. Лучший и для боссов.'],['Whirling Death','Маг',22,1.6,'Whirlwind Rig',['Kaya and Sange','Aghanim’s Scepter','Shiva’s Guard','Assault Cuirass'],'Guardian Greaves','Nishai Totem вторым — станы на каждом касте.'],['Reactive Armor','Танк',23,-1.8,'Barbed Plate',['Aghanim’s Scepter','Kaya and Sange','Shiva’s Guard'],'Guardian Greaves','Живучий, но урона мало.'],['Timber Chain','Поддержка',15,-4.8,'Lifeline Chain',['Kaya and Sange','Aghanim’s Scepter','Shiva’s Guard'],'Guardian Greaves','Слабейший: барьер союзнику не окупает потерю урона.']],
 'Gyrocopter':[['Flak Cannon','Физ',50,null,'Napalm Array',['Satanic','Daedalus','Aghanim’s Scepter','Hydra’s Breath','Butterfly'],'Power Treads','Самый популярный билд режима и лучший старт по винрейту.'],['Rocket Barrage','Физ',19,0,'Rocket Rig',['Satanic','Daedalus','Hydra’s Breath'],'Power Treads','Barrage дольше и можно кастовать на точку или союзника.'],['Call Down','Маг',17,0,'Wingman’s Badge',['Aghanim’s Scepter','Daedalus','Satanic'],'Power Treads','Call Down с напарниками.'],['Homing Missile','Маг',14,0,'Aviator’s Radio',['Aghanim’s Scepter','Daedalus','Satanic'],'Power Treads','Попадание ракеты — мини-Call Down.']],
 'Sniper':[['Headshot','Физ',29,1.1,'Drum Magazine',['Hydra’s Breath','Daedalus','Mjollnir'],'Power Treads','Лучший по винрейту. Sawed-off Barrel — веерный Headshot.'],['Take Aim','Физ',31,0.5,'Drum Magazine',['Hydra’s Breath','Daedalus','Mjollnir','Ballista'],'Power Treads','Самый популярный. Ballista даёт +400 к дальности.'],['Assassinate','Маг',21,0.2,'Training Scope',['Hydra’s Breath','Daedalus','Aghanim’s Scepter'],'Power Treads','Убийства капитанов навсегда усиливают Assassinate.'],['Shrapnel','Маг',19,-2.6,'Flak Bombs',['Hydra’s Breath','Daedalus','Mjollnir'],'Power Treads','Слабейший — Flak Bombs лучше вторым сувениром, а не стартом.']],
 'Hoodwink':[['Scurry','Физ',22,1.5,'Conifer Caltrops',['Daedalus','Hydra’s Breath','Mjollnir','Watcher’s Gaze'],'Power Treads','Лучший по винрейту: деревья стреляют Acorn Shot.'],['Acorn Shot','Физ',51,1.0,'Seed Repeater',['Daedalus','Hydra’s Breath','Mjollnir'],'Power Treads','Самый популярный и надёжный.'],['Bushwhack','Маг',15,-2.3,'Bandit’s Net',['Octarine Core','Yasha and Kaya','Mjollnir'],'Power Treads','Деревья из сети взрываются.'],['Sharpshooter','Маг',13,-3.3,'Squirrel Scope',['Aghanim’s Scepter','Octarine Core','Yasha and Kaya'],'Power Treads','Слабейший у Худвинк.']],
 'Dark Seer':[['Ion Shell','Маг',38,0.6,'Ishkafel’s Kaleidoscope',['Aghanim’s Scepter','Shiva’s Guard','Octarine Core','Ristul’s Devotion'],'Guardian Greaves','Шелл можно ставить на землю, внутри замедление.'],['Wall of Replica','Маг',23,0.5,'Pocket Mirror',['Aghanim’s Scepter','Shiva’s Guard','Octarine Core'],'Guardian Greaves','Стена с 1-го уровня, иллюзия на каждый каст.'],['Surge','Поддержка',21,0.5,'Pocket Mirror',['Aghanim’s Scepter','Octarine Core','Shiva’s Guard'],'Guardian Greaves','Чаще всех доходит до финального босса. Damathryx’ Belt — хил от бега.'],['Vacuum','Маг',18,-2.5,'Pocket Mirror',['Aghanim’s Scepter','Shiva’s Guard','Ristul’s Devotion'],'Guardian Greaves','Слабейший. Если играть — Quantum Knuckles.']],
 'Lina':[['Laguna Blade','Маг',27,1.6,'Splintered Bolt',['Aghanim’s Scepter','Yasha and Kaya','Octarine Core'],'Power Treads','Лучший по винрейту: две лагуны по самым толстым.'],['Fiery Soul','Физ',42,0.8,'Smoldering Soul',['Hydra’s Breath','Daedalus','Satanic','Mjollnir'],'Power Treads','Мета: атаки поджигают от стаков. Spell Prism ускоряет стаки.'],['Dragon Slave','Маг',18,-1.7,'Dragon Wings',['Hydra’s Breath','Daedalus','Aghanim’s Scepter'],'Power Treads','Весело, но слабее.'],['Light Strike Array','Маг',14,-3.1,'Brightest Core',['Hydra’s Breath','Aghanim’s Scepter','Daedalus'],'Power Treads','Слабейший у Лины.']],
 'Kunkka':[['Ghostship','Маг',35,0,'Captain’s Wheel',['Battle Fury','Daedalus','Aghanim’s Scepter','Assault Cuirass'],'Sabatons of Mordiggian','Мета: корабль с 1-го уровня, на крушении Torrent.'],['Torrent','Маг',25,0,'Tiny Boat',['Aghanim’s Scepter','Daedalus','Assault Cuirass'],'Sabatons of Mordiggian','Sea Legs + Tiny Boat — Torrent везде.'],['Tidebringer','Физ',31,-2.6,'Claddish Cutlass',['Battle Fury','Daedalus','Satanic'],'Sabatons of Mordiggian','Слабейший по статистике. Old Pebble сюда подходит — Tidebringer не страдает от минуса к скорости атаки.']],
 'Marci':[['Unleash','Физ',54,1.1,'Tempest Wraps',['Aghanim’s Scepter','Daedalus','Satanic','Sange and Yasha'],'Sabatons of Mordiggian','Мета. Penta-Edged Sword — частая реликвия.'],['Bodyguard','Поддержка',28,0,'Royal Escort Sash',['Aghanim’s Scepter','Daedalus','Satanic','Octarine Core'],'Sabatons of Mordiggian','Бодигард становится аурой на всю пати.']],
 'Kez':[['Falcon Rush','Физ',31,1.2,'Resonant Uchigatana',['Daedalus','Aghanim’s Scepter','Satanic','Butterfly'],'Power Treads','Лучший у Кеза. Prince’s Knife бьёт по всей линии Echo Slash.'],['Talon Toss','Физ',15,null,'Kraw’s Old Faithful',['Aghanim’s Scepter','Daedalus','Satanic'],'Power Treads','Мало данных.'],['Shodo Sai','Танк',22,-1.9,'Kraw’s Old Faithful',['Daedalus','Aghanim’s Scepter','Butterfly','Satanic'],'Power Treads','Живучее, но слабее Falcon Rush.']],
 'Axe':[['Counter Helix','Танк',48,0,'',[],'','Самый популярный.'],['Battle Hunger','Поддержка',19,0,'Bloody Stew',[],'','Лечение от Battle Hunger идёт и союзникам.'],['Culling Blade','Физ',17,0,'Executioner’s Whetstone',[],'','Под капитанов и боссов.'],['Berserker’s Call','Танк',17,0,'Bloody Banner',[],'','Агр на 7 с и броня за каждого.']],
 'Troll Warlord':[['Fervor','Физ',30,0,'',[],'','Самый популярный.'],['Battle Trance','Физ',28,0,'',[],'',''],['Whirling Axes','Маг',23,0,'Berserker’s Kit',[],'','Топоры всегда с эффектами Berserker’s Rage.'],['Berserker’s Rage','Танк',19,0,'',[],'','']],
 'Crystal Maiden':[['Freezing Field','Маг',43,0,'Arctic Coat',['Octarine Core','Black King Bar','Kaya and Sange','Shiva’s Guard'],'Boots of Bearing','Если Помятыш предложил Arctic Coat — бери.'],['Crystal Nova','Маг',23,0,'Frosty Locket',['Aghanim’s Scepter','Octarine Core','Shiva’s Guard'],'Boots of Bearing','Нова на всю карту с барьером союзникам.'],['Frostbite','Поддержка',20,0,'Miniature Igloo',['Aghanim’s Scepter','Octarine Core','Bloodstone'],'Boots of Bearing','Frostbite лечит союзников.'],['Arcane Aura','Поддержка',14,null,'Chilling Cane',['Aghanim’s Scepter','Octarine Core'],'Boots of Bearing','Мало данных.']],
 'Void Spirit':[['Aether Remnant','Маг',22,3.0,'Aether Echoes',['Aghanim’s Scepter','Octarine Core','Trident','Spell Prism'],'Power Treads','Лучший у Войда: телепорты оставляют ремнанты.'],['Resonant Pulse','Танк',27,-0.5,'Reverberating Gloves',['Aghanim’s Scepter','Octarine Core','Trident','Satanic'],'Power Treads','Барьер даёт скорость атаки.'],['Astral Step','Физ',35,-1.2,'Dimensional Blade',['Aghanim’s Scepter','Octarine Core','Trident'],'Power Treads','Самый популярный, но самый слабый.'],['Dissimilate','Поддержка',16,null,'Rift Aid Kit',['Aghanim’s Scepter','Octarine Core','Trident'],'Power Treads','Мало данных.']],
 'Mirana':[['Solar Flare','Физ',33,null,'',[],'','Мало данных.'],['Starstorm','Маг',32,null,'',[],'','Мало данных.'],['Sacred Arrow','Маг',19,null,'',[],'','Мало данных.']],
 'Snapfire':[['Lil’ Shredder','Физ',46,null,'',[],'','Мало данных.'],['Mortimer Kisses','Маг',22,null,'Autocannon',[],'','Мало данных.'],['Scatterblast','Маг',19,null,'Dragon Shells',[],'','Мало данных.']],
 'Techies':[['Proximity Mines','Маг',44,0.4,'Bombastic Ordnance',['Octarine Core','Aghanim’s Scepter','Bloodstone','Aether Lens'],'Guardian Greaves','Лучший у Техиса. Потом Spare Coil, Cluster Charge, Keen Beacon.'],['Sticky Bomb','Маг',24,null,'Cluster Charge',['Octarine Core','Aghanim’s Scepter','Bloodstone','Spell Prism'],'Guardian Greaves','Мало данных. Bombastic Ordnance — вторым.']]
};
// сувениры с объяснением: [название, вердикт take/maybe/skip, почему]
const SOUVX={
 'Sniper':[['Drum Magazine','take','Старт для Take Aim и Headshot: скорость атаки растёт, пока активен Take Aim.'],['Training Scope','maybe','Только под Assassinate. После тихого патча слабее: +30 урона Assassinate за капитана (было +50), примочка 20/30 (было 25/50).'],['Sawed-off Barrel','maybe','Под Headshot — веер с гарантированным хедшотом.'],['Flak Bombs','maybe','Старт слабейшего билда. Лучше вторым сувениром.'],['Gatling Core','maybe','Окупается, только если можешь стоять на месте.']],
 'Gyrocopter':[['Napalm Array','take','Под Flak Cannon — горящий след от первых выстрелов.'],['Old Pebble','take','Взятый рано, к концу даёт около +240 урона. Минус к скорости атаки терпимый.'],['Jaw of the Vile','take','Вампиризм и вечное HP за убийства — закрывает хрупкость.'],['Nightsilver Glaive','take','Глефы отскакивают 3 раза — чистка пачек.'],['Olympian Gauntlets','skip','Считается от интеллекта и маны — Гиро это не нужно.'],['Staff of the Scion','skip','Тоже от интеллекта.'],['Lightning General’s Hat','skip','Урон от маны — у Гиро её мало.']],
 'Lina':[['Smoldering Soul','take','Старт Fiery Soul: атаки поджигают по стакам.'],['Splintered Bolt','take','Старт лучшего билда: две Laguna по самым толстым.'],['Brightest Core','maybe','Под Light Strike Array, но билд слабый.'],['Staff of the Scion','take','Лине подходит — интеллект основной.'],['Frostburn Skull','maybe','Неплохой второй: замедление и урон по времени.']],
 'Muerta':[['Veilwalker’s Shroud','take','Старт трёх билдов: ульта с 1-го уровня и полёт.'],['Deadeye Flintlocks','maybe','Только если выучен Dead Shot.'],['Restless Stage','maybe','Нужна The Calling — а этот билд худший.'],['Revenant Charm','skip','Тоже под The Calling.'],['Olympian Gauntlets','take','Частый второй сувенир у Муэрты (интеллект основной).']],
 'Timbersaw':[['Warped Saw','take','Второй чакрам и +1 уровень — лучший старт, особенно на боссов.'],['Whirlwind Rig','take','Старт Whirling Death.'],['Nishai Totem','take','Станы на касты — пара к Whirling Death.'],['Barbed Plate','maybe','Под Reactive Armor: мало урона.'],['Lifeline Chain','skip','Старт худшего билда.']],
 'Dark Seer':[['Ishkafel’s Kaleidoscope','take','Старт Ion Shell — шелл на земле.'],['Pocket Mirror','take','Универсальный старт: стена с 1-го уровня.'],['Damathryx’ Belt','maybe','Под Surge — лечение от бега.'],['Quantum Knuckles','maybe','Только под Vacuum.']],
 'Venomancer':[['Serpent Locket','take','Старт лучшего билда (Snakekiss).'],['Spiteblood Gland','take','Старт Noxious Plague — ульта с 1-го уровня.'],['Miasma Fang','maybe','Под Venomous Gale.'],['Nesting Urn','skip','Под Plague Ward — худший билд.']],
 'Kunkka':[['Claddish Cutlass','take','Главный выбор по гайдам: 2 заряда Tidebringer.'],['Captain’s Wheel','take','Старт мета-билда Ghostship.'],['Tiny Boat','maybe','Если нет Cutlass — под Torrent.'],['Sea Legs','maybe','Под Torrent вместе с Tiny Boat.'],['Old Pebble','take','К Tidebringer: минус к скорости атаки не мешает.']],
 'Largo':[['Stomping Metronome','take','Старт во всех билдах Ларго.'],['Swan Song Score','maybe','Под Croak of Genius.'],['Bottomless Gullet','take','Catchy Lick тянет всю толпу раз в 7 с, а с этим сувениром каждый добитый языком даёт силу навсегда и барьер.'],['Frogling Flippers','maybe','Пара к Bottomless Gullet.']],
 'Marci':[['Tempest Wraps','take','Старт Unleash.'],['Royal Escort Sash','take','Старт Bodyguard: аура на всю пати.'],['Springstep Boots','maybe','Тоже под Unleash.'],['Old Pebble','maybe','Вторым: базовый урон.'],['Jaw of the Vile','maybe','Вторым: вампиризм.']],
 'Kez':[['Resonant Uchigatana','take','Старт лучшего билда (Falcon Rush).'],['Shadowhawk’s Charm','maybe','После тихого патча сильнее: дольше невидимость, больше сброс перезарядки.'],['Kraw’s Old Faithful','maybe','Если не хватает живучести.']],
 'Void Spirit':[['Aether Echoes','take','Старт лучшего билда. Нужен выученный Aether Remnant.'],['Dimensional Blade','maybe','Популярный, но Astral Step — слабейший билд.'],['Reverberating Gloves','maybe','Бери с примочками на барьер.']],
 'Techies':[['Bombastic Ordnance','take','Старт Proximity Mines.'],['Cluster Charge','take','Старт Sticky Bomb.'],['Spare Coil','maybe','Переделан: взрыв Reactive Tazer шире, заряд бьёт врагов рядом раз в секунду. Хорош вторым в билде мин.']],
 'Snapfire':[['Spread Shooter','take','Атаки Lil’ Shredder бьют ещё по 2 целям — после усиления Шреддера это главный сувенир.'],['Dragon Shells','take','2 заряда Scatterblast — основного урона по толпе.'],['Autocannon','maybe','Под Mortimer Kisses: во время ульты сам стреляет Scatterblast.'],['Sugarsnaps','maybe','Нужен, если хочешь лечить Firesnap Cookie: без него печенька не лечит.']],
 'Crystal Maiden':[['Arctic Coat','take','Если Помятыш предложил — бери первым.'],['Frosty Locket','maybe','Хорошая замена под Crystal Nova.'],['Chilling Cane','skip','Ослаблен в тихом патче.'],['Voodoo Staff','maybe','Death Ward на ульту — хорошая замена.']],
 'Hoodwink':[['Conifer Caltrops','take','Старт лучшего билда (Scurry).'],['Seed Repeater','take','Старт самого популярного (Acorn Shot).'],['Bandit’s Net','maybe','Под Bushwhack.'],['Squirrel Scope','skip','Старт худшего билда.']]
};
const SOUV_ALL=[['Crella’s Crozier','skip','Ауры и кража скорости рассчитаны на героев — на врагов режима могут не работать.'],['Olympian Gauntlets / Staff of the Scion / Lightning General’s Hat','maybe','Считаются от интеллекта и маны. Магам — да, героям с атакой — мимо.'],['Old Pebble','maybe','Растёт каждый раунд: броня и урон, но минус к скорости атаки. Брать рано.']];
// реликвии: [название, цена, рецепт (цена свитка), [компоненты: [имя, ключ иконки]], что даёт, стиль, герои]
const RELICS=[
 ['Spell Prism',5400,600,[['Quickening Charm','quickening_charm'],['Ultimate Orb','ultimate_orb']],'+15 ко всем атрибутам, −20% к перезарядкам (складывается с Octarine Core), реген HP и маны.','Маг','*'],
 ['Paladin Sword',4950,1000,[['Sange','sange'],['Vampire Fangs','vampire_fangs']],'+45 урона, +20 силы, 20% вампиризма, 10% вампиризма заклинаний, сопротивление замедлению.','Физ','Arc Warden,Axe,Crystal Maiden,Dark Seer,Gyrocopter,Invoker,Keeper of the Light,Kez,Kunkka,Largo,Legion Commander,Lina,Marci,Mars,Mirana,Muerta,Oracle,Snapfire,Sniper,Spirit Breaker,Timbersaw,Troll Warlord,Ursa,Venomancer,Void Spirit,Windranger'],
 ['Timeless Relic',4650,1000,[['Fairy’s Trinket','fairys_trinket'],['Mystic Staff','mystic_staff']],'+35 интеллекта, +225 HP, +15% к урону заклинаний, +15% к длительности дебаффов.','Маг','Arc Warden,Axe,Crystal Maiden,Dark Seer,Dazzle,Gyrocopter,Hoodwink,Invoker,Keeper of the Light,Kunkka,Largo,Lina,Mars,Mirana,Muerta,Oracle,Snapfire,Sniper,Spirit Breaker,Techies,Timbersaw,Venomancer,Void Spirit'],
 ['Treads of Ermacor',5400,2000,[['Power Treads','power_treads'],['Vambrace','vambrace']],'+70 скорости, +30 скорости атаки, +12 ко всем атрибутам, +30 к выбранному. С другими ботинками скорость не складывается.','Физ','Arc Warden,Axe,Gyrocopter,Hoodwink,Invoker,Kez,Kunkka,Legion Commander,Lina,Marci,Mars,Mirana,Muerta,Snapfire,Sniper,Troll Warlord,Ursa,Void Spirit,Windranger'],
 ['Book of the Dead',6450,1250,[['Necronomicon','necronomicon']],'+35 силы, +45 интеллекта. Призыв 2 демонов-воинов и 2 лучников на 65 с.','Поддержка','Arc Warden,Crystal Maiden,Dark Seer,Dazzle,Hoodwink,Invoker,Keeper of the Light,Largo,Lina,Muerta,Oracle,Snapfire,Techies,Timbersaw,Venomancer,Void Spirit'],
 ['Slippers of the Abyss',5800,1150,[['Phase Boots','phase_boots'],['Mask of Madness','mask_of_madness'],['Talisman of Evasion','talisman_of_evasion']],'+65 скорости, урон (+50 ближним, +25 дальним), 25% вампиризма, 20% уклонения. Актив: рывок сквозь юнитов и +110 скорости атаки.','Физ','Gyrocopter,Kez,Kunkka,Legion Commander,Lina,Marci,Mirana,Muerta,Snapfire,Sniper,Spirit Breaker,Troll Warlord,Ursa,Venomancer,Void Spirit,Windranger'],
 ['Force Boots',4800,0,[['Boots of Speed','boots'],['Force Staff','force_staff'],['Aether Lens','aether_lens']],'+115 скорости, +175 HP, +300 маны, +200 к дальности заклинаний. Актив: толчок на 750 и развеивание с союзников.','Поддержка','Arc Warden,Crystal Maiden,Dark Seer,Dazzle,Hoodwink,Invoker,Keeper of the Light,Largo,Lina,Mirana,Oracle,Snapfire,Techies,Timbersaw,Venomancer'],
 ['Trickster Cloak',5925,1200,[['Solar Crest','solar_crest'],['Glimmer Cape','glimmer_cape']],'+10 брони, +25% маг. защиты, +225 HP и маны. Актив: барьер, броня, скорость и невидимость тебе и союзнику на 7 с.','Поддержка','Crystal Maiden,Dark Seer,Dazzle,Hoodwink,Keeper of the Light,Largo,Mirana,Oracle,Snapfire,Spirit Breaker,Techies,Timbersaw,Venomancer,Windranger'],
 ['Giant’s Ring',5700,1200,[['Ring of Health','ring_of_health'],['Reaver','reaver'],['Ogre Axe','ogre_axe']],'+40 силы. Ты растёшь, ходишь сквозь юнитов, а враги под тобой каждую секунду получают урон, равный твоей силе.','Танк','Axe,Dark Seer,Kunkka,Largo,Legion Commander,Marci,Mars,Snapfire,Spirit Breaker,Techies,Timbersaw,Troll Warlord,Ursa,Venomancer'],
 ['Telescope',5675,0,[['Keen Optic','keen_optic'],['Aether Lens','aether_lens'],['Ultimate Orb','ultimate_orb']],'+150 к дальности заклинаний и дальней атаки себе, аура дальности союзникам в радиусе 1200, +325 маны.','Поддержка','Crystal Maiden,Dazzle,Hoodwink,Invoker,Keeper of the Light,Largo,Lina,Muerta,Oracle,Snapfire,Sniper,Techies,Venomancer'],
 ['Elven Tunic',5500,500,[['Pelt of the Old Wolf','pelt_of_the_old_wolf'],['Hyperstone','hyperstone'],['Talisman of Evasion','talisman_of_evasion']],'+60 скорости атаки, 30% уклонения, +6 брони, +30 скорости.','Физ','Axe,Gyrocopter,Kez,Legion Commander,Lina,Marci,Mars,Mirana,Sniper,Spirit Breaker,Troll Warlord,Ursa,Void Spirit'],
 ['Wand of the Brine',5500,600,[['Mystic Staff','mystic_staff'],['Kaya','kaya']],'+50 интеллекта, +10% к урону заклинаний. Актив: пузырь на союзника, лечит 130 HP в секунду 3 с.','Маг','Crystal Maiden,Dark Seer,Dazzle,Hoodwink,Keeper of the Light,Largo,Lina,Muerta,Oracle,Snapfire,Techies,Venomancer,Void Spirit'],
 ['Ballista',6500,1800,[['Enchanted Quiver','enchanted_quiver'],['Dragon Lance','dragon_lance']],'+400 к дальности дальней атаки, урон и атрибуты. Следующая атака — магический урон без промаха, атаки отбрасывают.','Физ','Arc Warden,Gyrocopter,Hoodwink,Invoker,Lina,Mirana,Muerta,Snapfire,Sniper,Troll Warlord,Venomancer,Windranger'],
 ['Trident',7000,1000,[['Kaya','kaya'],['Sange','sange'],['Yasha','yasha']],'Большой бонус ко всем атрибутам, урону, скорости атаки, вампиризму, защите и урону заклинаний.','Маг','Arc Warden,Invoker,Keeper of the Light,Kez,Mirana,Oracle,Spirit Breaker,Techies,Venomancer,Void Spirit,Windranger'],
 ['Watcher’s Gaze',5975,1500,[['Desolator','desolator'],['Helm of Iron Will','helm_of_iron_will']],'+80 урона, +8 брони. Актив: враги в конусе каменеют на 4 с и получают +25% физ. урона.','Физ','Arc Warden,Hoodwink,Kez,Kunkka,Legion Commander,Snapfire,Sniper,Troll Warlord,Ursa,Windranger'],
 ['Havoc Hammer',5300,0,[['Reaver','reaver'],['Chasm Stone','chasm_stone'],['Mithril Hammer','mithril_hammer']],'+35 урона и силы, +60 к радиусу заклинаний. Актив: стягивает врагов вокруг, бьёт от силы и замедляет на 55%.','Танк','Axe,Dark Seer,Kunkka,Largo,Legion Commander,Mars,Snapfire,Spirit Breaker,Techies,Timbersaw'],
 ['Prince’s Knife',4700,750,[['Falcon Blade','falcon_blade'],['Mage Slayer','mage_slayer']],'+26 урона, +200 HP, маг. защита. Следующая атака превращает врага, атаки поджигают.','Физ','Arc Warden,Gyrocopter,Hoodwink,Kez,Marci,Muerta,Spirit Breaker,Void Spirit,Windranger'],
 ['Devil’s Will',8500,1100,[['Dagon','dagon']],'+250 HP, +475 маны, +210 к дальности. Актив: 900 маг. урона по существу. Убийство капитана этим активом навсегда улучшает реликвию.','Маг','Crystal Maiden,Invoker,Keeper of the Light,Lina,Oracle,Techies,Timbersaw,Void Spirit'],
 ['Penta-Edged Sword',6500,1500,[['Broom Handle','broom_handle'],['Broadsword','broadsword'],['Sacred Relic','relic']],'+87 урона, +7 брони, +100 к дальности ближней атаки. Следующая атака — крит 185% с замедлением.','Физ','Axe,Kez,Kunkka,Legion Commander,Marci,Mars,Troll Warlord,Ursa'],
 ['Minotaur Horn',3925,0,[['Sange','sange'],['Vanguard','vanguard'],['Wind Lace','wind_lace']],'Самая дешёвая из больших: +20 силы, +350 HP. Актив: рывок к врагу со станом и иммунитетом к эффектам.','Танк','Axe,Dark Seer,Kunkka,Legion Commander,Marci,Mars,Spirit Breaker,Timbersaw'],
 ['Khanda',4600,0,[['Phylactery','phylactery'],['Crystalys','lesser_crit']],'+32 урона. Заклинания по одной цели добивают на 150 + 60% урона атаки, шанс крита 200%.','Физ','Arc Warden,Hoodwink,Largo,Lina,Oracle,Sniper'],
 ['Vambrace',2000,990,[['2× Bracer / Null Talisman / Wraith Band','bracer']],'+15 к выбранному атрибуту, +10 ко всем. Самая дешёвая реликвия — и часть Treads of Ermacor.','Танк','Crystal Maiden,Dark Seer']
];
// достижения: [id, условие, награда, тип, совет, позже?]
const ACH=[
 ['play','Сыграть в «Балаган безумия»','5 мешочков конфет','🍬','Просто зайди в режим.'],
 ['pt1','Получить 1 очко улучшения','Смайлик','😀','Очко стоит 20 шестерёнок — хватит одной победы.'],
 ['hero','Открыть любого героя','Фраза для колеса чата','💬','100 шестерёнок. Первым советуем Largo или Marci.'],
 ['clown','Победить Кольяччи на «Клоуне»','Набор The Puppet King для Ringmaster','🎭','Самая важная награда из доступных — начни с неё.'],
 ['joker','Победить Кольяччи на «Остряке»','Смайлик','😀','С Остряка перезарядки между раундами не сбрасываются.'],
 ['jester','Победить Кольяччи на «Шуте»','Смайлик','😀',''],
 ['pt40','Получить 40 очков улучшения','Фраза для колеса чата','💬','Это 2 360 шестерёнок — копится само за забеги.'],
 ['pt80','Получить 80 очков улучшения','Вард Dark Carnival Ward','🏮','7 920 шестерёнок — самое долгое из доступных.'],
 ['relic1','Создать 1 реликвию','Смайлик','😀','Дешевле всего Vambrace (2000) у CM и Dark Seer, у остальных — Minotaur Horn (3925).'],
 ['nolife','Победить на «Шуте» или выше, не покупая жизни','5 мешочков конфет','🍬','Возьми в улучшениях доп. жизнь в «Ресурсах» — она не считается покупкой.'],
 ['dmg','Нанести 1 000 000 урона за игру и победить','Граффити','🎨','Проще на керри с долгим забегом: Sniper, Gyro, Muerta.'],
 ['stars','Три звезды в каждом раунде и победа','Смайлик','😀','После таймера Рошан идёт медленно — успевай добить крипов для третьей звезды.'],
 ['kills','Убить 10 000 врагов','Смайлик','😀','Накопится само.'],
 ['lvl8','Прокачать любую способность до 8 уровня','Граффити','🎨','Нужны сувениры с «+1 к макс. уровню» (Warped Saw, Arctic Coat, Veilwalker’s Shroud и т. п.) и примочки на ту же способность.'],
 ['heal','Вылечить 1 000 000 здоровья','Фраза для колеса чата','💬','Проще за лекарей: Largo (Island Elixir), Legion Commander, Venomancer (Snakekiss).'],
 ['gold','Заработать 1 000 000 золота','Граффити','🎨','Накопится само.'],
 ['egg','Выиграть «двойную ставку» у Яйкина','Смайлик','😀','Яйкин с Остряка. Отдай яйцо тому, кто реже всех умирает, и донеси до босса.'],
 ['brawl','Остаться последним в «Цирковом побоище»','Смайлик','😀','Бонусный раунд 10. Договоритесь в пати заранее.'],
 ['relics','Создать 22 разные реликвии','10 мешочков конфет','🍬','У каждого героя своя лавка — понадобится несколько героев. Смотри список реликвий ниже.'],
 ['all','Выполнить все остальные достижения','Трофей-декорация для профиля','🏆','Финальная награда.'],
 ['harl','Победить на «Арлекине»','Смайлик','😀','Кольяччи сильнее, а у боссов на половине здоровья появляется потусторонний модификатор.'],
 ['pk','Победить на «Короле кукол»','Скрытая награда','❓','Потусторонних врагов вдвое больше. Открывает «Безумие».'],
 ['insan','Победить на «Безумии»','Фраза для колеса чата','💬','Бесконечная сложность: уровень пати — по самому слабому участнику.'],
 ['heroes','Открыть всех героев','Фраза для колеса чата','💬','31 герой. Новая десятка — по 100 шестерёнок и только после 2-й главы Акта II. Bex & Bogg бесплатно.'],
 ['souv','Собрать все сувениры','10 мешочков конфет','🍬','','later'],
 ['roshan','Победить Кольяччи каждым героем на «Короле кукол» или выше','Курьер Cosmic Chaos Baby Roshan','🐲','С 10 декабря — только «Король кукол» и выше (раньше хватало «Арлекина»). Отмечай героев ниже.']
];
const STYLE={'Физ':'#ff8a5c','Маг':'#8b7bff','Поддержка':'#3ee08a','Танк':'#ffc857'};
const GUESTS=[ // [имя, когда, цена, что делает, совет, вердикт]
 ['Помятыш · старт','Парадная, до 1-го раунда','бесплатно','Выбор 1 сувенира из 3: один под твоего героя, два общих.','Бери тот, что усиливает твою главную способность. С Шута встречаются «жуткие» примочки с минусами — читай описание.','take'],
 ['Помятыш · после боссов','Вместо лавки после 4-го и 9-го раунда','бесплатно','Обмен: отдаёшь свой сувенир — получаешь примочку на его способность (редкая, позже легендарная). Отдаёшь любой другой — получаешь новый сувенир на выбор из 3.','Отдавай сувенир главного скилла, если примочка на него сильная (у Snapfire, например, −20/−30% к перезарядке Scatterblast в ульте). Новый сувенир бери, только если текущие не под твой билд.','take'],
 ['Проносчик','Середина забега','1200','Забирает предмет и через 3 раунда возвращает со всеми пустыми гнёздами заполненными.','Отдавай предмет с пустыми гнёздами, без которого протянешь 3 раунда.','take'],
 ['Ковщик','Середина забега','1200','Перековывает все примочки предмета под одну способность.','Неси предмет, где примочки «раскиданы» по разным скиллам, выбирай главный.','take'],
 ['Дитто','Середина забега','1600','Копирует одну случайную примочку предмета.','Лучше после Ковщика — тогда копия точно ляжет на главный скилл.','maybe'],
 ['Дузя','Середина забега','1000 / 2000','Усилитель примочек (1000) или +1 заряд активному предмету (2000).','Усилитель — в предмет с лучшими примочками. Заряд — только для ключевой активки.','maybe'],
 ['Recycleseus','Между раундами','500','Разбирает предмет и возвращает все его примочки.','Перед продажей предмета с хорошими примочками.','maybe'],
 ['Асмодель','Раунды 2–13','1 жизнь','Забирает ячейку жизни: взамен золото, примочка Hexed Bargain (−10% цен, −15% маны) или Unwavering Condition.','Почти всегда мимо: жизнь потом стоит 500–800 и спасает забег.','skip'],
 ['Яйкин','С Остряка, раунды 1 и 6','—','Яйцо «удвой или проиграй»: −25% лечения носителю, бьётся при смерти. Донёс до босса — золото всей пати.','Отдай тому, кто реже всех умирает.','maybe'],
 ['Пого','Награда за спасение','—','Случайная примочка или Augment Upgrader.','Бери Upgrader: поднимает редкость примочки.','take'],
 ['Фортуна','Награда за спасение','—','Шкатулка на 100–1000 золота или гарантированные 300.','Нужны деньги наверняка — бери 300.','maybe'],
 ['Крепыш, Смышлик, Ударник, Брызгун, Электрик','Награда за спасение','—','Бонус под роль или 250–750 золота (зависит от этапа).','Бонус — если он под твоего героя, иначе золото.','maybe']
];
const SIDE=[
 ['Общее','Смерть в бонусных раундах не тратит жизнь, а жизни и тома на карте бесплатные — собирай всё.'],
 ['Одноколёсное дерби','Раунд 5. Круг стоит 200, как 20 монет — скорость важнее монет. 1-е место: +200 золота.'],
 ['Globetrotting','Раунд 5. Монета — 30 золота, уворачивайся от бомб и ветра, жизнь появляется по ходу.'],
 ['Канат','Раунд 5. Пройди по канату — 1-е место получает +200 золота.'],
 ['Цирковое побоище','Раунд 10, герои против героев. 20 золота за 100 урона, до 3500 — лей весь урон.'],
 ['Пушка с мишенями','Раунд 10. Золотая мишень 250, обычная 40, красная −100. Цель — золотые.'],
 ['Таинственный ящик','Раунд 10. Третий вариант мини-игры второго бонусного раунда.']
];
const ECON=[
 'Шестерёнки: +1 за каждую звезду раунда, +16 за победу над Кольяччи, +100 за первую победу на новой сложности.',
 'В пати: +5% шестерёнок за каждого союзника (+15% в полной пати).',
 'Новый герой — 100 шестерёнок. Очко улучшения: первое 20, каждое следующее на 2 дороже. Максимум 80 очков (7920 шестерёнок).',
 'Золото раунда: 50% за прохождение, 25% за убийства, 25% за звёзды. Раунд без смертей: +10%.',
 'Жизни: на старте 2 возрождения. Купить жизнь: 500 на Клоуне, +100 за уровень сложности (до 800).',
 'Замена витрины: 75 → 95 → 125 → 165 → 215 золота, цена не сбрасывается весь забег.',
 'Потолок цен в лавке: 1000 → 2000 → 3000 → 4000 → 6000 → 10000 по ходу забега. Дорогое — собирай по частям.',
 'Закреплённые предметы и их примочки переходят в следующую лавку и переживают замену витрины.',
 'С Остряка перезарядки между раундами не сбрасываются.',
 'После тихого патча за победы в «Балагане» дают замены в лавке сладостей, а матчи режима засчитываются в камни ясновидения у Оракула.'
];
const DIFF=[['Клоун','Clown','500','100%'],['Остряк','Joker','600','95%'],['Шут','Jester','700','90%'],['Арлекин','Harlequin','800','85%'],['Король кукол','Puppet King','800','80%'],['Безумие','Insanity','800','75%']];
const DFX=[['Остряк','перезарядки между раундами не сбрасываются, алтари лечат не полностью'],['Шут','появляются потусторонние примочки и сувениры'],['Арлекин','Кольяччи сильнее, у боссов на половине здоровья — потусторонний модификатор'],['Король кукол','потусторонних врагов вдвое больше, модификаторы жёстче'],['Безумие','бесконечно: каждая победа поднимает уровень следующего забега']];
const BOSS=[['Раунд 4 · один из трёх','Автоматон Пагны, автоматон Тайдхантера, автоматон Лайфстилера'],['Раунд 9 · один из трёх','Автоматон Лича, автоматон Свена, автоматон Морфлинга'],['Раунды 14–15','Кольяччи — финал и «Бис» во второй форме']];
const TREE=[ // ветка, [название, эффект, цена]×8
 ['Мощь',[['Атрибуты','+3 к основному атрибуту',1],['Атрибуты','+3 к основному атрибуту',1],['Все атрибуты','+2 ко всем',1],['Стартовая примочка','Случайная примочка на старте',3],['Атрибуты','+3 к основному',2],['Улучшение примочки','Стартовая примочка на ступень выше',2],['Все атрибуты','+3 ко всем',2],['Улучшение примочки','Ещё на ступень выше',6]]],
 ['Ресурсы',[['Живучесть','+3 HP за уровень',1],['Энергия','+3 маны за уровень',1],['Зелья','+5% к зельям',1],['Доп. жизнь','+1 жизнь на старте',3],['Зелья','+10% к зельям',2],['Энергия','+6 маны за уровень',2],['Живучесть','+6 HP за уровень',2],['Запас жизней','+1 к макс. жизням и +1 на старте',6]]],
 ['Атака',[['Урон','+4 к урону',1],['Скорость атаки','+5',1],['Урон','+3 к урону',1],['Дальность атаки','+80 (ближним +40)',3],['Скорость атаки','+10',2],['Урон','+8 к урону',2],['Скорость атаки','+5%',2],['Вампиризм','+8%',6]]],
 ['Заклинания',[['Дальность','+40 к дальности',1],['Урон заклинаний','+2%',1],['Дальность','+40',1],['Перезарядка','−5%',3],['Урон заклинаний','+2%',2],['Радиус','+50 к радиусу',4],['Урон заклинаний','+2%',2],['Вампиризм заклинаний','+8%',6]]],
 ['Выживание',[['Маг. сопротивление','+2%',1],['Скорость','+4',1],['Броня','+2',1],['Уклонение','+4%',3],['Скорость','+4',2],['Маг. сопротивление','+4%',2],['Скорость','+4',2],['Скорость','+5%',6]]],
 ['Лавка',[['Стартовое золото','+25',1],['Дешевле замена','−5% к замене витрины',1],['Стартовое золото','+25',1],['Спецпредложение','+1 ограниченное предложение',3],['Бесплатная замена','1 за забег',2],['Стартовое золото','+50',2],['Бесплатная замена','Ещё 1 за забег',2],['Слот лавки','+1 предмет на витрине',6]]],
 ['Скидки',[['Скидки','+1% к скидкам',1],['Дешевле примочки','−1%',1],['Скидки','+1%',1],['Дешевле жизни','−15% к цене жизни',3],['Дешевле примочки','−2%',2],['Скидки','+3%',2],['Дешевле примочки','−2%',2],['Доп. скидка','50% шанс доп. скидки при замене',6]]],
 ['Везение',[['Удача','Больше удачи',1],['Удача','Больше удачи',1],['Удача','Больше удачи',1],['Легендарки','×2 шанс легендарной примочки',3],['Удача','Ещё больше удачи',2],['Удача','Ещё больше удачи',2],['Удача','Ещё больше удачи',2],['Доп. примочки','+1 предмет с примочкой при замене',6]]]
];
// пресеты: сколько узлов взять в каждой ветке (по порядку веток) — наша логика: сначала жизни, потом экономика, потом урон
const PRESETS={ // порядок веток (0 Мощь,1 Ресурсы,2 Атака,3 Заклинания,4 Выживание,5 Лавка,6 Скидки,7 Везение) — по раскладкам игроков: сначала жизни, потом атрибуты, потом урон
 'Атакующий':[1,1,1,1,0,0,0,0,2,2,2,2,2,1,1,1,1,0,0,2,2,2,0,0,4,4,4,4,6,6,6,6,5,5,5,5,4,4,4,4,6,6,6,6,5,5,5,5,7,7,7],
 'Кастер':   [1,1,1,1,0,0,0,0,3,3,3,3,3,1,1,1,1,0,0,3,3,3,0,0,4,4,4,4,6,6,6,6,5,5,5,5,4,4,4,4,6,6,6,6,5,5,5,5,7,7,7],
 'Выживание':[1,1,1,1,0,0,0,0,4,4,4,4,1,1,1,1,4,4,4,4,0,0,6,6,6,6,0,0,2,2,2,3,3,3,5,5,5,5,6,6,6,6,7,7,7],
 // раскладка топ-гайда для Ларго на 80 очков: Мощь, Ресурсы, Выживание, Лавка до конца, Скидки 4, Везение 2
 'Саппорт/танк':[1,1,1,1,0,0,0,0,4,4,4,4,5,5,5,5,1,1,1,1,0,0,0,0,4,4,4,4,5,5,5,5,6,6,6,6,7,7]
};
function autoPlan(name,budget){const p=[0,0,0,0,0,0,0,0];let left=budget;
  const take=r=>{if(p[r]>=8)return false;const c=TREE[r][1][p[r]][2];if(c>left)return false;p[r]++;left-=c;return true};
  PRESETS[name].forEach(take);let more=true;while(more&&left>0){more=false;for(let r=0;r<8;r++)if(take(r))more=true}return p}
// тихий патч «Балагана» (5–6 дек): [герой или '', +/−/~, коротко, подробности]
const PATCH=[
 ['Troll Warlord','−','14 декабря: Аганим режет перезарядку Whirling Axes вдвое, а не на 5 сек (теперь 4,5 сек) — топоры без КД больше не выйдут',''],
 ['Ursa','+','14 декабря: максимум стаков Fury Swipes — 5/6/7/8 по уровню способности (было всегда 6)',''],
 ['Ursa','+','12 декабря: примочка Rampage Paws теперь работает вместе с Аганимом',''],
 ['Kez','+','14 декабря: шанс крита Shodo Sai 22/23/24/25% по уровню (было 24%), примочка на крит — до 9% (было до 6%)',''],
 ['Kez','~','14 декабря: талант на интервал Echo Slash теперь −50% (было −0,6 сек), интервал режут и примочки; примочка Katana Strikes убрана',''],
 ['Invoker','−','15 декабря: закрыт абуз с бесконечной накруткой характеристик через перекладывание предметов',''],
 ['','−','15 декабря: больше нельзя абузить продажу Dagon',''],
 ['','−','15 декабря: проклятие с примочек больше не снимается, если бросить предмет у лавки',''],
 ['','+','10 декабря: базовые примочки на способности в основном усилили',''],
 ['','−','10 декабря: примочки от сувениров в основном ослабили',''],
 ['','−','10 декабря: эффекты сувениров, которые росли бесконечно или продлевались, теперь ограничены за раунд или за применение',''],
 ['','~','10 декабря: сопротивление магии у боссов сильнее растёт со сложностью',''],
 ['','+','10 декабря: Шифти возвращает предметы через 2 раунда вместо 3',''],
 ['Snapfire','+','Lil’ Shredder: больше выстрелов, больше урона, меньше перезарядка',''],
 ['Snapfire','+','Mortimer Kisses можно кидать вплотную',''],
 ['Void Spirit','+','Aether Remnant бьёт сильнее и тянет врагов всё время притяжения',''],
 ['Void Spirit','+','Resonant Pulse бьёт сильнее',''],
 ['Void Spirit','~','Скипетр: вместо безмолвия пульс вешает метку Astral Step на всех задетых',''],
 ['Void Spirit','+','Astral Step быстрее восстанавливает заряды',''],
 ['Void Spirit','+','Примочка Reverberating Gloves сильнее',''],
 ['Marci','+','Dispose бьёт сильнее',''],
 ['Marci','+','Примочки на Dispose сильнее',''],
 ['Lina','+','Laguna Blade бьёт сильнее и чаще',''],
 ['Kez','+','Shadowhawk’s Charm сильнее: дольше невидимость и больше сброс перезарядки',''],
 ['Kez','+','Примочка Admiral’s Cutlass выпадает уже с редкой ступени и сильнее',''],
 ['Sniper','−','Training Scope даёт меньше урона ульте за каждого убитого капитана','+30 урона Assassinate за капитана (было +50), примочка 20/30 (было 25/50).'],
 ['Crystal Maiden','−','Chilling Cane слабее',''],
 ['Crystal Maiden','−','Примочки на Frostbite и Freezing Field слабее',''],
 ['Crystal Maiden','+','Примочка на урон Crystal Nova чуть сильнее на младших ступенях',''],
 ['Techies','~','Spare Coil переделали: взрыв Reactive Tazer шире, заряд бьёт врагов рядом раз в секунду',''],
 ['Gyrocopter','~','В запасных сувенирах вместо Yurnero’s Katana теперь Nothl Spear',''],
 ['','+','Keen Beacon: турели живут дольше',''],
 ['','−','Примочка Unicycle на скорость вдвое слабее',''],
 ['','~','Примочку Explosive Boots переделали на частоту мин',''],
 ['','~','Примочки «+сила активки» и «+заряд» выпадают только на предметы с активной способностью',''],
 ['','~','Враги: короче оглушения у гигантских клоунов, гига-лягушки и щупалец',''],
 ['','+','За победы в «Балагане» дают замены в лавке сладостей',''],
 ['','+','Матчи в «Балагане» засчитываются в камни ясновидения у Оракула','']
];
const PSIGN={'+':['▲','#3ee08a'],'−':['▼','#ff5d7a'],'~':['◆','#ffc857']};
// «качай первым» по гайдам: [скилл, почему, порядок трёх скиллов]
const SKILL={
 'Largo':['Catchy Lick','КД до 7 с: тянет цель, всех на пути бьёт на 80% урона и тащит следом. С Bottomless Gullet каждый добитый даёт силу навсегда.',[]],
 'Snapfire':['Scatterblast','Конус на 100–280 урона, КД 8–17 с — основной урон по толпе.',['Scatterblast','Lil’ Shredder','Firesnap Cookie']]
};
// примочки героя по ступеням: [способность, что усиливает, [4 ступени]]
const PRIM={
 'Snapfire':[['Scatterblast','урон',['+90','+135','+180','+225']],['Mortimer Kisses','число снарядов',['+1','+2','+3','+4']],['Mortimer Kisses','урон',['+80','+120','+160','+200']],['Lil’ Shredder','усиленные атаки',['+1','+2','+3','+4']]]
};
const PCOL=['#3ee08a','#5aa8ff','#ff5dc8','#ffc857'];
function patchHTML(name){
  const L=name?PATCH.filter(x=>x[0]===name):PATCH;if(!L.length)return '';
  const row=x=>`<li style="border-left:3px solid ${PSIGN[x[1]][1]}"><span style="color:${PSIGN[x[1]][1]};font-weight:900">${PSIGN[x[1]][0]}</span> ${esc(x[2])}${x[3]?`<div class="note" style="margin-top:3px">${esc(x[3])}</div>`:''}</li>`;
  if(name)return `<h2 style="margin-top:12px">🩹 Изменения баланса</h2><ul class="lst">${L.map(row).join('')}</ul>`;
  const grp=[['Усилили',x=>x[0]&&x[1]==='+'],['Ослабили',x=>x[0]&&x[1]==='−'],['Изменили',x=>x[0]&&x[1]==='~'],['Для всех',x=>!x[0]]];
  return grp.map(([t,f])=>{const g=L.filter(f);if(!g.length)return '';const heroes=[...new Set(g.map(x=>x[0]))];
    return `<div class="note" style="margin:10px 0 6px;font-weight:800;text-transform:uppercase;letter-spacing:.05em">${t}</div>`+heroes.map(hn=>`${hn?`<div class="ptk" data-ph="${esc(hn)}" style="display:flex;align-items:center;gap:8px;margin:8px 0 4px;cursor:pointer">${(()=>{const h=H.find(z=>z[0]===hn);return h?`<img src="${heroImg(h[1])}" alt="" style="width:44px;border-radius:6px">`:''})()}<b style="font-size:14px">${esc(hn)}</b><span class="mut small">›</span></div>`:''}<ul class="lst">${g.filter(x=>x[0]===hn).map(row).join('')}</ul>`).join('')}).join('');
}
function skillHTML(name){const k=SKILL[name];if(!k)return '';
  return `<h2 style="margin-top:12px">📘 Прокачка</h2><div class="sv"><span class="note" style="margin:0;text-transform:uppercase;font-weight:800">Качай первым</span><b>${esc(k[0])}</b>${esc(k[1])}${k[2].length?`<div class="note">Порядок: ${k[2].map((x,i)=>`${i+1}. ${esc(x)}`).join(' → ')}. Ульта — на 6, 12 и 18 уровнях, врождённая способность работает с 1-го.</div>`:'<div class="note">Ульта — на 6, 12 и 18 уровнях.</div>'}</div>`}
function primHTML(name){const P=PRIM[name];if(!P)return '';
  return `<h2 style="margin-top:12px">🔩 Примочки героя</h2>${P.map(x=>`<div class="sv"><b>${esc(x[0])}</b><span class="mut small">${esc(x[1])}</span><div style="display:flex;gap:4px;margin-top:5px">${x[2].map((v,i)=>`<span class="tag" style="color:${PCOL[i]}">${esc(v)}</span>`).join('')}</div></div>`).join('')}<p class="note">Значения по ступеням редкости примочки — от обычной до легендарной.</p>`}
const SOON=new Set([]);
const cost=(r,n)=>TREE[r][1].slice(0,n).reduce((a,x)=>a+x[2],0);
const cogs=n=>20*n+n*(n-1);
const TIERS=['S','A','B','C','D'],TLBL={S:'Лучшие',A:'Сильные',B:'Средние',C:'Слабые',D:'Худшие'};
const VERD={take:['БЕРИ','#3ee08a'],maybe:['ПО СИТУАЦИИ','#ffc857'],skip:['МИМО','#ff5d7a']};
const ATTR={str:'Сила',agi:'Ловкость',int:'Интеллект',uni:'Универсал'};
let mode='party',plan=null,budget=24,preset='Атакующий';
try{mode=localStorage.getItem('wb_bal_mode')||'party'}catch(e){}

const css=`.bal h2{display:flex;align-items:center;gap:8px}
.bal .hero-hd{position:relative;border-radius:18px;overflow:hidden;padding:18px 16px;background:linear-gradient(135deg,#3a1030,#1f2b47 60%,#142e3a);border:1px solid #f7258544}
.bal .hero-hd b{display:block;font-family:'Russo One';font-size:24px;letter-spacing:.02em}.bal .hero-hd span{color:#ffd1e6;font-size:13px;font-weight:700}
.seg2{display:flex;background:#0e1526;border-radius:12px;padding:4px;margin:12px 0 4px}.seg2 button{flex:1;border:0;background:none;color:var(--mut);font:800 14px Manrope;padding:9px;border-radius:9px;cursor:pointer}.seg2 button.on{background:linear-gradient(90deg,#F72585,#c3177f);color:#fff}
.tier{display:flex;gap:10px;margin-bottom:10px;align-items:flex-start}.tier>i{flex:none;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;font:400 18px 'Russo One';font-style:normal;margin-top:4px}
.tg{flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.hc{background:#0e1526;border-radius:10px;overflow:hidden;cursor:pointer;position:relative;border:1px solid #ffffff10}.hc img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}.hc span{display:block;font-size:10.5px;font-weight:800;padding:3px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hc em{position:absolute;right:3px;top:3px;font-style:normal;font-size:9px;font-weight:800;background:#000b;color:#ffd77a;padding:1px 4px;border-radius:5px}
.gst{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:8px}.gst .t{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}.gst b{font-size:15px}.gst .v{flex:none;font-size:10.5px;font-weight:800;padding:3px 8px;border-radius:7px}
.gst .w{font-size:12px;color:var(--mut);margin-top:2px}.gst p{margin:6px 0 0;font-size:13.5px}.gst .tip{margin-top:6px;padding-left:9px;border-left:3px solid var(--pink);font-size:13px;color:#d7dbef}
.lst{margin:0;padding:0;list-style:none}.lst li{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:6px;font-size:13.5px}.lst li b{display:block;font-size:14px;margin-bottom:2px}
.dtab{width:100%;border-collapse:collapse;font-size:13px}.dtab td,.dtab th{padding:7px 6px;border-bottom:1px solid var(--line);text-align:left}.dtab th{color:var(--mut);font-size:11px}
.tree{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 8px;overflow-x:auto}
.tr{display:flex;align-items:center;gap:4px;margin:6px 0}.tr>span{flex:none;width:74px;font-size:10.5px;font-weight:800;color:var(--mut);text-transform:uppercase}
.nd{flex:none;width:28px;height:28px;border-radius:50%;border:2px solid #ffffff26;background:#0e1526;color:var(--mut);font:800 11px Manrope;display:grid;place-items:center;cursor:pointer;padding:0}
.nd.on{background:radial-gradient(circle at 35% 30%,#ffe7a3,#d9a441);border-color:#ffd77a;color:#3a2a05}.nd.big{width:32px;height:32px}
.tbar{display:flex;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap}.tbar .pts{font-family:'Russo One';font-size:20px}.tbar .pts.over{color:var(--loss)}
.pbtn{border:1px solid #ffffff22;background:#0e1526;color:var(--tx);font:800 12px Manrope;padding:7px 10px;border-radius:9px;cursor:pointer}.pbtn.on{border-color:var(--pink);color:var(--pink2)}
.ninfo{min-height:38px;margin-top:8px;font-size:13px;color:#d7dbef}
.sheet{position:fixed;inset:0;z-index:40;background:#0009;display:flex;align-items:flex-end}.sheet>div{width:100%;max-height:86vh;overflow:auto;background:var(--bg);border-radius:20px 20px 0 0;padding:16px 16px calc(24px + env(safe-area-inset-bottom));border-top:1px solid #f7258555}
.sheet img.hp{width:100%;border-radius:14px;aspect-ratio:16/9;object-fit:cover}
.sv{background:#0e1526;border-radius:12px;padding:10px 12px;margin-bottom:6px;font-size:13.5px}.sv b{display:block;color:#ffd77a;font-size:14px}
.note{font-size:12px;color:var(--mut);margin-top:6px}
.bseg{display:flex;gap:6px;overflow-x:auto;margin:10px 0 8px;padding-bottom:2px}.bseg button{flex:none;border:1px solid #ffffff22;background:#0e1526;color:var(--tx);font:800 12.5px Manrope;padding:8px 10px;border-radius:10px;cursor:pointer;white-space:nowrap}.bseg button.on{border-color:var(--pink);background:#f7258522}
.bcard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px}.brow{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}.tag{font-size:11px;font-weight:800;padding:3px 8px;border-radius:7px;background:#ffffff10}
.kv{margin:7px 0 0;font-size:13.5px}.kv i{font-style:normal;color:var(--mut);font-size:11.5px;font-weight:800;text-transform:uppercase;display:block;margin-bottom:2px}
.ic{display:inline-flex;align-items:center;gap:5px;background:#0e1526;border-radius:8px;padding:3px 7px 3px 3px;margin:2px 4px 2px 0;font-size:12.5px;font-weight:700}.ic img{width:30px;height:22px;border-radius:4px;object-fit:cover}
.rl{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:8px}.rl .t{display:flex;justify-content:space-between;gap:8px;align-items:center}.rl b{font-size:15px}.rl .g{color:#ffd77a;font-weight:800;font-size:13px;white-space:nowrap}
.rec{display:flex;align-items:center;flex-wrap:wrap;gap:2px;margin:8px 0 4px}.rec .rpl{color:var(--mut);font-weight:800;margin:0 2px}
.sel{width:100%;background:#0e1526;color:var(--tx);border:1px solid #ffffff22;border-radius:10px;padding:9px;font:700 14px Manrope;margin-bottom:10px}
.ach{display:flex;gap:10px;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin-bottom:6px;cursor:pointer}.ach.done{border-color:#3ee08a66;background:#3ee08a10}.ach.lat{opacity:.75}
.ach .bx{flex:none;width:24px;height:24px;border-radius:7px;border:2px solid #ffffff33;display:grid;place-items:center;font-size:14px;margin-top:2px}.ach.done .bx{background:#3ee08a;border-color:#3ee08a;color:#05210f}
.ach .em{flex:none;font-size:24px;line-height:1}.ach b{display:block;font-size:14px}.ach .rw{font-size:12.5px;color:#ffd77a;font-weight:700}.ach .tp{font-size:12.5px;color:var(--mut);margin-top:2px}
.pbar{height:8px;border-radius:9px;background:#ffffff12;overflow:hidden;margin:4px 0 10px}.pbar>div{height:100%;background:linear-gradient(90deg,#F72585,#ffd77a)}
.rgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}.rgrid .hc.done{outline:2px solid #3ee08a}.rgrid .hc.done::after{content:'✓';position:absolute;left:4px;top:2px;color:#3ee08a;font-weight:900;text-shadow:0 0 4px #000}`;


const itemImg=k=>`https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${k}.png`;
const ICON={'Aghanim’s Scepter':'ultimate_scepter','Daedalus':'greater_crit','Hydra’s Breath':'hydras_breath','Mjollnir':'mjollnir','Satanic':'satanic','Butterfly':'butterfly','Octarine Core':'octarine_core','Shiva’s Guard':'shivas_guard','Bloodstone':'bloodstone','Kaya and Sange':'kaya_and_sange','Yasha and Kaya':'yasha_and_kaya','Sange and Yasha':'sange_and_yasha','Ristul’s Devotion':'','Parasma':'devastator','Battle Fury':'bfury','Assault Cuirass':'assault','Black King Bar':'black_king_bar','Aether Lens':'aether_lens','Power Treads':'power_treads','Guardian Greaves':'guardian_greaves','Boots of Bearing':'boots_of_bearing','Sabatons of Mordiggian':'','Spell Prism':'','Trident':'','Ballista':'','Havoc Hammer':'','Timeless Relic':'','Watcher’s Gaze':''};
const chip=n=>{const k=ICON[n];return `<span class="ic">${k?`<img src="${itemImg(k)}" alt="" loading="lazy" onerror="this.remove()">`:''}${esc(n)}</span>`};
let ACHD={};try{ACHD=JSON.parse(localStorage.getItem('wb_bal_ach')||'{}')}catch(e){}
let ROSH={};try{ROSH=JSON.parse(localStorage.getItem('wb_bal_rosh')||'{}')}catch(e){}
const saveA=()=>{try{localStorage.setItem('wb_bal_ach',JSON.stringify(ACHD));localStorage.setItem('wb_bal_rosh',JSON.stringify(ROSH))}catch(e){}};
let rhero='';
function relicsFor(name){return RELICS.filter(r=>r[6]==='*'||r[6].split(',').includes(name))}
function relicHTML(){
  const list=rhero?relicsFor(rhero):RELICS;
  return `<select class="sel" id="rsel"><option value="">Все реликвии (${RELICS.length})</option>${H.map(h=>`<option${h[0]===rhero?' selected':''}>${esc(h[0])}</option>`).join('')}</select>
  ${list.map(r=>`<div class="rl"><div class="t"><b>${esc(r[0])}</b><span class="g">${r[1].toLocaleString('ru-RU')} 💰</span></div>
  <div class="rec">${r[3].map(c=>`<span class="ic"><img src="${itemImg(c[1])}" alt="" loading="lazy" onerror="this.remove()">${esc(c[0])}</span>`).join('<span class="rpl">+</span>')}${r[2]?`<span class="rpl">+</span><span class="ic">📜 рецепт ${r[2]}</span>`:''}</div>
  <div style="font-size:13.5px">${esc(r[4])}</div>
  <div class="note"><span class="tag" style="color:${STYLE[r[5]]}">${r[5]}</span> ${r[6]==='*'?'В лавке у всех героев':`В лавке: ${esc(r[6].split(',').join(', '))}`}</div></div>`).join('')}
  <p class="note">Реликвия собирается из предметов лавки, как обычный рецепт. Пул у каждого героя свой — смотри, у кого она есть, прежде чем копить.</p>`;
}
function achHTML(){
  const now=ACH.filter(a=>!a[5]),done=ACH.filter(a=>ACHD[a[0]]).length,rc=Object.values(ROSH).filter(Boolean).length;
  return `<div class="small mut">Выполнено ${done} из ${ACH.length}</div><div class="pbar"><div style="width:${Math.round(done/ACH.length*100)}%"></div></div>
  ${ACH.map(a=>`<div class="ach${ACHD[a[0]]?' done':''}${a[5]?' lat':''}" data-a="${a[0]}"><span class="bx">${ACHD[a[0]]?'✓':''}</span><span class="em">${a[3]}</span><div><b>${esc(a[1])}</b><div class="rw">${esc(a[2])}${a[5]?' · <span style="color:var(--mut)">откроется позже</span>':''}</div>${a[4]?`<div class="tp">${esc(a[4])}</div>`:''}</div></div>`).join('')}
  <h2 style="margin-top:14px">🐲 Baby Roshan: победы на «Короле кукол»+</h2><p class="note" style="margin:-4px 0 0">Отмечай героев, которыми уже победил Кольяччи на «Короле кукол» или выше. ${rc} из ${H.length}.</p>
  <div class="rgrid">${H.map(h=>`<div class="hc${ROSH[h[0]]?' done':''}" data-rh="${esc(h[0])}"><img src="${heroImg(h[1])}" alt="" loading="lazy"><span>${esc(h[0])}</span></div>`).join('')}</div>
  <p class="note">Отметки хранятся только на этом устройстве. Список: ${now.length} достижений доступно сейчас, ещё ${ACH.length-now.length} Valve откроет позже вместе с новыми сложностями и героями.</p>`;
}
function buildHTML(name,i){
  const B=BUILDS[name];if(!B)return '';
  const known=B.filter(b=>b[3]!==null),best=known.length?known.reduce((a,b)=>b[3]>a[3]?b:a):null,worst=known.length>1?known.reduce((a,b)=>b[3]<a[3]?b:a):null;
  const b=B[i],mark=x=>x===best&&x[3]>0?' ★':x===worst&&x[3]<0?' ✕':'';
  const rel=relicsFor(name).filter(r=>r[5]===b[1]||(b[1]==='Поддержка'&&r[5]==='Маг')||(b[1]==='Танк'&&r[5]==='Физ')).slice(0,4);
  const sx=(SOUVX[name]||[]).filter(x=>x[0]!==b[4]&&x[1]!=='skip').slice(0,3);
  return `<div class="bseg">${B.map((x,k)=>`<button data-bi="${k}" class="${k===i?'on':''}">${esc(x[0])}${mark(x)}</button>`).join('')}</div>
  <div class="bcard"><div class="brow"><span class="tag" style="color:${STYLE[b[1]]}">${b[1]}</span><span class="tag">${b[2]}% забегов</span>${b[3]===null?'<span class="tag">мало данных</span>':`<span class="tag" style="color:${b[3]>0.4?'#3ee08a':b[3]<-0.4?'#ff5d7a':'#ffc857'}">${b[3]>0?'+':''}${String(b[3]).replace('.',',')} п.п. к винрейту</span>`}${b===best&&b[3]>0?'<span class="tag" style="color:#ffd77a">★ лучший</span>':''}${b===worst&&b[3]<0?'<span class="tag" style="color:#ff5d7a">✕ худший</span>':''}</div>
  <div style="font-size:13.5px">${esc(b[7])}</div>
  <div class="kv"><i>Прокачка</i>${esc(b[0])} — в приоритете с первых уровней, остальное по ситуации.</div>
  <div class="kv"><i>Примочки</i>На ${esc(b[0])}. В лавке ищи «+25% к другим примочкам предмета» — самая популярная у победителей.</div>
  ${b[4]?`<div class="kv"><i>Стартовый сувенир</i>${esc(b[4])}</div>`:''}
  ${sx.length?`<div class="kv"><i>Сувениры потом</i>${sx.map(x=>esc(x[0])).join(', ')}</div>`:''}
  ${b[5].length?`<div class="kv"><i>Предметы</i>${b[5].map(chip).join('')}</div>`:'<div class="kv"><i>Предметы</i><span class="mut">Данные по предметам этого героя уточняем.</span></div>'}
  ${b[6]?`<div class="kv"><i>Обувь</i>${chip(b[6])}</div>`:''}
  ${rel.length?`<div class="kv"><i>Реликвии под билд</i>${rel.map(r=>`<span class="ic">${esc(r[0])} · ${r[1]}</span>`).join('')}</div>`:''}
  </div><p class="note">★ — лучший по винрейту, ✕ — худший. Разница считается к среднему винрейту этого же героя на сложности «Шут».</p>`;
}
function tierHTML(){
  const by={};H.forEach(h=>{const t=mode==='solo'?h[6]:h[7];(by[t]=by[t]||[]).push(h)});
  return TIERS.filter(t=>by[t]).map(t=>`<div class="tier"><i style="background:${{S:'linear-gradient(135deg,#ffd77a,#d9a441);color:#3a2a05',A:'#8b5cf6',B:'#3b4a7a',C:'#2a3350;color:#9aa3bd',D:'#3a1f2a;color:#ff8fa3','?':'#1a2035;color:#6f789a'}[t]}">${t}</i><div class="tg">${by[t].map(h=>`<div class="hc" data-h="${esc(h[0])}"><img src="${heroImg(h[1])}" alt="" loading="lazy">${SOON.has(h[0])?'':h[8]?`<em>${String(h[8]).replace('.',',')}%</em>`:''}<span>${esc(h[0])}</span></div>`).join('')}</div></div>`).join('');
}
function treeHTML(){
  const p=plan||autoPlan(preset,budget);
  const used=p.reduce((a,n,i)=>a+cost(i,n),0);
  return `<div class="tree">${TREE.map((r,i)=>`<div class="tr"><span>${r[0]}</span>${r[1].map((n,k)=>`<button class="nd${k<p[i]?' on':''}${n[2]>=3?' big':''}" data-r="${i}" data-k="${k}">${n[2]}</button>`).join('')}</div>`).join('')}
  <div class="ninfo" id="ninfo">Нажми на узел — покажем, что он даёт. Узлы берутся по порядку слева направо.</div></div>
  <div class="tbar"><span class="pts${used>budget?' over':''}">${used}/${budget}</span><span class="small mut">очков${used>budget?' — больше бюджета':''} · ${used} очк. стоят ${cogs(used).toLocaleString('ru-RU')} шестерёнок</span></div>
  <div class="tbar">${[6,12,24,40,80].map(b=>`<button class="pbtn${b===budget?' on':''}" data-b="${b}">${b}</button>`).join('')}</div>
  <div class="tbar">${Object.keys(PRESETS).map(k=>`<button class="pbtn${k===preset&&!plan?' on':''}" data-p="${k}">${k}</button>`).join('')}<button class="pbtn" data-clr="1">Сброс</button></div>
  <p class="note">Пресеты — по раскладкам сильных игроков: сначала Ресурсы до доп. жизни, потом Мощь, потом Атака или Заклинания под твоего героя. «Саппорт/танк» на 80 очков: Мощь, Ресурсы, Выживание и Лавка до конца, Скидки 4, Везение 2 — так качают Ларго. Перераспределить очки в игре можно в любой момент.</p>`;
}
function render(){
  const box=document.getElementById('t-event');if(!box)return;
  box.innerHTML=`<style>${css}</style><div class="bal">
  <div class="hero-hd"><span>ТЁМНЫЙ КАРНАВАЛ · АКТ II</span><b>Балаган безумия</b><span style="color:var(--mut);font-weight:600">Кооп на 4 · 15 раундов · финал — Кольяччи</span></div>
  <div class="chips">${[['b-patch','Патч'],['b-tier','Тир-лист'],['b-ach','Достижения'],['b-rel','Реликвии'],['b-gst','Закулисье'],['b-tree','Улучшения'],['b-side','Бонус-раунды'],['b-econ','Экономика'],['b-boss','Боссы']].map(x=>`<span class="chip" data-go="${x[0]}" style="cursor:pointer">${x[1]}</span>`).join('')}</div>
  <h2>📊 Мета сейчас</h2>
  <ul class="lst">
   <li><b>Свежее</b>14–15 декабря: Troll Warlord больше не крутит топоры почти без перезарядки, Ursa и Kez стали сильнее. Закрыли абузы с перекладыванием предметов на Invoker, продажей Dagon и снятием проклятия с примочек у лавки. Подробности ниже.</li>
   <li><b>Самые сильные</b>Legion Commander — единственный в ярусе S. Дальше Largo, Marci, Dark Seer, Oracle и Timbersaw. У Legion Commander, Marci и Largo лучший винрейт за сутки (39–40%).</li>
   <li><b>Самые популярные — не самые сильные</b>Sniper и Lina берут чаще всех, но их винрейт за сутки около 32% — ниже среднего.</li>
   <li><b>Лучше не брать</b>Spirit Breaker (~26%), Ursa и Invoker — ярус D. Из старых героев слабее всех Troll Warlord: его нерфнули.</li>
   <li><b>Новые герои</b>Лучший из новой десятки — Oracle (ярус A), выше среднего Windranger. Bex &amp; Bogg бесплатный, но пока чуть ниже среднего.</li>
   <li><b>На что тратить шестерёнки</b>Legion Commander бесплатный — начни с него. Первые 100 шестерёнок — на Largo или Marci. Первое улучшение — доп. жизнь в ветке «Ресурсы».</li>
  </ul>
  <h2 id="b-patch">🩹 Изменения баланса</h2><p class="note" style="margin:-4px 0 4px">Valve меняет режим без анонсов, всё собрано по файлам игры. Нажми на героя — откроется его карточка.</p><div id="patch">${patchHTML()}</div>
  <p class="note">Тир-лист — по статистике на 14 декабря, до правок 14–15 декабря: Ursa и Kez теперь чуть сильнее, Troll Warlord с Аганимом — слабее. Пересчитаем, когда наберутся новые забеги.</p>
  <h2 id="b-tier">🏆 Тир-лист героев</h2>
  <p class="note" style="margin:0 0 10px">Ярус — сила героя с поправкой на сложность и тиммейтов (14,8 млн забегов, 14 декабря). Цифра на плитке — винрейт за последние сутки на всех сложностях, включая новые, поэтому цифры ниже, чем раньше. Нажми на героя.</p>
  <div id="tiers">${tierHTML()}</div>
  <p class="note" style="margin:-2px 0 0">В карточке героя — 2–4 билда: физический, магический, поддержка или танк, с лучшим и худшим.</p>
  <h2 id="b-ach">👑 Достижения</h2><p class="note" style="margin:-4px 0 8px">Все ${ACH.length} достижений и награды. Нажми, чтобы отметить выполненное.</p><div id="achs">${achHTML()}</div>
  <h2 id="b-rel">🎰 Реликвии</h2><p class="note" style="margin:-4px 0 8px">Рецепты, цена, что дают и у каких героев есть в лавке.</p><div id="rels">${relicHTML()}</div>
  <h2 id="b-gst">🎭 Закулисье</h2><p class="note" style="margin:-4px 0 8px">Гости между раундами: что дают и стоит ли брать.</p>
  ${GUESTS.map(g=>`<div class="gst"><div class="t"><div><b>${esc(g[0])}</b><div class="w">${esc(g[1])}${g[2]&&g[2]!=='—'?' · '+esc(g[2]):''}</div></div><span class="v" style="background:${VERD[g[5]][1]}22;color:${VERD[g[5]][1]}">${VERD[g[5]][0]}</span></div><p>${esc(g[3])}</p><div class="tip">${esc(g[4])}</div></div>`).join('')}
  <h2 id="b-tree">⚙️ Странный обмен</h2><p class="note" style="margin:-4px 0 8px">Планировщик улучшений: выбери бюджет очков и пресет или собери своё.</p><div id="tree">${treeHTML()}</div>
  <h2 id="b-side">🎪 Бонусные раунды</h2><ul class="lst">${SIDE.map(s=>`<li><b>${esc(s[0])}</b>${esc(s[1])}</li>`).join('')}</ul>
  <h2 id="b-econ">💰 Экономика</h2><ul class="lst">${ECON.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
  <h2>💀 Сложности</h2><div class="card" style="padding:6px 10px"><table class="dtab"><tr><th>Уровень</th><th>Жизнь в лавке</th><th>Перенос золота</th></tr>${DIFF.map(d=>`<tr><td><b>${d[0]}</b> <span class="mut small">${d[1]}</span></td><td>${d[2]}</td><td>${d[3]}</td></tr>`).join('')}</table></div>
  <ul class="lst">${DFX.map(d=>`<li><b>${d[0]}</b>${esc(d[1])}</li>`).join('')}</ul><p class="note">Каждая ступень включает правила всех предыдущих. Победа над Кольяччи открывает следующую сложность. Курьер Cosmic Chaos Baby Roshan — за победу каждым героем на «Короле кукол» и выше. Каждая ступень: врагам +9% здоровья и +6% урона (на «Безумии» — треть от этого за уровень). Шестерёнок за забег +10% за каждую ступень выше «Клоуна», максимум +100%.</p>
  <h2 id="b-boss">👹 Боссы</h2><ul class="lst">${BOSS.map(s=>`<li><b>${esc(s[0])}</b>${esc(s[1])}</li>`).join('')}</ul>
  <p class="note" style="margin-top:14px">Статистика: винрейт за сутки — statsdota.com (~48 тыс. забегов, 14 дек), ярусы — dotacounterpick.com (14,8 млн забегов, 14 дек). Билды и реликвии — battlepass.ru (5 дек); достижения — esports.ru, cyber.sports.ru. Механики — разборы по файлам игры (battlepass.ru, teamsmurf.com). Тихий патч — по игре и обзорам игроков. Обновлено 15 декабря.</p>
  </div>`;
  bind(box);
}
function bind(box){
  box.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{haptic();mode=b.dataset.m;try{localStorage.setItem('wb_bal_mode',mode)}catch(e){};box.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===b));box.querySelector('#tiers').innerHTML=tierHTML();bindTiers(box)});
  box.querySelectorAll('[data-go]').forEach(c=>c.onclick=()=>{haptic();const e=document.getElementById(c.dataset.go);e&&e.scrollIntoView({behavior:'smooth',block:'start'})});
  bindTiers(box);bindTree(box);bindAch(box);bindRel(box);
  box.querySelectorAll('[data-ph]').forEach(e=>e.onclick=()=>{haptic();openHero(e.dataset.ph)});
}
function bindAch(box){const a=box.querySelector('#achs');
  a.querySelectorAll('[data-a]').forEach(e=>e.onclick=()=>{haptic();ACHD[e.dataset.a]=!ACHD[e.dataset.a];saveA();a.innerHTML=achHTML();bindAch(box)});
  a.querySelectorAll('[data-rh]').forEach(e=>e.onclick=()=>{haptic();ROSH[e.dataset.rh]=!ROSH[e.dataset.rh];saveA();a.innerHTML=achHTML();bindAch(box)})}
function bindRel(box){const r=box.querySelector('#rels');r.querySelector('#rsel').onchange=e=>{rhero=e.target.value;r.innerHTML=relicHTML();bindRel(box)}}
function bindTiers(box){box.querySelectorAll('.hc').forEach(c=>c.onclick=()=>{haptic();openHero(c.dataset.h)})}
function bindTree(box){
  const t=box.querySelector('#tree');
  t.querySelectorAll('.nd').forEach(n=>n.onclick=()=>{haptic();const r=+n.dataset.r,k=+n.dataset.k;
    const p=(plan||autoPlan(preset,budget)).slice();p[r]=p[r]===k+1?k:k+1;plan=p;
    const x=TREE[r][1][k];t.innerHTML=treeHTML();t.querySelector('#ninfo').innerHTML=`<b>${esc(TREE[r][0])} · ${esc(x[0])}</b> — ${esc(x[1])} · ${x[2]} очк.`;bindTree(box)});
  t.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{haptic();budget=+b.dataset.b;plan=null;t.innerHTML=treeHTML();bindTree(box)});
  t.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{haptic();preset=b.dataset.p;plan=null;t.innerHTML=treeHTML();bindTree(box)});
  t.querySelectorAll('[data-clr]').forEach(b=>b.onclick=()=>{haptic();plan=[0,0,0,0,0,0,0,0];t.innerHTML=treeHTML();bindTree(box)});
}
function openHero(name){
  const h=H.find(x=>x[0]===name);if(!h)return;const sv=SOUV[name]||[];
  const s=document.createElement('div');s.className='sheet';
  s.innerHTML=`<div><img class="hp" src="${heroImg(h[1])}" alt="">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><div style="font-family:'Russo One';font-size:22px">${esc(h[0])}</div><button class="pbtn" data-x>✕</button></div>
  <div class="chips"><span class="chip">${ATTR[h[2]]}</span><span class="chip">${esc(h[4])}</span><span class="chip">${SOON.has(h[0])?'Пока закрыт — откроется позже':h[3]?'Бесплатно':'100 шестерёнок'}</span>${h[6]!=='?'?`<span class="chip">Соло: ${h[6]} · Пати: ${h[7]}</span>`:''}</div>
  ${h[8]?`<div class="chips"><span class="chip" style="color:${h[8]>=50?'#3ee08a':h[8]<45?'#ff5d7a':'#ffc857'}">Винрейт ${String(h[8]).replace('.',',')}%</span><span class="chip">${h[9].toLocaleString('ru-RU')} забегов</span>${h[10]?`<span class="chip">Скилл билда: ${esc(h[10])}</span>`:''}</div>`:''}
  <p style="margin:12px 0">${esc(h[5])}</p>${h[10]?`<p class="note">Главный скилл — тот, в который большинство игроков вкладывает примочки и сувениры.</p>`:''}
  ${patchHTML(name)}${skillHTML(name)}
  ${BUILDS[name]?`<h2 style="margin-top:6px">🛠 Билды</h2><div id="hb">${buildHTML(name,0)}</div>`:''}
  ${(()=>{const X=SOUVX[name]||[],seen=new Set(X.map(x=>x[0]));const rest=sv.filter(x=>!seen.has(x[0]));
   if(!X.length&&!rest.length)return '<p class="note">Личные сувениры этого героя добавим, как только соберём данные.</p>';
   return `<h2 style="margin-top:12px">🎁 Сувениры</h2>${X.map(x=>`<div class="sv"><b>${esc(x[0])} <span class="v" style="font-size:10.5px;padding:2px 7px;border-radius:6px;background:${VERD[x[1]][1]}22;color:${VERD[x[1]][1]}">${VERD[x[1]][0]}</span></b>${esc(x[2])}</div>`).join('')}${rest.map(x=>`<div class="sv"><b>${esc(x[0])}</b>${esc(x[1])}</div>`).join('')}
   <h2 style="margin-top:12px;font-size:15px">Общие сувениры</h2>${SOUV_ALL.map(x=>`<div class="sv"><b>${esc(x[0])} <span class="v" style="font-size:10.5px;padding:2px 7px;border-radius:6px;background:${VERD[x[1]][1]}22;color:${VERD[x[1]][1]}">${VERD[x[1]][0]}</span></b>${esc(x[2])}</div>`).join('')}
   <p class="note">Помятыш на старте предлагает 1 личный сувенир из 3 — бери стартовый сувенир своего билда. После 4-го и 9-го раунда у него можно обменять свой сувенир на примочку к нему или любой другой — на новый сувенир.</p>`})()}
  ${primHTML(name)}
  ${(()=>{const R=relicsFor(name);return R.length?`<h2 style="margin-top:12px">🎰 Реликвии в лавке (${R.length})</h2><div>${R.map(r=>`<span class="ic">${esc(r[0])} · ${r[1]}</span>`).join('')}</div>`:''})()}
  </div>`;
  s.onclick=e=>{if(e.target===s||e.target.closest('[data-x]'))s.remove()};document.body.appendChild(s);
  const hb=s.querySelector('#hb');const bb=()=>hb.querySelectorAll('[data-bi]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();haptic();hb.innerHTML=buildHTML(name,+b.dataset.bi);bb()});if(hb)bb();
}
window.renderEvent=render;
})();

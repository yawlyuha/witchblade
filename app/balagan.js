/* Witchblade · помощник по «Балагану безумия» (Тёмный карнавал, акт II).
   Данные собраны из открытых гайдов по файлам игры (battlepass.ru, teamsmurf.com, cybersport.ru, cyber.sports.ru)
   и из игры; тексты наши. Тир-лист — ранняя оценка редакции, будет обновляться. */
(function(){
const H=[ // [имя, short, атрибут, бесплатно?, роль, заметка, тир соло, тир пати, винрейт %, забегов, главный скилл билда]
 ['Largo','largo','str',0,'Поддержка, танк','Лучший винрейт режима с большим отрывом и меньше всех смертей за забег. Держит пати живой — первая покупка за шестерёнки.','S','S',60.6,2367,'Croak of Genius'],
 ['Legion Commander','legion_commander','str',1,'Танк, боссы','Лучшая из бесплатных: лечит союзников, ульта в режиме усиливает всю команду. Сильнее всего на сложных уровнях.','S','S',52.5,13748,'Gladiators, Unite!'],
 ['Venomancer','venomancer','uni',0,'Зачистка, поддержка','Яд и варды сами чистят волны, мало умирает. Один из самых недооценённых героев режима.','S','S',51.8,4227,'Noxious Plague'],
 ['Muerta','muerta','int',0,'Урон','Самый частый совет на первые 100 шестерёнок. Стабильный урон с руки, хорошо масштабируется.','S','A',50.1,6747,'Gunslinger'],
 ['Timbersaw','shredder','str',1,'Танк, зачистка','Крепкий фронт и меньше всех смертей среди бесплатных. Главное — хватило бы маны: бери примочки на Chakram.','A','A',50.1,10340,'Chakram'],
 ['Gyrocopter','gyrocopter','agi',1,'Урон, зачистка','Самый популярный герой режима. Flak Cannon чистит любые пачки, но сам по себе хрупкий — нужен танк рядом.','A','A',49.4,18098,'Flak Cannon'],
 ['Sniper','sniper','agi',0,'Урон с дистанции','Самый пикаемый платный герой. Стреляет из-за спин, к концу забега машина урона.','A','A',48.5,13257,'Take Aim'],
 ['Hoodwink','hoodwink','agi',1,'Урон по капитанам','Мало умирает и наносит много урона при хороших сувенирах. Сильна на дистанции.','A','A',47.8,7978,'Acorn Shot'],
 ['Dark Seer','dark_seer','int',1,'Поддержка, танк','Собирает крипов в кучу и баффает команду. В пати полезнее, чем в соло.','B','A',47.7,8442,'Ion Shell'],
 ['Lina','lina','int',1,'Урон по боссам','Второй по популярности герой. Хороший урон, но хрупкая — играй от Fiery Soul.','A','A',47.3,16235,'Fiery Soul'],
 ['Kunkka','kunkka','str',1,'Танк, зачистка','Контроль толпы через Torrent и Ghostship, неплохо держит урон.','A','B',46.3,11713,'Ghostship'],
 ['Mirana','mirana','agi',0,'Урон, контроль','Неплохой винрейт, но мало данных. Играют через Solar Flare.','B','B',48.5,1615,'Solar Flare'],
 ['Axe','axe','str',0,'Танк','Агрит толпу, но урона мало — по статистике ниже среднего. Фокус на выживаемость.','B','B',46.3,8282,'Counter Helix'],
 ['Troll Warlord','troll_warlord','agi',0,'Урон, танк','Керри с запасом живучести. Сувенир на продление ульты за убийства — главная сила.','B','B',46.3,4817,'Fervor'],
 ['Marci','marci','uni',0,'Ближний урон','Хороший урон по одиночным целям, с толпами хуже.','B','B',45.3,1602,'Unleash'],
 ['Snapfire','snapfire','uni',0,'Урон по площади','Ниже среднего по статистике. Если брать — через Lil’ Shredder.','B','B',44.4,1900,'Lil’ Shredder'],
 ['Crystal Maiden','crystal_maiden','int',1,'Мана, урон','Ранние гайды её хвалили, но по реальной статистике — самая слабая из бесплатных. В пати ещё полезна маной.','C','B',43.0,8573,'Freezing Field'],
 ['Kez','kez','agi',0,'Ближний урон','Сложный, винрейт ниже среднего. Не лучшая трата шестерёнок.','C','C',42.5,2385,'Falcon Rush'],
 ['Techies','techies','uni',0,'Урон по площади','Один из худших по винрейту. Только если очень хочется.','C','C',40.9,1769,'Proximity Mines'],
 ['Void Spirit','void_spirit','uni',0,'Мобильный урон','Худший винрейт режима. Шестерёнки лучше потратить на другого.','C','C',39.8,2431,'Astral Step'],
 ['Invoker','invoker','int',0,'Урон','Пока закрыт в игре.','?','?',0,0,''],
 ['Ursa','ursa','agi',0,'Урон по боссам','Пока закрыт в игре.','?','?',0,0,''],
 ['Dazzle','dazzle','uni',0,'Поддержка, хил','Пока закрыт в игре.','?','?',0,0,''],
 ['Spirit Breaker','spirit_breaker','str',0,'Инициатор','Пока закрыт в игре.','?','?',0,0,''],
 ['Arc Warden','arc_warden','uni',0,'Урон','Пока закрыт в игре.','?','?',0,0,''],
 ['Oracle','oracle','int',0,'Поддержка, хил','Пока закрыт в игре.','?','?',0,0,''],
 ['Keeper of the Light','keeper_of_the_light','int',0,'Поддержка, мана','Пока закрыт в игре.','?','?',0,0,''],
 ['Windranger','windrunner','uni',0,'Урон','Пока закрыт в игре.','?','?',0,0,''],
 ['Mars','mars','str',0,'Танк, контроль','Пока закрыт в игре.','?','?',0,0,'']
];
const SOUV={ // личные сувениры героя: [название, что делает]
 'Crystal Maiden':[['Arctic Coat','Freezing Field с 1-го уровня, +1 уровень, поле можно двигать'],['Frosty Locket','Crystal Nova на всю карту, союзники внутри получают барьер'],['Chilling Cane','Режим: заклинания дороже по мане, но бьют сильнее']],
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
 'Snapfire':[['Autocannon','Во время ульты сам стреляет Scatterblast'],['Dragon Shells','2 заряда Scatterblast, враги горят в магме']],
 'Techies':[['Cluster Charge','Sticky Bomb выпускает ещё 2 бомбы'],['Bombastic Ordnance','Мины с 1-го уровня и прыжок к ним']],
 'Invoker':[['Buluphont’s Aureal Halo','Deafening Blast во все стороны'],['Gaster’s Focusing Lens','Alacrity дольше, атаки союзников пускают огненные шары']],
 'Keeper of the Light':[['Celestial Saddle','Illuminate накладывает Solar Bind']],
 'Oracle':[['Fatespinner’s Threads','Урон, отменённый Fate’s Edict, отражается'],['Flameweaver’s Spark','Каждый скилл дополнительно кастует Purifying Flames']],
 'Dazzle':[['Dezun Charm','Shadow Wave вешает физический барьер'],['Gravedigger’s Cloak','Под Shallow Grave лечишься за каждого убитого крипа']],
 'Arc Warden':[['Attunement Core','Двойник без штрафов и на 6 с дольше'],['Double Bubble','2 заряда Magnetic Field, бонусы складываются']],
 'Kez':[['Adept’s Talon','Парирование любого урона, 50% вампиризма с парирований']],
 'Spirit Breaker':[['Frenzied Whistle','Charge сам перезапускается на дальнего врага, до 2 раз'],['Heavy Dice','Шанс повторного баша по той же цели']],
 'Troll Warlord':[['Berserker’s Kit','Whirling Axes всегда с эффектами Berserker’s Rage']],
 'Ursa':[['Bear Scout’s Sash','Fury Swipes призывает 3 неуязвимых медведей'],['Dirty Claws','Earthshock вешает заряды Fury Swipes']],
 'Void Spirit':[['Dimensional Blade','Astral Step с 1-го уровня + длинный клив'],['Aether Echoes','Телепорты оставляют стягивающих двойников']],
 'Windranger':[['Behemoth’s Sinew','Каждый крип от Powershot навсегда усиливает его'],['Bladed Fletchettes','Windrun становится аурой для союзников']]
};
const GUESTS=[ // [имя, когда, цена, что делает, совет, вердикт]
 ['Помятыш · старт','Парадная, до 1-го раунда','бесплатно','Выбор 1 сувенира из 3: один под твоего героя, два общих.','Бери тот, что усиливает твою главную способность. С Шута встречаются «жуткие» примочки с минусами — читай описание.','take'],
 ['Помятыш · после боссов','Вместо лавки после 4-го и 9-го раунда','бесплатно','Сувенир, примочка на сувенир (редкая, позже легендарная) или обмен сувенира.','Сувенир один — бери примочку на него. Несколько — примочка ляжет на случайный.','take'],
 ['Проносчик','Середина забега','1200','Забирает предмет и через 3 раунда возвращает со всеми пустыми гнёздами заполненными.','Отдавай предмет с пустыми гнёздами, без которого протянешь 3 раунда.','take'],
 ['Ковщик','Середина забега','1200','Перековывает все примочки предмета под одну способность.','Неси предмет, где примочки «раскиданы» по разным скиллам, выбирай главный.','take'],
 ['Дитто','Середина забега','1600','Копирует одну случайную примочку предмета.','Лучше после Ковщика — тогда копия точно ляжет на главный скилл.','maybe'],
 ['Дузя','Середина забега','1000 / 2000','Усилитель примочек (1000) или +1 заряд активному предмету (2000).','Усилитель — в предмет с лучшими примочками. Заряд — только для ключевой активки.','maybe'],
 ['Recycleseus','Между раундами','500','Разбирает предмет и возвращает все его примочки.','Перед продажей предмета с хорошими примочками.','maybe'],
 ['Асмодель','Раунды 2–13','1 жизнь','Забирает ячейку жизни: взамен золото, примочка Hexed Bargain (−10% цен, −15% маны) или Unwavering Condition.','Почти всегда мимо: жизнь потом стоит 500–800 и спасает забег.','skip'],
 ['Яйкин','С Джокера, раунды 1 и 6','—','Яйцо «удвой или проиграй»: −25% лечения носителю, бьётся при смерти. Донёс до босса — золото всей пати.','Отдай тому, кто реже всех умирает.','maybe'],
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
 'С Джокера перезарядки между раундами не сбрасываются.'
];
const DIFF=[['Клоун','Clown','500','100%'],['Джокер','Joker','600','95%'],['Шут','Jester','700','90%'],['Арлекин','Harlequin','800','85%'],['Король-кукловод','Puppet King','800','80%'],['Безумие','Insanity','800','75%']];
const BOSS=[['Раунд 4 · один из трёх','Автоматон Пагны, автоматон Тайдхантера, автоматон Лайфстилера'],['Раунд 9 · один из трёх','Автоматон Лича, автоматон Свена, автоматон Морфлинга'],['Раунды 14–15','Кольяччи, Король-кукловод — финал и «Бис» во второй форме']];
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
 'Выживание':[1,1,1,1,0,0,0,0,4,4,4,4,1,1,1,1,4,4,4,4,0,0,6,6,6,6,0,0,2,2,2,3,3,3,5,5,5,5,6,6,6,6,7,7,7]
};
function autoPlan(name,budget){const p=[0,0,0,0,0,0,0,0];let left=budget;
  const take=r=>{if(p[r]>=8)return false;const c=TREE[r][1][p[r]][2];if(c>left)return false;p[r]++;left-=c;return true};
  PRESETS[name].forEach(take);let more=true;while(more&&left>0){more=false;for(let r=0;r<8;r++)if(take(r))more=true}return p}
const SOON=new Set(['Invoker','Ursa','Dazzle','Spirit Breaker','Arc Warden','Oracle','Keeper of the Light','Windranger','Mars']);
const cost=(r,n)=>TREE[r][1].slice(0,n).reduce((a,x)=>a+x[2],0);
const cogs=n=>20*n+n*(n-1);
const TIERS=['S','A','B','C','?'],TLBL={S:'Лучшие',A:'Сильные',B:'Средние',C:'Слабые','?':'Скоро'};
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
.note{font-size:12px;color:var(--mut);margin-top:6px}`;

function tierHTML(){
  const by={};H.forEach(h=>{const t=mode==='solo'?h[6]:h[7];(by[t]=by[t]||[]).push(h)});
  return TIERS.filter(t=>by[t]).map(t=>`<div class="tier"><i style="background:${{S:'linear-gradient(135deg,#ffd77a,#d9a441);color:#3a2a05',A:'#8b5cf6',B:'#3b4a7a',C:'#2a3350;color:#9aa3bd','?':'#1a2035;color:#6f789a'}[t]}">${t}</i><div class="tg">${by[t].map(h=>`<div class="hc" data-h="${esc(h[0])}"><img src="${heroImg(h[1])}" alt="" loading="lazy">${SOON.has(h[0])?'':h[8]?`<em>${String(h[8]).replace('.',',')}%</em>`:''}<span>${esc(h[0])}</span></div>`).join('')}</div></div>`).join('');
}
function treeHTML(){
  const p=plan||autoPlan(preset,budget);
  const used=p.reduce((a,n,i)=>a+cost(i,n),0);
  return `<div class="tree">${TREE.map((r,i)=>`<div class="tr"><span>${r[0]}</span>${r[1].map((n,k)=>`<button class="nd${k<p[i]?' on':''}${n[2]>=3?' big':''}" data-r="${i}" data-k="${k}">${n[2]}</button>`).join('')}</div>`).join('')}
  <div class="ninfo" id="ninfo">Нажми на узел — покажем, что он даёт. Узлы берутся по порядку слева направо.</div></div>
  <div class="tbar"><span class="pts${used>budget?' over':''}">${used}/${budget}</span><span class="small mut">очков${used>budget?' — больше бюджета':''} · ${used} очк. стоят ${cogs(used).toLocaleString('ru-RU')} шестерёнок</span></div>
  <div class="tbar">${[6,12,24,40,80].map(b=>`<button class="pbtn${b===budget?' on':''}" data-b="${b}">${b}</button>`).join('')}</div>
  <div class="tbar">${Object.keys(PRESETS).map(k=>`<button class="pbtn${k===preset&&!plan?' on':''}" data-p="${k}">${k}</button>`).join('')}<button class="pbtn" data-clr="1">Сброс</button></div>
  <p class="note">Пресеты — по раскладкам сильных игроков: сначала Ресурсы до доп. жизни, потом Мощь, потом Атака или Заклинания под твоего героя. Перераспределить очки в игре можно в любой момент.</p>`;
}
function render(){
  const box=document.getElementById('t-event');if(!box)return;
  box.innerHTML=`<style>${css}</style><div class="bal">
  <div class="hero-hd"><span>ТЁМНЫЙ КАРНАВАЛ · АКТ II</span><b>Балаган безумия</b><span style="color:var(--mut);font-weight:600">Кооп на 4 · 15 раундов · финал — Кольяччи</span></div>
  <div class="chips">${[['b-tier','Тир-лист'],['b-gst','Закулисье'],['b-tree','Улучшения'],['b-side','Бонус-раунды'],['b-econ','Экономика'],['b-boss','Боссы']].map(x=>`<span class="chip" data-go="${x[0]}" style="cursor:pointer">${x[1]}</span>`).join('')}</div>
  <h2>📊 Мета сейчас</h2>
  <ul class="lst">
   <li><b>Самые сильные</b>Largo (60,6% побед), Legion Commander (52,5%), Venomancer (51,8%). У Ларго ещё и меньше всех смертей за забег.</li>
   <li><b>Самые популярные — не самые сильные</b>Gyrocopter и Lina берут чаще всех, но их винрейт около среднего (49% и 47%).</li>
   <li><b>Лучше не брать</b>Void Spirit (39,8%), Techies (40,9%), Kez (42,5%). Из бесплатных слабее всех Crystal Maiden (43%).</li>
   <li><b>На что тратить шестерёнки</b>Первые 100 — на Largo или Muerta. Первое улучшение — доп. жизнь в ветке «Ресурсы».</li>
   <li><b>Что собирают победители</b>Aghanim’s Scepter и Daedalus есть у трети игроков к концу забега. Самые популярные примочки — «+25% к другим примочкам предмета» и «+25% к статам предмета».</li>
  </ul>
  <h2 id="b-tier">🏆 Тир-лист героев</h2>
  <div class="seg2"><button data-m="solo" class="${mode==='solo'?'on':''}">Соло</button><button data-m="party" class="${mode==='party'?'on':''}">Пати</button></div>
  <p class="note" style="margin:0 0 10px">По реальной статистике ~36 000 забегов (винрейт = победа над Кольяччи) и оценкам игроков. Цифра на плитке — винрейт. Соло/пати отличаются для героев, которым нужна команда. Нажми на героя.</p>
  <div id="tiers">${tierHTML()}</div>
  <h2 id="b-gst">🎭 Закулисье</h2><p class="note" style="margin:-4px 0 8px">Гости между раундами: что дают и стоит ли брать.</p>
  ${GUESTS.map(g=>`<div class="gst"><div class="t"><div><b>${esc(g[0])}</b><div class="w">${esc(g[1])}${g[2]&&g[2]!=='—'?' · '+esc(g[2]):''}</div></div><span class="v" style="background:${VERD[g[5]][1]}22;color:${VERD[g[5]][1]}">${VERD[g[5]][0]}</span></div><p>${esc(g[3])}</p><div class="tip">${esc(g[4])}</div></div>`).join('')}
  <h2 id="b-tree">⚙️ Странный обмен</h2><p class="note" style="margin:-4px 0 8px">Планировщик улучшений: выбери бюджет очков и пресет или собери своё.</p><div id="tree">${treeHTML()}</div>
  <h2 id="b-side">🎪 Бонусные раунды</h2><ul class="lst">${SIDE.map(s=>`<li><b>${esc(s[0])}</b>${esc(s[1])}</li>`).join('')}</ul>
  <h2 id="b-econ">💰 Экономика</h2><ul class="lst">${ECON.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
  <h2>💀 Сложности</h2><div class="card" style="padding:6px 10px"><table class="dtab"><tr><th>Уровень</th><th>Жизнь в лавке</th><th>Перенос золота</th></tr>${DIFF.map(d=>`<tr><td><b>${d[0]}</b> <span class="mut small">${d[1]}</span></td><td>${d[2]}</td><td>${d[3]}</td></tr>`).join('')}</table></div>
  <p class="note">Победа над Кольяччи открывает следующую сложность. Курьер Cosmic Chaos Baby Roshan — за победу на Арлекине и выше.</p>
  <h2 id="b-boss">👹 Боссы</h2><ul class="lst">${BOSS.map(s=>`<li><b>${esc(s[0])}</b>${esc(s[1])}</li>`).join('')}</ul>
  <p class="note" style="margin-top:14px">Статистика: statsdota.com (36 665 забегов, 4 дек), battlepass.ru (сложность «Шут», 5 дек). Механики — разборы по файлам игры (battlepass.ru, teamsmurf.com). Обновлено 5 декабря.</p>
  </div>`;
  bind(box);
}
function bind(box){
  box.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{haptic();mode=b.dataset.m;try{localStorage.setItem('wb_bal_mode',mode)}catch(e){};box.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===b));box.querySelector('#tiers').innerHTML=tierHTML();bindTiers(box)});
  box.querySelectorAll('[data-go]').forEach(c=>c.onclick=()=>{haptic();const e=document.getElementById(c.dataset.go);e&&e.scrollIntoView({behavior:'smooth',block:'start'})});
  bindTiers(box);bindTree(box);
}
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
  ${sv.length?`<h2 style="margin-top:6px">Личные сувениры</h2>${sv.map(x=>`<div class="sv"><b>${esc(x[0])}</b>${esc(x[1])}</div>`).join('')}<p class="note">Помятыш на старте предлагает 1 личный сувенир из 3. Бери тот, что усиливает твою главную способность.</p>`:'<p class="note">Личные сувениры этого героя добавим, как только соберём данные.</p>'}
  </div>`;
  s.onclick=e=>{if(e.target===s||e.target.closest('[data-x]'))s.remove()};document.body.appendChild(s);
}
window.renderEvent=render;
})();

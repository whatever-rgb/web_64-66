import type { Item } from '~/types'

export const items: Item[] = [
  {
    "id": 1,
    "slug": "basic-magazine",
    "name_ru": "Увеличенный магазин",
    "name_en": "Extended Magazine",
    "category": "weapon",
    "cost": 800,
    "tier": 1,
    "description": "Бонусы предмета: Макс. боезапас: 30%; Урон от оружия: 8%.",
    "stats": [
      "Макс. боезапас: 30%",
      "Урон от оружия: 8%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/extended-magazine-1548066885.png"
  },
  {
    "id": 4,
    "slug": "monster-rounds",
    "name_ru": "Чудовищные патроны",
    "name_en": "Monster Rounds",
    "category": "weapon",
    "cost": 800,
    "tier": 1,
    "description": "Бонусы предмета: Урон от оружия по всем, кроме героев: 25%; Сопротивляемость пулям (ото всех, кроме героев): 25%; Восстановление вне боя: 1.",
    "stats": [
      "Урон от оружия по всем, кроме героев: 25%",
      "Сопротивляемость пулям (ото всех, кроме героев): 25%",
      "Восстановление вне боя: 1"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/monster-rounds-1009965641.png"
  },
  {
    "id": 16,
    "slug": "cultist-sacrifice",
    "name_ru": "Жертвенный ритуал",
    "name_en": "Cultist Sacrifice",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Вы поглощаете выбранное существо, не являющееся героем, получая бонусные души в размере 170% и мощный долгосрочный положительный эффект.",
    "stats": [
      "Восстановление вне боя: 2",
      "Урон от оружия по всем, кроме героев: 30%",
      "Сопротивляемость пулям (ото всех, кроме героев): 30%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/cultist-sacrifice-709540378.png"
  },
  {
    "id": 17,
    "slug": "tesla-bullets",
    "name_ru": "Тесла-пули",
    "name_en": "Tesla Bullets",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "У ваших выстрелов есть шанс поразить цель электричеством. Электрический заряд также отскочит на ближайшего к цели врага.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/tesla-bullets-811521119.png"
  },
  {
    "id": 18,
    "slug": "capacitor",
    "name_ru": "Конденсатор",
    "name_en": "Capacitor",
    "category": "weapon",
    "cost": 6400,
    "tier": 4,
    "description": "Вы выпускаете снаряд, наносящий\nурон и накладывающий сильное замедление, которое постепенно развеивается. Цель также не может использовать выносливость, а на её предметы и умения, связанные с движением, накладывается безмолвие.",
    "stats": [
      "Скорострельность: 5%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/capacitor-710436191.png"
  },
  {
    "id": 19,
    "slug": "hollow-point",
    "name_ru": "Разрывник",
    "name_en": "Hollow Point",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Когда у вас более 65% здоровья, вы наносите дополнительный урон от оружия, а ваши пули снижают сопротивляемость пулям у врагов.",
    "stats": [
      "Восстановление вне боя: 4.5",
      "Бонус к здоровью: 125"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/hollow-point-2678489038.png"
  },
  {
    "id": 20,
    "slug": "opening-rounds",
    "name_ru": "Вскрывающие патроны",
    "name_en": "Opening Rounds",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Повышает урон от оружия, наносимый врагам, у которых больше 50% здоровья.",
    "stats": [
      "Скорость пуль: 60%",
      "Урон от оружия: 8%",
      "Спиритическая мощь: 7"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/opening-rounds-2064029594.png"
  },
  {
    "id": 21,
    "slug": "high-velocity-rounds",
    "name_ru": "Скоростные патроны",
    "name_en": "High-Velocity Rounds",
    "category": "weapon",
    "cost": 800,
    "tier": 1,
    "description": "Бонусы предмета: Скорость пуль: 45%; Урон от оружия: 8%.",
    "stats": [
      "Скорость пуль: 45%",
      "Урон от оружия: 8%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/high-velocity-rounds-3077079169.png"
  },
  {
    "id": 9,
    "slug": "melee-lifesteal",
    "name_ru": "Ударная кража здоровья",
    "name_en": "Melee Lifesteal",
    "category": "vitality",
    "cost": 800,
    "tier": 1,
    "description": "Ваша следующая атака ближнего боя лечит вас.\n\nЛечение от существ, не являющихся героями, эффективно на 30%.\nМножитель времени перезарядки составляет 1.5 при нанесении лёгких ударов ближнего боя.",
    "stats": [
      "Урон в ближнем бою: 12%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/melee-lifesteal-1437614329.png"
  },
  {
    "id": 22,
    "slug": "rebuttal",
    "name_ru": "Отпор",
    "name_en": "Rebuttal",
    "category": "vitality",
    "cost": 800,
    "tier": 1,
    "description": "В случае успешного парирования атаки вражеского героя вы лечите себя на объём, соответствующий парированному урону, отражаете этот урон на цель и получаете временный бонус к наносимому урону.",
    "stats": [
      "Время перезарядки парирования: 1.25с.",
      "Сопротивляемость в ближнем бою: 18%",
      "Бонус к здоровью: 75"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/rebuttal-4204808176.png"
  },
  {
    "id": 23,
    "slug": "counterspell",
    "name_ru": "Контрчары",
    "name_en": "Counterspell",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Ваше следующее парирование защитит вас от урона и эффектов вражеских умений и предметов. При успешном парировании умения вы получите\nлечение и бонусы к скорости передвижения и спиритической мощи.",
    "stats": [
      "Бонус к здоровью: 50",
      "Спиритическая мощь: 5"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/counterspell-1414025773.png"
  },
  {
    "id": 24,
    "slug": "weighted-shots",
    "name_ru": "Утяжелённые выстрелы",
    "name_en": "Weighted Shots",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Ваши пули накладывают на врагов накапливаемое снижение скорости передвижения.",
    "stats": [
      "Урон от оружия: 30%",
      "Сопр. отриц. эффектам: 22%",
      "Восстановление выносливости: -14%",
      "Скорость передвижения: -0.5mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/weighted-shots-3791587546.png"
  },
  {
    "id": 3,
    "slug": "close-quarters",
    "name_ru": "Ближняя дистанция",
    "name_en": "Close Quarters",
    "category": "weapon",
    "cost": 800,
    "tier": 1,
    "description": "Когда цель выстрелов находится на малой дальности, вы наносите больше урона оружием.",
    "stats": [
      "Сопротивляемость в ближнем бою: 20%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/close-quarters-1342610602.png"
  },
  {
    "id": 25,
    "slug": "long-range",
    "name_ru": "Дальняя дистанция",
    "name_en": "Long Range",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Вы наносите больше урона оружием, когда цель находится за пределами минимальной дальности.",
    "stats": [
      "Эффективная дальность оружия: 8%",
      "Скорость бега: 0.75mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/long-range-3331811235.png"
  },
  {
    "id": 26,
    "slug": "slowing-bullets",
    "name_ru": "Замедляющие пули",
    "name_en": "Slowing Bullets",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Ваши пули накладывают на врагов накапливаемое снижение скорости передвижения.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/slowing-bullets-393974127.png"
  },
  {
    "id": 27,
    "slug": "inhibitor",
    "name_ru": "Ограничитель",
    "name_en": "Inhibitor",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Ваши пули накладывают на цель накапливаемый эффект, который снижает наносимый ею урон и её лечение.",
    "stats": [
      "Урон от оружия: 10%",
      "Бонус к здоровью: 150"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/inhibitor-2037039379.png"
  },
  {
    "id": 28,
    "slug": "spirit-shredder",
    "name_ru": "Душегубные пули",
    "name_en": "Spirit Shredder",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Ваши пули накладывают на цель эффект, снижающий её сопротивляемость спиритизму и дающий вам и вашим союзникам кражу здоровья жертвы спиритизмом.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/spirit-shredder-1144549437.png"
  },
  {
    "id": 29,
    "slug": "heroic-aura",
    "name_ru": "Героическая аура",
    "name_en": "Heroic Aura",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Даёт сопротивляемость пулям союзникам поблизости.",
    "stats": [
      "Скорость бега: 1.5mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/heroic-aura-2108215830.png"
  },
  {
    "id": 30,
    "slug": "silence-wave",
    "name_ru": "Волна безмолвия",
    "name_en": "Silence Wave",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "Вы выпускаете расширяющийся снаряд, который ненадолго накладывает на врагов безмолвие и наносит урон при попадании.\n\nБезмолвие не прерывает подготавливаемые умения.",
    "stats": [
      "Бонус к здоровью: 90"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/silence-wave-619484391.png"
  },
  {
    "id": 31,
    "slug": "silencer",
    "name_ru": "Глушитель",
    "name_en": "Silencer",
    "category": "weapon",
    "cost": 6400,
    "tier": 4,
    "description": "Ваши пули накладывают накапливаемое безмолвие. Жертвы становятся невосприимчивы к накапливанию через 10 сек. после истечения действия безмолвия.",
    "stats": [
      "Сопр. спиритизму: 12%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/silencer-1113837674.png"
  },
  {
    "id": 32,
    "slug": "berserker",
    "name_ru": "Берсерк",
    "name_en": "Berserker",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Повышает наносимый урон от оружия, когда вы получаете урон на протяжении долгого времени.",
    "stats": [
      "Сопр. пулям: 8%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/berserker-1414319208.png"
  },
  {
    "id": 33,
    "slug": "frenzy",
    "name_ru": "Ярость",
    "name_en": "Frenzy",
    "category": "weapon",
    "cost": 6400,
    "tier": 4,
    "description": "Когда у вас меньше 50% здоровья, вы на указанный период получаете бонусы к характеристикам, а наложенные на вас отрицательные эффекты ослабляются.",
    "stats": [
      "Бонус к здоровью: 160",
      "Скорострельность: 15%",
      "Кража здоровья пулями: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/frenzy-339443430.png"
  },
  {
    "id": 34,
    "slug": "siphon-bullets",
    "name_ru": "Вытягивающие пули",
    "name_en": "Siphon Bullets",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Ваши выстрелы на время крадут долю от максимального здоровья жертв. Украденное здоровье возвращается врагам по окончании действия эффекта.",
    "stats": [
      "Урон от оружия: 15%",
      "Сопр. пулям: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/siphon-bullets-1282141666.png"
  },
  {
    "id": 2,
    "slug": "headshot-booster",
    "name_ru": "Усилитель выстрелов в голову",
    "name_en": "Headshot Booster",
    "category": "weapon",
    "cost": 800,
    "tier": 1,
    "description": "Ваше следующее попадание в голову вражескому герою нанесёт ему\nдоп. урон от оружия.",
    "stats": [
      "Бонус к здоровью: 30"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/headshot-booster-2010028405.png"
  },
  {
    "id": 35,
    "slug": "weakening-headshot",
    "name_ru": "Ослабляющий выстрел в голову",
    "name_en": "Weakening Headshot",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Попадание в голову снижает сопротивляемость пулям у жертвы.",
    "stats": [
      "Бонус к здоровью: 60"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/weakening-headshot-1770441818.png"
  },
  {
    "id": 36,
    "slug": "sharpshooter",
    "name_ru": "Прицельная стрельба",
    "name_en": "Sharpshooter",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Вы наносите больше урона оружием, когда цель находится за пределами минимальной дальности.",
    "stats": [
      "Эффективная дальность оружия: 18%",
      "Приближение оружием: 25%",
      "Скорость пуль: 60%",
      "Урон от оружия: 10%",
      "Скорость бега: 1.0mм/c",
      "Скорость передвижения: -0.7mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/sharpshooter-2152872419.png"
  },
  {
    "id": 37,
    "slug": "headhunter",
    "name_ru": "Охотник за головами",
    "name_en": "Headhunter",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Ваше следующее попадание в голову вражескому герою нанесёт ему\nдоп. урон от оружия. Вы также получите\nлечение, а ваша\nскорость передвижения ненадолго повысится.",
    "stats": [
      "Урон от оружия: 5%",
      "Бонус к здоровью: 50"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/headhunter-4053935515.png"
  },
  {
    "id": 38,
    "slug": "spirit-rend",
    "name_ru": "Спиритический разрыв",
    "name_en": "Spirit Rend",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Ваши пули накладывают на цель эффект, снижающий её сопротивляемость спиритизму и дающий вам и вашим союзникам кражу здоровья жертвы спиритизмом.",
    "stats": [
      "Бонус к здоровью: 75"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/spirit-rend-4075861416.png"
  },
  {
    "id": 39,
    "slug": "crippling-headshot",
    "name_ru": "Калечащий выстрел в голову",
    "name_en": "Crippling Headshot",
    "category": "weapon",
    "cost": 6400,
    "tier": 4,
    "description": "Попадание в голову уменьшает жертве сопротивляемость пулям и спиритизму, а также получаемое лечение.",
    "stats": [
      "Бонус к здоровью: 125"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/crippling-headshot-3884003354.png"
  },
  {
    "id": 40,
    "slug": "mystic-shot",
    "name_ru": "Мистический выстрел",
    "name_en": "Mystic Shot",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Ваша следующая пуля нанесёт дополнительный\nспиритический урон.",
    "stats": [
      "Спиритическая мощь: 7"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/mystic-shot-395867183.png"
  },
  {
    "id": 41,
    "slug": "lucky-shot",
    "name_ru": "Удачный выстрел",
    "name_en": "Lucky Shot",
    "category": "weapon",
    "cost": 6400,
    "tier": 4,
    "description": "Ваши пули могут стать усиленными и нанести дополнительный урон при попадании.\nДополнительный урон не может быть критическим.",
    "stats": [
      "Макс. боезапас: 30%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/lucky-shot-1396247347.png"
  },
  {
    "id": 42,
    "slug": "point-blank",
    "name_ru": "Стрельба в упор",
    "name_en": "Point Blank",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Когда цель выстрелов находится на малой дальности, вы замедляете её передвижение выстрелами и наносите больше урона оружием.",
    "stats": [
      "Бонус к здоровью: 75",
      "Сопротивляемость в ближнем бою: 30%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/point-blank-2095565695.png"
  },
  {
    "id": 43,
    "slug": "toxic-bullets",
    "name_ru": "Токсичные пули",
    "name_en": "Toxic Bullets",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "От ваших пуль у врагов накапливается эффект кровотечения, который наносит им постепенный урон в процентах от их макс. здоровья, а также снижает им получаемое лечение.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/toxic-bullets-3696726732.png"
  },
  {
    "id": 44,
    "slug": "ricochet",
    "name_ru": "Рикошет",
    "name_en": "Ricochet",
    "category": "weapon",
    "cost": 6400,
    "tier": 4,
    "description": "Ваши пули рикошетят во врагов рядом с целью, накладывая эффекты выстрелов и нанося долю изначального урона.",
    "stats": [
      "Скорострельность: 18%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/ricochet-2480592370.png"
  },
  {
    "id": 7,
    "slug": "extra-health",
    "name_ru": "Добавочное здоровье",
    "name_en": "Extra Health",
    "category": "vitality",
    "cost": 800,
    "tier": 1,
    "description": "Бонусы предмета: Бонус к здоровью: 210.",
    "stats": [
      "Бонус к здоровью: 210"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/extra-health-3633614685.png"
  },
  {
    "id": 45,
    "slug": "bullet-lifesteal",
    "name_ru": "Пулевая кража здоровья",
    "name_en": "Bullet Lifesteal",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Бонусы предмета: Кража здоровья пулями: 15%; Бонус к здоровью: 90; Урон от оружия: 10%.",
    "stats": [
      "Кража здоровья пулями: 15%",
      "Бонус к здоровью: 90",
      "Урон от оружия: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/bullet-lifesteal-499683006.png"
  },
  {
    "id": 46,
    "slug": "debuff-reducer",
    "name_ru": "Уменьшитель эффектов",
    "name_en": "Debuff Reducer",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Снижает длительность всех накладываемых на вас отрицательных эффектов.",
    "stats": [
      "Бонус к здоровью: 90"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/debuff-reducer-1047818222.png"
  },
  {
    "id": 47,
    "slug": "dispel-magic",
    "name_ru": "Развеивание магии",
    "name_en": "Dispel Magic",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Снимает с вас все отрицательные эффекты, кроме наложенных ультами. Если был снят хоть один эффект, вы лечите себя и получаете бонус к скорости передвижения.\nНельзя применять в состоянии оглушения и сна.",
    "stats": [
      "Сопр. спиритизму: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/dispel-magic-3731635960.png"
  },
  {
    "id": 48,
    "slug": "spirit-resilience",
    "name_ru": "Спиритическая стойкость",
    "name_en": "Spirit Resilience",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Если у вас менее 50% здоровья, вы получаете дополнительную сопротивляемость спиритизму.",
    "stats": [
      "Сопр. спиритизму: 30%",
      "Восстановление вне боя: 3"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/spirit-resilience-2163598980.png"
  },
  {
    "id": 49,
    "slug": "bullet-resilience",
    "name_ru": "Пулевая стойкость",
    "name_en": "Bullet Resilience",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Если у вас менее 50% здоровья, вы получаете дополнительную сопротивляемость пулям.",
    "stats": [
      "Сопр. пулям: 35%",
      "Восстановление вне боя: 5"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/bullet-resilience-3140772621.png"
  },
  {
    "id": 11,
    "slug": "metal-skin",
    "name_ru": "Металлическая кожа",
    "name_en": "Metal Skin",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Даёт невосприимчивость к пулям.",
    "stats": [
      "Сопр. пулям: 12%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/metal-skin-1378931225.png"
  },
  {
    "id": 50,
    "slug": "healing-booster",
    "name_ru": "Усилитель лечения",
    "name_en": "Healing Booster",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Повышает эффективность вашего лечения.",
    "stats": [
      "Восстановление вне боя: 2"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/healing-booster-2566692615.png"
  },
  {
    "id": 10,
    "slug": "fortitude",
    "name_ru": "Выдержка",
    "name_en": "Fortitude",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Если в течение некоторого времени не получать урон, вам даётся восстановление здоровья.",
    "stats": [
      "Бонус к здоровью: 375"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/fortitude-3585132399.png"
  },
  {
    "id": 51,
    "slug": "leech",
    "name_ru": "Кровопийца",
    "name_en": "Leech",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Ослабляет накладываемое на вас врагами снижения лечения.",
    "stats": [
      "Кража здоровья спиритизмом: 30%",
      "Кража здоровья пулями: 30%",
      "Бонус к здоровью: 180",
      "Урон от оружия: 12%",
      "Спиритическая мощь: 12"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/leech-865846625.png"
  },
  {
    "id": 52,
    "slug": "sprint-boots",
    "name_ru": "Беговые ботинки",
    "name_en": "Sprint Boots",
    "category": "vitality",
    "cost": 800,
    "tier": 1,
    "description": "Бонусы предмета: Скорость бега: 2.0mм/c; Восстановление вне боя: 2.",
    "stats": [
      "Скорость бега: 2.0mм/c",
      "Восстановление вне боя: 2"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/sprint-boots-3399065363.png"
  },
  {
    "id": 53,
    "slug": "trophy-collector",
    "name_ru": "Собиратель трофеев",
    "name_en": "Trophy Collector",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "При каждой помощи или убийстве вы получаете бонус к скорости бега и дальности умений, а ещё у вас начинают пассивно генерироваться души. Данный эффект накапливается и не обнуляется в случае смерти.",
    "stats": [
      "Урон от оружия по всем, кроме героев: -15%",
      "Скорость бега: 2.0mм/c",
      "Восстановление вне боя: 2"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/trophy-collector-3074274290.png"
  },
  {
    "id": 54,
    "slug": "enduring-speed",
    "name_ru": "Скоростная стойкость",
    "name_en": "Enduring Speed",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Уменьшает эффективность наложенного врагами снижения скорости передвижения.",
    "stats": [
      "Скорость передвижения: 2.0mм/c",
      "Восстановление вне боя: 2"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/enduring-speed-2447176615.png"
  },
  {
    "id": 55,
    "slug": "stamina-mastery",
    "name_ru": "Превосходная выносливость",
    "name_en": "Stamina Mastery",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Позволяет делать дополнительный прыжок или рывок в воздухе перед приземлением.",
    "stats": [
      "Выносливость: 2",
      "Восстановление выносливости: 18%",
      "Дальность прыжка в воздухе/с рывком: 23%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/stamina-mastery-334300056.png"
  },
  {
    "id": 56,
    "slug": "rapid-rounds",
    "name_ru": "Спешная стрельба",
    "name_en": "Rapid Rounds",
    "category": "weapon",
    "cost": 800,
    "tier": 1,
    "description": "Бонусы предмета: Скорострельность: 9%.",
    "stats": [
      "Скорострельность: 9%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/rapid-rounds-668299740.png"
  },
  {
    "id": 57,
    "slug": "extra-stamina",
    "name_ru": "Добавочная выносливость",
    "name_en": "Extra Stamina",
    "category": "vitality",
    "cost": 800,
    "tier": 1,
    "description": "Бонусы предмета: Выносливость: 1; Восстановление выносливости: 12%.",
    "stats": [
      "Выносливость: 1",
      "Восстановление выносливости: 12%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/extra-stamina-4139877411.png"
  },
  {
    "id": 58,
    "slug": "hunter-s-aura",
    "name_ru": "Аура охотника",
    "name_en": "Hunter's Aura",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Снижает сопротивляемость пулям и скорострельность у врагов поблизости. Если рядом только один вражеский герой, эффект удваивается.",
    "stats": [
      "Бонус к здоровью: 100",
      "Скорость бега: 0.75mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/hunter-s-aura-2481177645.png"
  },
  {
    "id": 59,
    "slug": "grit",
    "name_ru": "Крепость",
    "name_en": "Grit",
    "category": "vitality",
    "cost": 800,
    "tier": 1,
    "description": "Вы ненадолго получаете барьер.",
    "stats": [
      "Восстановление вне боя: 1.0"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/grit-1672893796.png"
  },
  {
    "id": 60,
    "slug": "weapon-shielding",
    "name_ru": "Оружейная защита",
    "name_en": "Weapon Shielding",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Даёт вам барьер, когда вражеские герои наносят вам значительный\nурон от оружия за короткий интервал времени.",
    "stats": [
      "Восстановление вне боя: 2.5"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/weapon-shielding-805079544.png"
  },
  {
    "id": 61,
    "slug": "spirit-shielding",
    "name_ru": "Спиритическая защита",
    "name_en": "Spirit Shielding",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Даёт вам барьер, когда вражеские герои наносят вам значительный\nспиритический урон за короткий интервал времени.",
    "stats": [
      "Восстановление вне боя: 2.5"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/spirit-shielding-112198670.png"
  },
  {
    "id": 62,
    "slug": "battle-vest",
    "name_ru": "Боевой жилет",
    "name_en": "Battle Vest",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Если у вас более 65% здоровья, увеличивается наносимый вами\nурон от оружия и вам даётся\nповышенная скорострельность.",
    "stats": [
      "Сопр. пулям: 18%",
      "Восстановление вне боя: 3"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/battle-vest-1235347618.png"
  },
  {
    "id": 63,
    "slug": "enchanter-s-emblem",
    "name_ru": "Эмблема заклинателя",
    "name_en": "Enchanter's Emblem",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Если у вас более 65% здоровья, вам даётся дополнительная\nспиритическая мощь и сокращённое время перезарядки умений.",
    "stats": [
      "Сопр. спиритизму: 18%",
      "Восстановление вне боя: 2"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/enchanter-s-emblem-3970837787.png"
  },
  {
    "id": 12,
    "slug": "extra-spirit",
    "name_ru": "Добавочный спиритизм",
    "name_en": "Extra Spirit",
    "category": "spirit",
    "cost": 800,
    "tier": 1,
    "description": "Бонусы предмета: Спиритическая мощь: 10.",
    "stats": [
      "Спиритическая мощь: 10"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/extra-spirit-968099481.png"
  },
  {
    "id": 64,
    "slug": "mystic-regeneration",
    "name_ru": "Мистическое восстановление",
    "name_en": "Mystic Regeneration",
    "category": "spirit",
    "cost": 800,
    "tier": 1,
    "description": "Нанесение спиритического урона вражеским героям даёт вам бонусное\nвосстановление. Накапливается при нанесении урона разным героям.",
    "stats": [
      "Бонус к здоровью: 50"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/mystic-regeneration-1439347412.png"
  },
  {
    "id": 65,
    "slug": "improved-spirit",
    "name_ru": "Улучшенный спиритизм",
    "name_en": "Improved Spirit",
    "category": "spirit",
    "cost": 1600,
    "tier": 2,
    "description": "Бонусы предмета: Спиритическая мощь: 18; Восстановление вне боя: 1.5.",
    "stats": [
      "Спиритическая мощь: 18",
      "Восстановление вне боя: 1.5"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/improved-spirit-7409189.png"
  },
  {
    "id": 66,
    "slug": "spiritual-overflow",
    "name_ru": "Спиритическое переполнение",
    "name_en": "Spiritual Overflow",
    "category": "weapon",
    "cost": 6400,
    "tier": 4,
    "description": "Стреляя в героев, вы накапливаете эффект, который повышает ваши скорострельность, спиритическую мощь и кражу здоровья спиритизмом.",
    "stats": [
      "Длительность умений: 13%",
      "Кража здоровья спиритизмом: 15%",
      "Бонус к здоровью: 90",
      "Спиритическая мощь: 8"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/spiritual-overflow-2226497419.png"
  },
  {
    "id": 67,
    "slug": "return-fire",
    "name_ru": "Обратный огонь",
    "name_en": "Return Fire",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Автоматически выстреливает в любого врага, который наносит вам урон умением или оружием.",
    "stats": [
      "Сопр. пулям: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/return-fire-3361075077.png"
  },
  {
    "id": 68,
    "slug": "greater-expansion",
    "name_ru": "Усиленное расширение",
    "name_en": "Greater Expansion",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "Увеличивает дальность и радиус действия ваших умений и предметов.",
    "stats": [
      "Сопр. спиритизму: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/greater-expansion-1193964439.png"
  },
  {
    "id": 69,
    "slug": "mystic-expansion",
    "name_ru": "Мистическое расширение",
    "name_en": "Mystic Expansion",
    "category": "spirit",
    "cost": 800,
    "tier": 1,
    "description": "Увеличивает дальность выбранного умения и радиус его эффекта.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/mystic-expansion-754480263.png"
  },
  {
    "id": 70,
    "slug": "extra-charge",
    "name_ru": "Добавочные заряды",
    "name_en": "Extra Charge",
    "category": "spirit",
    "cost": 800,
    "tier": 1,
    "description": "Бонусы предмета: Число зарядов умения: 1; Бонус к спирит. мощи для заряжаемых умений: 7.",
    "stats": [
      "Число зарядов умения: 1",
      "Бонус к спирит. мощи для заряжаемых умений: 7"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/extra-charge-3776945997.png"
  },
  {
    "id": 71,
    "slug": "spirit-lifesteal",
    "name_ru": "Спиритическая кража здоровья",
    "name_en": "Spirit Lifesteal",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Бонусы предмета: Кража здоровья спиритизмом: 15%; Бонус к здоровью: 90; Спиритическая мощь: 8.",
    "stats": [
      "Кража здоровья спиритизмом: 15%",
      "Бонус к здоровью: 90",
      "Спиритическая мощь: 8"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/spirit-lifesteal-876563814.png"
  },
  {
    "id": 72,
    "slug": "bullet-resist-shredder",
    "name_ru": "Измельчитель пулестойкости",
    "name_en": "Bullet Resist Shredder",
    "category": "spirit",
    "cost": 1600,
    "tier": 2,
    "description": "Снижает сопротивляемость пулям у врагов, которым вы наносите\nспиритический урон.",
    "stats": [
      "Сопр. пулям: 9%",
      "Урон от оружия: 9%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/bullet-resist-shredder-2971868509.png"
  },
  {
    "id": 73,
    "slug": "mystic-reverb",
    "name_ru": "Мистический отзвук",
    "name_en": "Mystic Reverb",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Усиливает выбранное умение: оно получает кражу здоровья, замедляет цель и после короткой задержки наносит врагам вокруг неё долю от нанесённого ей урона.",
    "stats": [
      "Кража здоровья спиритизмом: 8%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/mystic-reverb-3577481646.png"
  },
  {
    "id": 13,
    "slug": "mystic-burst",
    "name_ru": "Мистический импульс",
    "name_en": "Mystic Burst",
    "category": "spirit",
    "cost": 800,
    "tier": 1,
    "description": "Постепенно заряжается спиритическим уроном, благодаря чему умения, наносящие более 80 ед. урона, причиняют дополнительный урон.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/mystic-burst-1998374645.png"
  },
  {
    "id": 74,
    "slug": "tankbuster",
    "name_ru": "Гроза танков",
    "name_en": "Tankbuster",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "Постепенно заряжается спиритическим уроном, благодаря чему умения, наносящие более 165 ед. урона, причиняют дополнительный урон. Игнорирует сопротивляемость спиритизму.",
    "stats": [
      "Бонус к здоровью: 50"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/tankbuster-2121044373.png"
  },
  {
    "id": 75,
    "slug": "mystic-vulnerability",
    "name_ru": "Мистическая уязвимость",
    "name_en": "Mystic Vulnerability",
    "category": "spirit",
    "cost": 1600,
    "tier": 2,
    "description": "Когда враг получает\nспиритический урон, у него снижается сопротивляемость спиритизму.",
    "stats": [
      "Сопр. спиритизму: 8%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/mystic-vulnerability-2081037738.png"
  },
  {
    "id": 76,
    "slug": "healbane",
    "name_ru": "Гроза целителей",
    "name_en": "Healbane",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Наносимый вами\nспиритический урон снижает врагу получаемое лечение. Если вражеский герой умирает, находясь под действием этого эффекта, вы значительно восстанавливаете здоровье.",
    "stats": [
      "Спиритическая мощь: 7"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/healbane-2603935618.png"
  },
  {
    "id": 77,
    "slug": "mystic-slow",
    "name_ru": "Мистическое замедление",
    "name_en": "Mystic Slow",
    "category": "spirit",
    "cost": 1600,
    "tier": 2,
    "description": "Когда цель получает\nспиритический урон, у неё снижается скорость передвижения.",
    "stats": [
      "Бонус к здоровью: 50",
      "Скорость бега: 0.75mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/mystic-slow-1102081447.png"
  },
  {
    "id": 78,
    "slug": "escalating-exposure",
    "name_ru": "Растущее воздействие",
    "name_en": "Escalating Exposure",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Нанося\nспиритический урон, вы получаете накапливаемое повышение спиритизма, которое увеличивает\nспиритический урон, наносимый вами цели.",
    "stats": [
      "Сопр. спиритизму при нанесении спирит. урона: -8%",
      "Сопр. спиритизму: 17%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/escalating-exposure-3005970438.png"
  },
  {
    "id": 79,
    "slug": "rapid-recharge",
    "name_ru": "Спешные заряды",
    "name_en": "Rapid Recharge",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "Бонусы предмета: Число зарядов умения: 2; Уменьшение интервала умений с зарядами: 30%; Сокращение перезарядки умений с зарядами: 14%; Бонус к спирит. мощи для заряжаемых умений: 14.",
    "stats": [
      "Число зарядов умения: 2",
      "Уменьшение интервала умений с зарядами: 30%",
      "Сокращение перезарядки умений с зарядами: 14%",
      "Бонус к спирит. мощи для заряжаемых умений: 14"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/rapid-recharge-787198704.png"
  },
  {
    "id": 80,
    "slug": "omnicharge-signet",
    "name_ru": "Всезарядная печать",
    "name_en": "Omnicharge Signet",
    "category": "spirit",
    "cost": 9999,
    "tier": 5,
    "description": "Позволяет добавить любому активному умению, не являющемуся ультом, дополнительные заряды. У умений с системой зарядов повышается их число.",
    "stats": [
      "Уменьшение интервала умений с зарядами: 70%",
      "Сокращение перезарядки умений с зарядами: 30%",
      "Бонус к спирит. мощи для заряжаемых умений: 50"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/omnicharge-signet-424779525.png"
  },
  {
    "id": 14,
    "slug": "improved-cooldown",
    "name_ru": "Сжатая перезарядка умения",
    "name_en": "Compress Cooldown",
    "category": "spirit",
    "cost": 1600,
    "tier": 2,
    "description": "Сокращает время перезарядки выбранного умения.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/compress-cooldown-380806748.png"
  },
  {
    "id": 81,
    "slug": "superior-cooldown",
    "name_ru": "Превосходная перезарядка умений",
    "name_en": "Superior Cooldown",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "Сокращает время перезарядки ваших умений.",
    "stats": [
      "Восстановление вне боя: 4"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/superior-cooldown-3261353684.png"
  },
  {
    "id": 82,
    "slug": "transcendent-cooldown",
    "name_ru": "Трансцендентная перезарядка",
    "name_en": "Transcendent Cooldown",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Сокращает время перезарядки ваших умений и предметов.",
    "stats": [
      "Восстановление вне боя: 4"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/transcendent-cooldown-915014646.png"
  },
  {
    "id": 83,
    "slug": "slowing-hex",
    "name_ru": "Замедляющие чары",
    "name_en": "Slowing Hex",
    "category": "spirit",
    "cost": 1600,
    "tier": 2,
    "description": "Замедляет передвижение выбранного врага и накладывает безмолвие на его предметы и умения, связанные с передвижением.\nУвеличивает гравитацию цели.\nНе влияет на расход её выносливости.",
    "stats": [
      "Скорость бега: 0.5mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/slowing-hex-1813726886.png"
  },
  {
    "id": 84,
    "slug": "spirit-sap",
    "name_ru": "Спиритическое истощение",
    "name_en": "Spirit Sap",
    "category": "spirit",
    "cost": 1600,
    "tier": 2,
    "description": "Снижает сопротивляемость спиритизму и спиритическую мощь выбранного врага.",
    "stats": [
      "Бонус к здоровью: 50"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/spirit-sap-1219329868.png"
  },
  {
    "id": 85,
    "slug": "focus-lens",
    "name_ru": "Фокусная линза",
    "name_en": "Focus Lens",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Накладывает безмолвие на выбранного врага. Часть всего урона, нанесённого в период безмолвия, накладывается на цель по окончании действия эффекта.",
    "stats": [
      "Скорострельность: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/focus-lens-2142980412.png"
  },
  {
    "id": 86,
    "slug": "rusted-barrel",
    "name_ru": "Ржавый ствол",
    "name_en": "Rusted Barrel",
    "category": "spirit",
    "cost": 800,
    "tier": 1,
    "description": "У выбранной цели снижаются скорострельность и сопротивляемость пулям.",
    "stats": [
      "Бонус к здоровью: 60",
      "Скорость бега: 0.5mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/rusted-barrel-2922054143.png"
  },
  {
    "id": 87,
    "slug": "disarming-hex",
    "name_ru": "Чары обезоруживания",
    "name_en": "Disarming Hex",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "Разоружает выбранного врага и снижает его сопротивляемость пулям.",
    "stats": [
      "Бонус к здоровью: 75",
      "Скорость бега: 0.75mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/disarming-hex-2061878743.png"
  },
  {
    "id": 88,
    "slug": "rescue-beam",
    "name_ru": "Спасательный луч",
    "name_en": "Rescue Beam",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Лечит вас и выбранного союзного героя в зависимости от максимального здоровья. Один раз за время лечения вы можете притянуть цель к себе. Можно применить на себя.",
    "stats": [
      "Скорость бега: 0.75mм/c",
      "к дальности умений: 6%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/rescue-beam-1804594021.png"
  },
  {
    "id": 89,
    "slug": "decay",
    "name_ru": "Разложение",
    "name_en": "Decay",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "Вы постепенно наносите урон цели на основе её текущего здоровья.\nУрон от «Разложения» не может убить и не влияет на срабатывание предметов.",
    "stats": [
      "Спиритическая мощь: 8",
      "Бонус к здоровью: 65"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/decay-3144988365.png"
  },
  {
    "id": 90,
    "slug": "scourge",
    "name_ru": "Кара",
    "name_en": "Scourge",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Накладывает на союзника сопротивляемость спиритизму, сопротивляемость отриц. эффектам и ауру, которая наносит\nурон врагам пропорционально их макс. здоровью. Отрицательные эффекты, уже наложенные на цель, ослабляются.\nМожно применять на себя.",
    "stats": [
      "Бонус к здоровью: 100"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/scourge-2417568017.png"
  },
  {
    "id": 91,
    "slug": "knockdown",
    "name_ru": "Нокдаун",
    "name_en": "Knockdown",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "Вы накладываете оглушение после задержки в 2 сек. Оглушение действует дольше на цели, находящиеся в воздухе.\n\nВо время действия оглушения гравитация цели увеличивается.",
    "stats": [
      "Бонус к здоровью: 75",
      "к дальности умений: 5%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/knockdown-1254091416.png"
  },
  {
    "id": 92,
    "slug": "phantom-strike",
    "name_ru": "Фантомный удар",
    "name_en": "Phantom Strike",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Телепортирует вас к выбранному врагу и притягивает его к земле, нанося урон, обезоруживая его, и снижая скорость его передвижения.",
    "stats": [
      "Урон от оружия: 15%",
      "Спиритическая мощь: 8"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/phantom-strike-1371725689.png"
  },
  {
    "id": 93,
    "slug": "warp-stone",
    "name_ru": "Камень переноса",
    "name_en": "Warp Stone",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Телепортирует вас вперёд и увеличивает сопротивляемость пулям.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/warp-stone-3270001687.png"
  },
  {
    "id": 94,
    "slug": "vortex-web",
    "name_ru": "Паутинный вихрь",
    "name_en": "Vortex Web",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Вы бросаете вакуумную гранату, которая притягивает врагов в небольшую область и накладывает на них «Замедляющие чары».\n\nАльт. огонь: применить на конкретную цель.",
    "stats": [
      "к дальности умений: 8%",
      "Скорость бега: 0.75mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/vortex-web-1152158042.png"
  },
  {
    "id": 95,
    "slug": "refresher",
    "name_ru": "Обновитель",
    "name_en": "Refresher",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Сбрасывает перезарядку всех ваших умений и восстанавливает все их заряды.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/refresher-677738769.png"
  },
  {
    "id": 96,
    "slug": "echo-shard",
    "name_ru": "Осколок эха",
    "name_en": "Echo Shard",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Сбрасывает перезарядку усиленного умения (кроме ультов).\n\nПерезарядка этого предмета увеличивается в зависимости от перезарядки усиленного умения.",
    "stats": [
      "Скорострельность: 0%",
      "Сопр. спиритизму: 5%",
      "Сопр. пулям: 5%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/echo-shard-630839635.png"
  },
  {
    "id": 97,
    "slug": "torment-pulse",
    "name_ru": "Терзающий пульс",
    "name_en": "Torment Pulse",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "Периодически наносит\nспиритический урон двум ближайшим врагам неподалёку.",
    "stats": [
      "Бонус к здоровью: 100",
      "Сопротивляемость в ближнем бою: 22%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/torment-pulse-395944548.png"
  },
  {
    "id": 98,
    "slug": "cheat-death",
    "name_ru": "Обман смерти",
    "name_en": "Cheat Death",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Если вам наносят смертельный урон, вы получаете временное бессмертие, а также избавляетесь от всех отрицательных эффектов, кроме оглушения.\n\nВ этом состоянии вы наносите уменьшенный урон, и имеете сниженное лечение.",
    "stats": [
      "Бонус к здоровью: 200",
      "Сопр. пулям: 15%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/cheat-death-3361811174.png"
  },
  {
    "id": 99,
    "slug": "shadow-weave",
    "name_ru": "Сплетение теней",
    "name_en": "Shadow Weave",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Даёт скрытность. Получение урона ненадолго раскроет вас.",
    "stats": [
      "Восстановление вне боя: 5",
      "Скорость бега: 2mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/shadow-weave-1798666702.png"
  },
  {
    "id": 100,
    "slug": "majestic-leap",
    "name_ru": "Грациозный скачок",
    "name_en": "Majestic Leap",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Подбрасывает вас ввысь и даёт вам барьер. Находясь в воздухе, вы можете снова применить этот предмет, чтобы ускорить падение.\n\nНельзя использовать в течение 5 сек. после того, как вас атаковал вражеский герой.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/majestic-leap-600033864.png"
  },
  {
    "id": 101,
    "slug": "healing-nova",
    "name_ru": "Вспышка исцеления",
    "name_en": "Healing Nova",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Лечит вас и союзников поблизости.",
    "stats": [
      "к дальности умений: 5%",
      "Спиритическая мощь: 8"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/healing-nova-2956256701.png"
  },
  {
    "id": 102,
    "slug": "restorative-locket",
    "name_ru": "Живительный медальон",
    "name_en": "Restorative Locket",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Если враг применяет умение в радиусе 32m м от вас, вы получаете единицу эффекта восстановления.\n\nПоглотите все накопленные единицы, чтобы полечить себя и восстановить до 3 ед. выносливости в зависимости от числа накопленных единиц.",
    "stats": [
      "Сопр. спиритизму: 8%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/restorative-locket-2059712766.png"
  },
  {
    "id": 103,
    "slug": "healing-rite",
    "name_ru": "Обряд лечения",
    "name_en": "Healing Rite",
    "category": "vitality",
    "cost": 800,
    "tier": 1,
    "description": "Даёт цели восстановление здоровья и скорость бега. Эффект пропадает, если цель получает урон от вражеских героев или построек. Можно применить на себя.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/healing-rite-1710079648.png"
  },
  {
    "id": 104,
    "slug": "shrink-ray",
    "name_ru": "Луч уменьшения",
    "name_en": "Shrink Ray",
    "category": "spirit",
    "cost": 9999,
    "tier": 5,
    "description": "Уменьшает размер модели и даёт цели бонус к скорости передвижения. Позволяет цели использовать туннели. Можно применить на себя.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/shrink-ray-4121584236.png"
  },
  {
    "id": 105,
    "slug": "infuser",
    "name_ru": "Насытитель",
    "name_en": "Infuser",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Даёт бонус к краже здоровья спиритизмом и спиритической мощи.",
    "stats": [
      "Кража здоровья спиритизмом: 15%",
      "Сопр. спиритизму: 10%",
      "Бонус к здоровью: 100",
      "Спиритическая мощь: 8"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/infuser-1797283378.png"
  },
  {
    "id": 106,
    "slug": "guardian-ward",
    "name_ru": "Заслон стража",
    "name_en": "Guardian Ward",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Цель получает барьер и временное повышение скорости передвижения.\nМожно применять на себя.\nЕсли применяется не на себя, время перезарядки сокращается вдвое.",
    "stats": [
      "к дальности умений: 8%",
      "Восстановление вне боя: 1.5"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/guardian-ward-857669956.png"
  },
  {
    "id": 107,
    "slug": "divine-barrier",
    "name_ru": "Божественный барьер",
    "name_en": "Divine Barrier",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Снимает все отрицательные эффекты (кроме оглушения) с цели, а также даёт ей барьер и бонус к скорости передвижения.\nМожно применять на себя. При применении не на себя время перезарядки сокращается вдвое.",
    "stats": [
      "к дальности умений: 10%",
      "Восстановление вне боя: 1.5"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/divine-barrier-1662311306.png"
  },
  {
    "id": 108,
    "slug": "alchemical-fire",
    "name_ru": "Алхимический огонь",
    "name_en": "Alchemical Fire",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Вы бросаете колбу, которая взрывается в указанной точке и создаёт область, наносящую растущий\nспиритический урон каждую секунду и снижающую сопротивляемость пулям у врагов.\n\nУрон существам, не являющимися героями, ниже на 50%.",
    "stats": [
      "Спиритическая мощь: 10"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/alchemical-fire-1932939246.png"
  },
  {
    "id": 109,
    "slug": "blood-tribute",
    "name_ru": "Кровавая дань",
    "name_en": "Blood Tribute",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Когда включено: вы постоянно жертвуете здоровьем, чтобы повысить\nскорострельность, сопротивляемость отрицательным эффектам и скорость передвижения.",
    "stats": [
      "Сопр. отриц. эффектам: 8%",
      "Сопр. спиритизму: 8%",
      "Восстановление вне боя: 4"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/blood-tribute-989206714.png"
  },
  {
    "id": 110,
    "slug": "fleetfoot",
    "name_ru": "Проворная поступь",
    "name_en": "Fleetfoot",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Даёт бонус к скорости передвижения и сопротивляемости замедлению.",
    "stats": [
      "Урон от оружия: 6%",
      "Дальность скольжения: 35%",
      "Сопр. пулям: 6%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/fleetfoot-3403085434.png"
  },
  {
    "id": 111,
    "slug": "kinetic-dash",
    "name_ru": "Кинетический рывок",
    "name_en": "Kinetic Dash",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "При совершении рывка с прыжком вы получаете бонус к скорострельности и боезапасу до следующей перезарядки. Действует до 7 сек.",
    "stats": [
      "Выносливость: 1",
      "Восстановление выносливости: 12%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/kinetic-dash-3977876567.png"
  },
  {
    "id": 112,
    "slug": "arcane-surge",
    "name_ru": "Колдовской порыв",
    "name_en": "Arcane Surge",
    "category": "spirit",
    "cost": 1600,
    "tier": 2,
    "description": "После совершения рывка с прыжком следующее умение, которое вы используете в течение 7 сек., будет иметь бонусную дальность, длительность и спиритическую мощь.",
    "stats": [
      "Выносливость: 1",
      "Восстановление выносливости: 12%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/arcane-surge-1150006784.png"
  },
  {
    "id": 113,
    "slug": "unstoppable",
    "name_ru": "Неудержимость",
    "name_en": "Unstoppable",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Временно подавляет отрицательные эффекты и даёт вам невосприимчивость к оглушению, безмолвию, сну, оцепенению и обезоруживанию.\nНельзя использовать во время оглушения или сна.",
    "stats": [
      "Сопр. отриц. эффектам: 25%",
      "Бонус к здоровью: 125"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/unstoppable-3357231760.png"
  },
  {
    "id": 114,
    "slug": "colossus",
    "name_ru": "Колосс",
    "name_en": "Colossus",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Вы увеличиваетесь в размерах и получаете бонусы к сопротивляемости пулям и спиритизму, а также наносите повышенный урон ближнего боя.\n\nВраги поблизости замедляются и имеют сниженную скорость рывка.",
    "stats": [
      "Базовое здоровье: 25%",
      "Урон от оружия: 15%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/colossus-2407781327.png"
  },
  {
    "id": 115,
    "slug": "cold-front",
    "name_ru": "Холодный фронт",
    "name_en": "Cold Front",
    "category": "spirit",
    "cost": 1600,
    "tier": 2,
    "description": "Вы выпускаете расширяющуюся леденящую волну, которая наносит\nспиритический урон и замедляет задетых врагов.",
    "stats": [
      "Сопр. спиритизму: 6%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/cold-front-1976391348.png"
  },
  {
    "id": 116,
    "slug": "arctic-blast",
    "name_ru": "Арктический взрыв",
    "name_en": "Arctic Blast",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Вы выпускаете расширяющуюся леденящую волну, которая наносит\nспиритический урон и замораживает, а затем замедляет задетые цели.\n\nУ замедленных жертв замораживается восстановление выносливости",
    "stats": [
      "Сопр. спиритизму: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/arctic-blast-3812615317.png"
  },
  {
    "id": 117,
    "slug": "ethereal-shift",
    "name_ru": "Развоплощение",
    "name_en": "Ethereal Shift",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Вы мгновенно переходите в состояние пустоты и кратковременно становитесь неуязвимы.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/ethereal-shift-2533252781.png"
  },
  {
    "id": 118,
    "slug": "cursed-relic",
    "name_ru": "Проклятая реликвия",
    "name_en": "Cursed Relic",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Проклинает врага: прерывает его действия, накладывает безмолвие и обезоруживание и запрещает использовать предметы. Снимает все положительные эффекты, кроме наложенных ультами.\n\nНаносимый вами урон снижен на время действия проклятия.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/cursed-relic-2617435668.png"
  },
  {
    "id": 119,
    "slug": "duration-extender",
    "name_ru": "Увеличитель длительности",
    "name_en": "Duration Extender",
    "category": "spirit",
    "cost": 1600,
    "tier": 2,
    "description": "Усиливает выбранное умение, повышая время его действия.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/duration-extender-2951612397.png"
  },
  {
    "id": 120,
    "slug": "superior-duration",
    "name_ru": "Превосходная длительность",
    "name_en": "Superior Duration",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "Увеличивает длительность действия ваших умений и предметов.",
    "stats": [
      "Сопр. пулям: 8%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/superior-duration-2717651715.png"
  },
  {
    "id": 6,
    "slug": "glass-cannon",
    "name_ru": "Стеклянная пушка",
    "name_en": "Glass Cannon",
    "category": "weapon",
    "cost": 6400,
    "tier": 4,
    "description": "Каждое убийство героя даёт постоянный бонус к скорострельности (максимум — 8 раз). При смерти владельца теряется один бонус.",
    "stats": [
      "Урон от оружия: 85%",
      "Макс. здоровье: -13%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/glass-cannon-365620721.png"
  },
  {
    "id": 121,
    "slug": "fury-trance",
    "name_ru": "Яростный экстаз",
    "name_en": "Fury Trance",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Даёт скорострельность, сопротивляемость спиритизму и скорость передвижения, а также снимает штраф к скорости передвижения при стрельбе, но накладывает безмолвие и не даёт восстанавливать и использовать выносливость.",
    "stats": [
      "Кража здоровья пулями: 15%",
      "Бонус к здоровью: 100",
      "Урон от оружия: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/fury-trance-1409190604.png"
  },
  {
    "id": 122,
    "slug": "vampiric-burst",
    "name_ru": "Порыв вампиризма",
    "name_en": "Vampiric Burst",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Даёт бонус к краже здоровья, скорострельности и боезапасу. Увеличенный этим умением боезапас может превысить максимальный.",
    "stats": [
      "Кража здоровья пулями: 15%",
      "Сопр. пулям: 10%",
      "Бонус к здоровью: 100",
      "Урон от оружия: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/vampiric-burst-1055679805.png"
  },
  {
    "id": 123,
    "slug": "lifestrike",
    "name_ru": "Витальный удар",
    "name_en": "Lifestrike",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Ваши атаки ближнего боя замедляют врагов и лечат вас на процент от нанесённого в ближнем бою урона, а также на фиксированное количество единиц.\n\nЛечение от существ, не являющихся героями, эффективно на 40%.\nМножитель времени перезарядки составляет 1.5 при нанесении лёгких ударов ближнего боя.",
    "stats": [
      "Урон в ближнем бою: 16%",
      "Бонус к здоровью: 125"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/lifestrike-1252627263.png"
  },
  {
    "id": 124,
    "slug": "spirit-strike",
    "name_ru": "Спиритический удар",
    "name_en": "Spirit Strike",
    "category": "spirit",
    "cost": 800,
    "tier": 1,
    "description": "Совершив лёгкий или тяжёлый удар ближнего боя по герою, вы нанесёте ему дополнительный\nспиритический урон и уменьшите его сопротивляемость спиритизму.\n\nПри нанесении лёгких ударов ближнего боя перезарядка длится в 2 раза дольше.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/spirit-strike-465043967.png"
  },
  {
    "id": 125,
    "slug": "spirit-snatch",
    "name_ru": "Похищение спиритизма",
    "name_en": "Spirit Snatch",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "Совершив лёгкий или тяжёлый удар ближнего боя по герою, вы нанесёте ему дополнительный\nспиритический урон, а также украдёте его сопротивляемость спиритизму и спиритическую мощь.\n\nПри нанесении лёгких ударов ближнего боя сила эффектов снижается на 30%.",
    "stats": [
      "Урон в ближнем бою: 7%",
      "Бонус к здоровью: 75"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/spirit-snatch-3190916303.png"
  },
  {
    "id": 126,
    "slug": "melee-charge",
    "name_ru": "Удар с зарядом",
    "name_en": "Melee Charge",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Ваш следующий тяжёлый удар ближнего боя наносит врагу повышенный урон.",
    "stats": [
      "Дальность тяжёлого удара: 50%",
      "Урон в ближнем бою: 10%",
      "Сопр. пулям: 6%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/melee-charge-26002154.png"
  },
  {
    "id": 127,
    "slug": "crushing-fists",
    "name_ru": "Сокрушительные кулаки",
    "name_en": "Crushing Fists",
    "category": "weapon",
    "cost": 6400,
    "tier": 4,
    "description": "Нанесённый вами урон ближнего боя восстанавливает ваш боезапас и накладывает накапливаемый эффект снижения сопротивляемости пулям на врагов. Тяжёлый удар ближнего боя накладывает 2 ед. эффекта.\n\nЕсли на цель наложено макс. число единиц эффекта, она оглушается.",
    "stats": [
      "Дальность тяжёлого удара: 60%",
      "Урон в ближнем бою: 22%",
      "Сопр. пулям: 12%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/crushing-fists-800008313.png"
  },
  {
    "id": 128,
    "slug": "diviner-s-kevlar",
    "name_ru": "Доспех прорицателя",
    "name_en": "Diviner's Kevlar",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Применив ульт, вы получаете барьер и временный бонус к спиритической мощи.",
    "stats": [
      "Длительность умений: 15%",
      "Сокращение перезарядки ульта: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/diviner-s-kevlar-2820116164.png"
  },
  {
    "id": 129,
    "slug": "radiant-regeneration",
    "name_ru": "Сияющее восстановление",
    "name_en": "Radiant Regeneration",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "В бою вы при применении умения вы получаете лечение и кратковременный бонус к скорости передвижения.",
    "stats": [
      "Бонус к здоровью: 90"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/radiant-regeneration-2947183272.png"
  },
  {
    "id": 15,
    "slug": "boundless-spirit",
    "name_ru": "Безграничный спиритизм",
    "name_en": "Boundless Spirit",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Бонусы предмета: Спиритическая мощь: 15%; Спиритическая мощь: 30; Бонус к здоровью: 75; Восстановление вне боя: 4.",
    "stats": [
      "Спиритическая мощь: 15%",
      "Спиритическая мощь: 30",
      "Бонус к здоровью: 75",
      "Восстановление вне боя: 4"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/boundless-spirit-2519598785.png"
  },
  {
    "id": 130,
    "slug": "burst-fire",
    "name_ru": "Шквальный огонь",
    "name_en": "Burst Fire",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Ненадолго увеличивает ваши скорострельность и скорость передвижения при попадании выстрелом по герою.",
    "stats": [
      "Дальность скольжения: 50%",
      "Скорострельность: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/burst-fire-2739107182.png"
  },
  {
    "id": 8,
    "slug": "extra-regen",
    "name_ru": "Добавочное восстановление",
    "name_en": "Extra Regen",
    "category": "vitality",
    "cost": 800,
    "tier": 1,
    "description": "Бонусы предмета: Восстановление здоровья: 2.5; Восстановление вне боя: 1.5.",
    "stats": [
      "Восстановление здоровья: 2.5",
      "Восстановление вне боя: 1.5"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/extra-regen-2829638276.png"
  },
  {
    "id": 131,
    "slug": "surge-of-power",
    "name_ru": "Прилив мощи",
    "name_en": "Surge of Power",
    "category": "spirit",
    "cost": 3200,
    "tier": 3,
    "description": "Усиливает выбранное умение: навсегда увеличивает его спиритическую мощь. Применив его, вы некоторое время передвигаетесь быстрее и не замедляетесь при совершении атак.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/surge-of-power-1292979587.png"
  },
  {
    "id": 132,
    "slug": "suppressor",
    "name_ru": "Подавитель",
    "name_en": "Suppressor",
    "category": "spirit",
    "cost": 1600,
    "tier": 2,
    "description": "Нанося\nспиритический урон врагам, вы также снижаете их скорострельность.",
    "stats": [
      "Спиритическая мощь: 6",
      "Сопр. пулям: 8%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/suppressor-1925087134.png"
  },
  {
    "id": 133,
    "slug": "quicksilver-reload",
    "name_ru": "Ртутная перезарядка",
    "name_en": "Quicksilver Reload",
    "category": "spirit",
    "cost": 1600,
    "tier": 2,
    "description": "Усиленное умение постепенно заряжается, благодаря чему при использовании наносит\nдоп. спиритический урон, даёт повышенную\nскорострельность и перезаряжает оружие.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/quicksilver-reload-84321454.png"
  },
  {
    "id": 134,
    "slug": "mercurial-magnum",
    "name_ru": "Ртутный Магнум",
    "name_en": "Mercurial Magnum",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Усиленное умение постепенно заряжается, благодаря чему наносит\nдоп. спиритический урон, повышает скорострельность и перезаряжает оружие при использовании. До следующей перезарядки оружия ваши пули наносят\nдоп. спиритический урон, пропорциональный вашей спиритической мощи.",
    "stats": [
      "Макс. боезапас: 20%",
      "Спиритическая мощь: 7"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/mercurial-magnum-3919289022.png"
  },
  {
    "id": 135,
    "slug": "intensifying-magazine",
    "name_ru": "Усиливающий магазин",
    "name_en": "Intensifying Magazine",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Увеличивает урон от оружия при непрерывной стрельбе.",
    "stats": [
      "Макс. боезапас: 20%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/intensifying-magazine-2407033488.png"
  },
  {
    "id": 136,
    "slug": "escalating-resilience",
    "name_ru": "Растущая стойкость",
    "name_en": "Escalating Resilience",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Увеличивает вашу сопротивляемость пулям, когда ваши пули задевают героя. Каждый выстрел может дать только одну единицу этого эффекта.",
    "stats": [
      "Макс. боезапас: 35%",
      "Бонус к здоровью: 75",
      "Урон от оружия: 18%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/escalating-resilience-2463960640.png"
  },
  {
    "id": 137,
    "slug": "swift-striker",
    "name_ru": "Быстрый стрелок",
    "name_en": "Swift Striker",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Бонусы предмета: Скорострельность: 20%; Скорость бега: 0.75mм/c.",
    "stats": [
      "Скорострельность: 20%",
      "Скорость бега: 0.75mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/swift-striker-4104549924.png"
  },
  {
    "id": 138,
    "slug": "veil-walker",
    "name_ru": "Незримый покров",
    "name_en": "Veil Walker",
    "category": "vitality",
    "cost": 3200,
    "tier": 3,
    "description": "Пройдя через вселенскую вуаль, вы получите скрытность, лечение и повышенную скорость передвижения.",
    "stats": [
      "Бонус к здоровью: 125",
      "Спиритическая мощь: 6"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/veil-walker-865958998.png"
  },
  {
    "id": 139,
    "slug": "reactive-barrier",
    "name_ru": "Барьерная реакция",
    "name_en": "Reactive Barrier",
    "category": "vitality",
    "cost": 1600,
    "tier": 2,
    "description": "Вы получаете барьер, когда оглушены, скованы, обездвижены, спите или обезмолвлены.",
    "stats": [
      "Восстановление вне боя: 1.0"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/reactive-barrier-1644605047.png"
  },
  {
    "id": 140,
    "slug": "indomitable",
    "name_ru": "Непреклонность",
    "name_en": "Indomitable",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Следующий наложенный на вас эффект оглушения, сковывания, обездвиживания, безмолвия или страха автоматически снимается. При этом вы получаете барьер, а перезарядка всех ваших умений сокращается на 20%.",
    "stats": [
      "Сопр. пулям: 10%",
      "Сопр. спиритизму: 10%",
      "Восстановление вне боя: 2.0"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/indomitable-951866250.png"
  },
  {
    "id": 141,
    "slug": "restorative-shot",
    "name_ru": "Живительный выстрел",
    "name_en": "Restorative Shot",
    "category": "weapon",
    "cost": 800,
    "tier": 1,
    "description": "Следующий выстрел вас излечит (количество будет зависеть от того, во что или кого вы попадёте).",
    "stats": [
      "Урон от оружия: 6%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/restorative-shot-3862866912.png"
  },
  {
    "id": 5,
    "slug": "titanic-magazine",
    "name_ru": "Титанический магазин",
    "name_en": "Titanic Magazine",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Бонусы предмета: Макс. боезапас: 100%; Урон от оружия: 14%.",
    "stats": [
      "Макс. боезапас: 100%",
      "Урон от оружия: 14%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/titanic-magazine-2356412290.png"
  },
  {
    "id": 142,
    "slug": "split-shot",
    "name_ru": "Веерный выстрел",
    "name_en": "Split Shot",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Ваше оружие начинает совершать мультивыстрелы.\n\nПопадание в более чем одного героя за выстрел даёт накапливаемый бонус к урону от оружия.\n\nПри каждом мультивыстреле попасть в определённую цель можно только единожды.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/split-shot-3647584222.png"
  },
  {
    "id": 143,
    "slug": "active-reload",
    "name_ru": "Активная перезарядка",
    "name_en": "Active Reload",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Нажав Перезарядка в указанный момент перезарядки, вы мгновенно завершите её и получите бонус к скорострельности, краже здоровья пулями и скорости передвижения.",
    "stats": [
      "Макс. боезапас: 20%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/active-reload-381961617.png"
  },
  {
    "id": 144,
    "slug": "magic-carpet",
    "name_ru": "Ковёр-самолёт",
    "name_en": "Magic Carpet",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Призывает волшебный ковёр, который уносит вас прочь. Вам даётся невосприимчивость к замедлениям на время полёта, но любое ваше действие его прервёт.\nВо время призыва нельзя использовать умения.",
    "stats": [
      "Длительность умений: 15%",
      "Бонус к здоровью: 125",
      "Спиритическая мощь: 14",
      "Модификатор гравитации: -15%",
      "Управление в воздухе: 25%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/magic-carpet-2800629741.png"
  },
  {
    "id": 145,
    "slug": "spirit-burn",
    "name_ru": "Спиритический ожог",
    "name_en": "Spirit Burn",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Если нанести врагу значительный спиритический урон в течение 5 сек., происходит взрыв, который наносит урон этому врагу и обжигает его. Во время горения враги получают постепенный урон, а получаемое ими лечение уменьшается.\nДля каждого врага действует отдельная перезарядка: до её окончания нельзя повторно наложить эффект. Если целью выбран не герой, урон уменьшается вдвое.",
    "stats": [
      "к дальности умений: 6%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/spirit-burn-343572757.png"
  },
  {
    "id": 146,
    "slug": "lightning-scroll",
    "name_ru": "Свиток молнии",
    "name_en": "Lightning Scroll",
    "category": "spirit",
    "cost": 6400,
    "tier": 4,
    "description": "Урон от вашего ульта накладывает\nоглушение и наносит\nдоп. спиритический урон после короткой задержки.",
    "stats": [
      "Уменьшение скорости передв. при получении спирит. урона: 24%",
      "Бонус к здоровью: 50",
      "Скорость бега: 0.75mм/c"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/lightning-scroll-493591231.png"
  },
  {
    "id": 147,
    "slug": "witchmail",
    "name_ru": "Ведьмовской доспех",
    "name_en": "Witchmail",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Когда вы получаете большой\nспиритический урон от врагов, у вашего случайно выбранного умения сокращается время перезарядки.",
    "stats": [
      "Сопр. спиритизму: 22%",
      "Спиритическая мощь: 14"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/witchmail-3028234315.png"
  },
  {
    "id": 148,
    "slug": "healing-tempo",
    "name_ru": "Целебный темп",
    "name_en": "Healing Tempo",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Когда вы накладываете на себя или союзника\nлечение, у цели будет\nповышенная скорострельность и\nbonus move speed.\n\nНе распространяется на врождённое восстановление и пассивную кражу здоровья пулями/спиритизмом.",
    "stats": [
      "Исходящее лечение: 25%",
      "Сопр. спиритизму: 10%",
      "Восстановление здоровья: 6",
      "Восстановление вне боя: 4"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/healing-tempo-1427630806.png"
  },
  {
    "id": 149,
    "slug": "armor-piercer",
    "name_ru": "Бронебой",
    "name_en": "Armor Piercer",
    "category": "weapon",
    "cost": 6400,
    "tier": 4,
    "description": "Ваши пули получают шанс стать неотвратимыми — такие прошивают врагов и игнорируют их сопротивляемость пулям.",
    "stats": [
      "Скорость пуль: 60%",
      "Урон от оружия: 8%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/armor-piercer-673001892.png"
  },
  {
    "id": 150,
    "slug": "infinite-rounds",
    "name_ru": "Бесконечные патроны",
    "name_en": "Infinite Rounds",
    "category": "weapon",
    "cost": 9999,
    "tier": 5,
    "description": "Даёт бесконечный боезапас.",
    "stats": [
      "Скорость пуль: 200%",
      "Скорострельность: 35%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/infinite-rounds-3269957497.png"
  },
  {
    "id": 151,
    "slug": "plated-armor",
    "name_ru": "Латная броня",
    "name_en": "Plated Armor",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "Даёт шанс нейтрализовать либо наносимый пулями\nурон от оружия, либо эффекты, накладываемые на вас пулями при попадании.",
    "stats": [
      "Бонус к здоровью: 130"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/plated-armor-3491236900.png"
  },
  {
    "id": 152,
    "slug": "spellbreaker",
    "name_ru": "Разрушитель чар",
    "name_en": "Spellbreaker",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "При следующем получении большого спиритического урона он будет существенно снижен.",
    "stats": [
      "Сопр. спиритизму: 18%",
      "Сопр. отриц. эффектам: 25%",
      "Бонус к здоровью: 90"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/spellbreaker-1955841979.png"
  },
  {
    "id": 153,
    "slug": "juggernaut",
    "name_ru": "Громила",
    "name_en": "Juggernaut",
    "category": "vitality",
    "cost": 6400,
    "tier": 4,
    "description": "У стреляющих в вас врагов снижается скорострельность.",
    "stats": [
      "Сопротивляемость замедлению: 50%",
      "Скорость передвижения: 2.5mм/c",
      "Сопротивляемость в ближнем бою: 25%",
      "Восстановление здоровья: 15"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/juggernaut-1250307611.png"
  },
  {
    "id": 154,
    "slug": "spellslinger",
    "name_ru": "Метатель чар",
    "name_en": "Spellslinger",
    "category": "weapon",
    "cost": 6400,
    "tier": 4,
    "description": "При использовании умения или предмета в бою вы получаете суммирующийся положительный эффект, повышающий вашу скорострельность и скорость перезарядки.\nКаждое новое использование продлевает действие эффекта.",
    "stats": [
      "Сокращение перезарядки умений: 5%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/spellslinger-2221211450.png"
  },
  {
    "id": 155,
    "slug": "stalker",
    "name_ru": "Преследователь",
    "name_en": "Stalker",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Нанесение урона от оружия на ближней дистанции открывает рану и даёт вам увеличенную скорость передвижения.\n\nРаненые враги получают\nпостепенный спиритический урон, имеют сниженную сопротивляемость пулям и становятся видимыми сквозь стены.",
    "stats": [
      "Дальность слышимости шагов: -50%",
      "Бонус к здоровью: 50"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/stalker-98582110.png"
  },
  {
    "id": 156,
    "slug": "express-shot",
    "name_ru": "Экспресс-выстрел",
    "name_en": "Express Shot",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "При следующей атаке вы быстро произведёте два выстрела один за другим. Выпущенные при этом пули имеют повышенную скорость и наносят дополнительный урон. Данная атака расходует дополнительный боезапас.",
    "stats": [
      "Скорость пуль: 60%",
      "Урон от оружия: 8%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/express-shot-690458959.png"
  },
  {
    "id": 157,
    "slug": "seraphim-wings",
    "name_ru": "Крылья серафима",
    "name_en": "Seraphim Wings",
    "category": "vitality",
    "cost": 9999,
    "tier": 5,
    "description": "Находясь в воздухе, вы наносите больше и получаете меньше урона. Вам также доступны неограниченные рывки и прыжки в воздухе.",
    "stats": [
      "Восстановление выносливости: 120%",
      "Модификатор гравитации: -70%",
      "Управление в воздухе: 100%",
      "Ускорение в воздухе: 50%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/seraphim-wings-1736094134.png"
  },
  {
    "id": 158,
    "slug": "mystical-piano",
    "name_ru": "Мистическое фортепиано",
    "name_en": "Mystical Piano",
    "category": "spirit",
    "cost": 9999,
    "tier": 5,
    "description": "После короткой задержки враги в выбранной области будут оглушены и лишены запаса выносливости. После оглушения враги будут временно ошеломлены.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/mystical-piano-2054088113.png"
  },
  {
    "id": 159,
    "slug": "nullification-burst",
    "name_ru": "Обнуляющий импульс",
    "name_en": "Nullification Burst",
    "category": "vitality",
    "cost": 9999,
    "tier": 5,
    "description": "Снимает с врагов все положительные эффекты, а также не даёт им использовать выносливость и лечение.",
    "stats": [
      "Сопр. отриц. эффектам: 40%",
      "Бонус к здоровью: 300"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/nullification-burst-3949773228.png"
  },
  {
    "id": 160,
    "slug": "celestial-blessing",
    "name_ru": "Небесное благословение",
    "name_en": "Celestial Blessing",
    "category": "vitality",
    "cost": 9999,
    "tier": 5,
    "description": "Накладывает мощнейшее очищение, которое восстанавливает силы всех ваших союзников.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/celestial-blessing-3729138568.png"
  },
  {
    "id": 161,
    "slug": "eternal-gift",
    "name_ru": "Вечный дар",
    "name_en": "Eternal Gift",
    "category": "vitality",
    "cost": 9999,
    "tier": 5,
    "description": "Периодически даёт постоянный бонус к случайной характеристике.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/eternal-gift-230297145.png"
  },
  {
    "id": 162,
    "slug": "mystic-conduit",
    "name_ru": "Мистическая связь",
    "name_en": "Mystic Conduit",
    "category": "spirit",
    "cost": 9999,
    "tier": 5,
    "description": "Даёт вам и союзникам мощную спиритическую ауру. Сила ауры меньше для союзников.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/mystic-conduit-4050602737.png"
  },
  {
    "id": 163,
    "slug": "haunting-shot",
    "name_ru": "Терзающий выстрел",
    "name_en": "Haunting Shot",
    "category": "weapon",
    "cost": 9999,
    "tier": 5,
    "description": "Ваша следующая пуля накладывает мощный отрицательный эффект, который снижает урон, лечение и скорость передвижения врага. Кроме того, она наносит\nдоп. спиритический урон пропорционально текущему здоровью цели.\n\nПуля имеет больший размер и прошивает цели насквозь.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/haunting-shot-3568217437.png"
  },
  {
    "id": 164,
    "slug": "cloak-of-opportunity",
    "name_ru": "Плащ возможностей",
    "name_en": "Cloak of Opportunity",
    "category": "vitality",
    "cost": 9999,
    "tier": 5,
    "description": "Позволяет защититься от следующей блокировки передвижения, оглушения, сковывания, обездвиживания, сна или страха и даёт вам неудержимость. Вы также получаете барьер и увеличенную скорость передвижения.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/cloak-of-opportunity-3523480953.png"
  },
  {
    "id": 165,
    "slug": "runed-gauntlets",
    "name_ru": "Рунные рукавицы",
    "name_en": "Runed Gauntlets",
    "category": "weapon",
    "cost": 9999,
    "tier": 5,
    "description": "При каждом попадании тяжёлым ударом время текущих перезарядок сокращается.",
    "stats": [
      "Дальность тяжёлого удара: 150%",
      "Сопротивляемость в ближнем бою: 50%",
      "Урон в ближнем бою: 30%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/runed-gauntlets-64550694.png"
  },
  {
    "id": 166,
    "slug": "electric-slippers",
    "name_ru": "Электротапки",
    "name_en": "Electric Slippers",
    "category": "vitality",
    "cost": 9999,
    "tier": 5,
    "description": "При скольжении вы уклоняетесь от пуль, получаете бонус к скорострельности и наносите урон врагам вокруг.\n\nПерезарядка отдельна для каждой цели.",
    "stats": [
      "Выносливость: 2",
      "Дальность скольжения: 80%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/electric-slippers-1825399334.png"
  },
  {
    "id": 167,
    "slug": "prism-blast",
    "name_ru": "Призматический взрыв",
    "name_en": "Prism Blast",
    "category": "spirit",
    "cost": 9999,
    "tier": 5,
    "description": "Вы входите в состояние пустоты, которое ненадолго даёт вам неуязвимость и запрещает выбирать вас целью. Во время действия от вас исходят вращающиеся лазерные лучи.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/prism-blast-1132564516.png"
  },
  {
    "id": 168,
    "slug": "unstable-concoction",
    "name_ru": "Нестабильный отвар",
    "name_en": "Unstable Concoction",
    "category": "spirit",
    "cost": 9999,
    "tier": 5,
    "description": "Вы принимаете отвар, который даёт вам неудержимость и повышает вашу скорость, здоровье и урон от оружия и спиритизма. Спустя короткое время вы погибаете и взрываетесь, оглушая врагов поблизости и нанося урон, пропорциональный вашему максимальному здоровью. Такая смерть сокращает время вашего возрождения на 50%.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/unstable-concoction-1558545403.png"
  },
  {
    "id": 169,
    "slug": "frostbite-charm",
    "name_ru": "Морозящий амулет",
    "name_en": "Frostbite Charm",
    "category": "spirit",
    "cost": 9999,
    "tier": 5,
    "description": "У усиленного умения сокращается время перезарядки и увеличивается спиритическая мощь. Когда умение наносит урон, цель замораживается и получает дополнительный урон.\n\nПерезарядка отдельна для каждой цели.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/frostbite-charm-2068250483.png"
  },
  {
    "id": 170,
    "slug": "shadow-strike",
    "name_ru": "Теневой удар",
    "name_en": "Shadow Strike",
    "category": "vitality",
    "cost": 9999,
    "tier": 5,
    "description": "При расходовании выносливости вы получаете невидимость без радиуса обнаружения. При нанесении удара ближнего боя в невидимом состоянии вы украдёте у цели сопротивляемость пулям и спиритизму; цель также будет получать постепенный урон.",
    "stats": [
      "Выносливость: 3",
      "Бонус к здоровью: 350"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/shadow-strike-2319629810.png"
  },
  {
    "id": 171,
    "slug": "ballistic-enchantment",
    "name_ru": "Баллистические чары",
    "name_en": "Ballistic Enchantment",
    "category": "weapon",
    "cost": 3200,
    "tier": 3,
    "description": "Выбранное умение получает повышенную дальность. Нанесение урона этим умением увеличивает урон от оружия за каждого задетого героя. Слабее действует на существ, не являющихся героями.",
    "stats": [],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/ballistic-enchantment-3294954488.png"
  },
  {
    "id": 172,
    "slug": "recharging-rush",
    "name_ru": "Прилив зарядов",
    "name_en": "Recharging Rush",
    "category": "weapon",
    "cost": 1600,
    "tier": 2,
    "description": "Нанеся значительный\nурон от оружия, вы восстанавливаете заряд у каждого умения с зарядами.",
    "stats": [
      "Макс. боезапас: 20%",
      "Урон от оружия: 10%"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/recharging-rush-1763073141.png"
  },
  {
    "id": 173,
    "slug": "golden-goose-egg",
    "name_ru": "Золотое гусиное яйцо",
    "name_en": "Golden Goose Egg",
    "category": "spirit",
    "cost": 800,
    "tier": 1,
    "description": "Вы постепенно получаете души, пока живы.",
    "stats": [
      "Снижение урона: -12%",
      "Скорость бега: 1mм/c",
      "Восстановление вне боя: 1"
    ],
    "game_version_id": 3,
    "verified_at": "2026-12-05",
    "image": "items/catalog/golden-goose-egg-2462046703.png"
  }
]

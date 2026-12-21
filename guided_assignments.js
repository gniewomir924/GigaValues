// Sparse Guided Path requirements. Each listed category contains acceptable values; omitted categories are not evaluated.
const GUIDED_ASSIGNMENTS = {
  "version": 2,
  "categories": [
    "economics",
    "technology",
    "culture",
    "social_control",
    "social_change",
    "authority",
    "foreign",
    "nation",
    "territorial_organization",
    "resource_management",
    "philosophy"
  ],
  "assignments": {
    "National Syndicalism": {
      "economics": [
        "syndicalism",
        "corporatism",
        "hierarchical_communism",
        "state_corporatism",
        "producerism",
        "social_credit",
        "integral_humanism"
      ],
      "authority": [
        "ethical_statism",
        "syndicracy",
        "productive_democracy",
        "organic_statism",
        "kratocracy"
      ],
      "culture": [
        "reactionary_modernism"
      ],
      "nation": [
        "romantic_nationalism"
      ],
      "social_control": [
        "regimentalism"
      ],
      "resource_management": [
        "protectionism"
      ],
      "philosophy": [
        "actual_idealism",
        "thomism",
        "monism"
      ]
    },
    "Brazilian Integralism": {
      "economics": [
        "corporatism",
        "producerism",
        "social_credit",
        "integral_humanism"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "authority": [
        "religious_authoritarianism",
        "organic_democracy",
        "organic_statism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "resource_management": [
        "protectionism",
        "tributary_system"
      ],
      "philosophy": [
        "thomism",
        "idealism",
        "dualism",
        "stoicism"
      ],
      "social_change": [
        "putsch"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Italian Fascism": {
      "social_control": [
        "totalism",
        "regimentalism"
      ],
      "authority": [
        "ethical_statism",
        "organic_statism",
        "syndicracy",
        "autocracy",
        "kratocracy"
      ],
      "economics": [
        "corporatism",
        "state_corporatism",
        "syndicalism",
        "hierarchical_communism",
        "producerism",
        "social_credit"
      ],
      "nation": [
        "romantic_nationalism",
        "cultural_nationalism"
      ],
      "foreign": [
        "Imperialism",
        "neo_colonialism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "technology": [
        "industrialism"
      ],
      "culture": [
        "futurism",
        "alternative_modernism",
        "reactionary_modernism"
      ],
      "resource_management": [
        "protectionism",
        "tributary_system"
      ],
      "philosophy": [
        "absolute_idealism",
        "actual_idealism",
        "monism",
        "idealism"
      ]
    },
    "Evolianism": {
      "culture": [
        "perennial_traditionalism",
        "reactionaryism"
      ],
      "authority": [
        "aristocracy",
        "organic_statism"
      ],
      "economics": [
        "feudalism"
      ],
      "philosophy": [
        "idealism",
        "stoicism",
        "dualism"
      ],
      "social_change": [
        "restorationism"
      ],
      "resource_management": [
        "tributary_system"
      ],
      "nation": [
        "dynastic_loyalty"
      ]
    },
    "Futurism": {
      "technology": [
        "industrialism",
        "prometheanism"
      ],
      "culture": [
        "alternative_modernism",
        "futurism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism",
        "neo_colonialism"
      ],
      "philosophy": [
        "materialism",
        "pragmatism"
      ],
      "social_change": [
        "revolutionism"
      ],
      "economics": [
        "producerism",
        "social_credit"
      ]
    },
    "National-Socialism": {
      "social_control": [
        "totalism"
      ],
      "territorial_organization": [
        "hypercentralism"
      ],
      "authority": [
        "autocracy",
        "ethical_statism",
        "kratocracy"
      ],
      "nation": [
        "racial_nationalism",
        "pan_nationalism",
        "restrictionism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism",
        "neo_colonialism"
      ],
      "economics": [
        "dirigisme",
        "state_corporatism"
      ],
      "culture": [
        "reactionary_modernism"
      ],
      "philosophy": [
        "monism",
        "social_darwinism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Neo-Nazism": {
      "nation": [
        "racial_nationalism",
        "restrictionism"
      ],
      "social_control": [
        "totalism"
      ],
      "territorial_organization": [
        "hypercentralism"
      ],
      "authority": [
        "autocracy",
        "ethical_statism",
        "kratocracy"
      ],
      "philosophy": [
        "monism",
        "social_darwinism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Agrarian Fascism": {
      "technology": [
        "agrarianism"
      ],
      "economics": [
        "agrarian_socialism"
      ],
      "authority": [
        "autocracy",
        "ethical_statism",
        "kratocracy"
      ],
      "nation": [
        "romantic_nationalism"
      ],
      "culture": [
        "traditionalist_conservatism"
      ],
      "social_control": [
        "disciplinarianism"
      ],
      "philosophy": [
        "idealism",
        "stoicism"
      ]
    },
    "Strasserism": {
      "economics": [
        "guild_socialism",
        "social_corporatism",
        "hierarchical_communism",
        "producerism",
        "social_credit"
      ],
      "nation": [
        "racial_nationalism"
      ],
      "authority": [
        "ethical_statism",
        "organic_statism",
        "kratocracy"
      ],
      "resource_management": [
        "protectionism"
      ],
      "philosophy": [
        "monism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Falangism": {
      "economics": [
        "corporatism",
        "state_corporatism",
        "producerism",
        "social_credit"
      ],
      "culture": [
        "traditionalist_conservatism"
      ],
      "authority": [
        "ethical_statism",
        "organic_statism",
        "kratocracy"
      ],
      "nation": [
        "romantic_nationalism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism",
        "neo_colonialism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "social_control": [
        "regimentalism"
      ],
      "resource_management": [
        "protectionism",
        "tributary_system"
      ],
      "philosophy": [
        "absolute_idealism",
        "idealism",
        "monism",
        "stoicism"
      ],
      "social_change": [
        "putsch"
      ]
    },
    "Sansepolcrismo": {
      "resource_management": [
        "Progressive_Taxation"
      ],
      "culture": [
        "progressivism",
        "alternative_modernism",
        "futurism"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism",
        "neo_colonialism"
      ],
      "philosophy": [
        "actual_idealism",
        "pragmatism"
      ],
      "economics": [
        "syndicalism",
        "producerism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Ecofascism": {
      "technology": [
        "conservationism",
        "environmentalism"
      ],
      "nation": [
        "ethnic_nationalism"
      ],
      "authority": [
        "ethical_statism",
        "kratocracy"
      ],
      "foreign": [
        "Isolationism",
        "settlerism"
      ],
      "philosophy": [
        "monism"
      ]
    },
    "Sorelianism": {
      "economics": [
        "syndicalism",
        "hierarchical_communism",
        "producerism",
        "social_credit"
      ],
      "authority": [
        "productive_democracy"
      ],
      "philosophy": [
        "materialism"
      ],
      "social_change": [
        "revolutionism",
        "insurrectionism",
        "general_strike"
      ]
    },
    "Legionarianism": {
      "nation": [
        "religious_nationalism",
        "dynastic_loyalty"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "authority": [
        "religious_authoritarianism"
      ],
      "economics": [
        "corporatism",
        "state_corporatism",
        "producerism",
        "social_credit",
        "integral_humanism"
      ],
      "social_control": [
        "regimentalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "idealism",
        "stoicism",
        "dualism"
      ],
      "social_change": [
        "revolutionism"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "Peronism": {
      "economics": [
        "dirigisme",
        "social_corporatism",
        "state_corporatism",
        "producerism",
        "social_credit"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "protectionism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "foreign": [
        "Non_Interventionism",
        "settlerism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "authority": [
        "productive_democracy",
        "organic_statism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "democratization"
      ]
    },
    "Techno-Fascism": {
      "technology": [
        "transhumanism"
      ],
      "culture": [
        "reactionary_modernism",
        "futurism"
      ],
      "economics": [
        "corporatism"
      ],
      "authority": [
        "ethical_statism",
        "kratocracy"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism",
        "neo_colonialism"
      ],
      "social_control": [
        "mass_surveillance"
      ]
    },
    "Gay Techno-Fascism": {
      "technology": [
        "transhumanism",
        "prometheanism"
      ],
      "social_control": [
        "permissivism",
        "regimentalism"
      ],
      "authority": [
        "autocracy",
        "partocracy",
        "kratocracy"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "culture": [
        "alternative_modernism",
        "postmodernism",
        "social_progressivism"
      ],
      "economics": [
        "state_capitalism"
      ],
      "foreign": [
        "Imperialism",
        "neo_colonialism"
      ]
    },
    "National Solidarity": {
      "economics": [
        "yellow_socialism"
      ],
      "authority": [
        "autocracy",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Clerical Fascism": {
      "economics": [
        "corporatism",
        "state_corporatism",
        "producerism",
        "social_credit",
        "integral_humanism"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "authority": [
        "religious_authoritarianism",
        "organic_statism"
      ],
      "nation": [
        "religious_nationalism",
        "dynastic_loyalty"
      ],
      "resource_management": [
        "protectionism"
      ],
      "philosophy": [
        "idealism",
        "dualism"
      ]
    },
    "Rexism": {
      "economics": [
        "corporatism",
        "state_corporatism",
        "producerism",
        "social_credit",
        "integral_humanism"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "authority": [
        "religious_authoritarianism",
        "organic_statism"
      ],
      "nation": [
        "religious_nationalism",
        "dynastic_loyalty"
      ],
      "foreign": [
        "armed_neutrality"
      ],
      "resource_management": [
        "protectionism"
      ],
      "philosophy": [
        "idealism",
        "dualism",
        "deontology"
      ]
    },
    "Ba'athism": {
      "nation": [
        "pan_nationalism"
      ],
      "economics": [
        "state_socialism"
      ],
      "authority": [
        "partocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "resource_management": [
        "state_enterprise_revenue",
        "tributary_system"
      ],
      "social_change": [
        "revolutionism",
        "military_coup",
        "putsch"
      ]
    },
    "Cosmist Vanguardism": {
      "technology": [
        "extropianism",
        "transhumanism",
        "prometheanism"
      ],
      "culture": [
        "futurism",
        "progressivism"
      ],
      "philosophy": [
        "materialism",
        "rationalism"
      ]
    },
    "Duginism": {
      "nation": [
        "civilizationism"
      ],
      "culture": [
        "perennial_traditionalism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism"
      ],
      "philosophy": [
        "idealism",
        "dualism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Fiumanism": {
      "economics": [
        "social_corporatism",
        "corporatism",
        "producerism",
        "social_credit"
      ],
      "nation": [
        "romantic_nationalism"
      ],
      "resource_management": [
        "protectionism"
      ],
      "philosophy": [
        "actual_idealism"
      ],
      "social_change": [
        "putsch"
      ]
    },
    "Pekerism": {
      "technology": [
        "industrialism"
      ],
      "economics": [
        "dirigisme",
        "corporatism",
        "producerism",
        "social_credit"
      ],
      "authority": [
        "partocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "philosophy": [
        "naturalism"
      ]
    },
    "Ethnonationalist Kemalism": {
      "nation": [
        "ethnic_nationalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "technology": [
        "industrialism"
      ],
      "economics": [
        "dirigisme",
        "producerism",
        "social_credit"
      ],
      "social_control": [
        "securitism"
      ],
      "philosophy": [
        "naturalism",
        "pragmatism",
        "stoicism"
      ],
      "resource_management": [
        "tributary_system"
      ],
      "authority": [
        "presidential",
        "semi_presidential"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Eneasism": {
      "nation": [
        "cultural_nationalism"
      ],
      "technology": [
        "industrialism"
      ],
      "economics": [
        "dirigisme",
        "producerism",
        "social_credit"
      ],
      "foreign": [
        "armed_neutrality",
        "settlerism"
      ],
      "philosophy": [
        "stoicism"
      ]
    },
    "Social Nationalism": {
      "nation": [
        "cultural_nationalism"
      ],
      "economics": [
        "social_market",
        "social_credit",
        "integral_humanism"
      ],
      "resource_management": [
        "Progressive_Taxation"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Ethnocacerismo": {
      "nation": [
        "ethnic_nationalism",
        "racial_nationalism"
      ],
      "authority": [
        "stratocracy",
        "kratocracy"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "economics": [
        "agrarian_socialism"
      ],
      "social_control": [
        "regimentalism"
      ],
      "social_change": [
        "guerrilla_warfare",
        "military_coup"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "National Primitivism": {
      "technology": [
        "primitivism"
      ],
      "nation": [
        "ethnic_nationalism",
        "Tribalism"
      ],
      "social_change": [
        "revolutionism"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Social-Bonapartism": {
      "authority": [
        "autocracy",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential"
      ],
      "economics": [
        "dirigisme",
        "producerism",
        "social_credit"
      ],
      "technology": [
        "industrialism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism",
        "neo_colonialism"
      ],
      "social_change": [
        "military_coup",
        "autocoup",
        "putsch"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "Tridemism": {
      "authority": [
        "meritocracy",
        "representative_democracy",
        "noocracy",
        "anocracy",
        "scientocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "resource_management": [
        "lvt"
      ],
      "economics": [
        "dirigisme"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ]
    },
    "Nationalist Kemalism": {
      "economics": [
        "dirigisme",
        "corporatism",
        "producerism",
        "social_credit"
      ],
      "culture": [
        "conservatism",
        "reactionary_modernism"
      ],
      "authority": [
        "partocracy",
        "ethical_statism",
        "kratocracy",
        "anocracy",
        "presidential",
        "parliamentary_republic"
      ],
      "nation": [
        "cultural_nationalism",
        "ethnic_nationalism"
      ],
      "foreign": [
        "Realpolitik",
        "Isolationism",
        "settlerism",
        "neo_colonialism"
      ],
      "technology": [
        "industrialism"
      ],
      "social_control": [
        "disciplinarianism",
        "regimentalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "naturalism",
        "pragmatism",
        "stoicism"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "National Collectivism": {
      "economics": [
        "state_socialism",
        "producerism",
        "social_credit"
      ],
      "resource_management": [
        "collective_distribution",
        "tributary_system",
        "circulus"
      ],
      "authority": [
        "ethical_statism",
        "kratocracy",
        "presidential",
        "semi_presidential"
      ],
      "nation": [
        "ethnic_nationalism"
      ],
      "culture": [
        "reactionary_modernism"
      ],
      "foreign": [
        "Isolationism",
        "settlerism"
      ],
      "technology": [
        "instrumentalism",
        "industrialism"
      ],
      "social_control": [
        "totalism"
      ],
      "territorial_organization": [
        "hypercentralism",
        "centralism"
      ],
      "philosophy": [
        "monism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Nazi-Maoism": {
      "economics": [
        "agrarian_socialism",
        "producerism",
        "social_credit"
      ],
      "resource_management": [
        "collective_distribution",
        "tributary_system",
        "circulus"
      ],
      "culture": [
        "reactionary_modernism"
      ],
      "authority": [
        "autocracy",
        "ethical_statism",
        "kratocracy"
      ],
      "nation": [
        "racial_nationalism"
      ],
      "foreign": [
        "alter_globalism"
      ],
      "technology": [
        "instrumentalism",
        "industrialism"
      ],
      "social_control": [
        "totalism",
        "regimentalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "monism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Savinkovism": {
      "economics": [
        "dirigisme",
        "corporatism",
        "producerism",
        "social_credit"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "negative_income_taxation",
        "tributary_system"
      ],
      "culture": [
        "reactionary_modernism"
      ],
      "authority": [
        "autocracy",
        "kratocracy"
      ],
      "nation": [
        "romantic_nationalism"
      ],
      "foreign": [
        "Imperialism",
        "irredentism",
        "settlerism",
        "neo_colonialism"
      ],
      "technology": [
        "industrialism"
      ],
      "social_control": [
        "regimentalism"
      ],
      "territorial_organization": [
        "centralism"
      ]
    },
    "Mosleyism": {
      "economics": [
        "corporatism",
        "state_corporatism",
        "producerism",
        "social_credit"
      ],
      "authority": [
        "syndicracy",
        "ethical_statism",
        "organic_statism",
        "kratocracy"
      ],
      "culture": [
        "reactionary_modernism"
      ],
      "nation": [
        "civilizationism"
      ],
      "foreign": [
        "Imperialism",
        "mercantilism",
        "settlerism",
        "neo_colonialism"
      ],
      "technology": [
        "industrialism"
      ],
      "social_control": [
        "regimentalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "resource_management": [
        "protectionism",
        "tributary_system"
      ],
      "philosophy": [
        "monism"
      ]
    },
    "Revolutionary Nationalism": {
      "economics": [
        "syndicalism",
        "guild_socialism",
        "producerism",
        "social_credit"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "culture": [
        "alternative_modernism"
      ],
      "authority": [
        "syndicracy",
        "councilism",
        "parliamentary_republic"
      ],
      "nation": [
        "pan_nationalism"
      ],
      "foreign": [
        "alter_globalism"
      ],
      "territorial_organization": [
        "subsidiarity",
        "municipalism"
      ],
      "philosophy": [
        "materialism"
      ],
      "social_change": [
        "revolutionism",
        "guerrilla_warfare"
      ]
    },
    "Volkism": {
      "nation": [
        "romantic_nationalism",
        "ethnic_nationalism",
        "restrictionism"
      ],
      "technology": [
        "agrarianism"
      ],
      "authority": [
        "autocracy",
        "organic_statism",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential"
      ],
      "culture": [
        "reactionaryism"
      ],
      "philosophy": [
        "monism",
        "idealism"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Optimateism": {
      "authority": [
        "aristocracy"
      ],
      "culture": [
        "traditionalist_conservatism"
      ],
      "resource_management": [
        "regressive_taxation"
      ],
      "nation": [
        "dynastic_loyalty"
      ]
    },
    "Integralism": {
      "culture": [
        "religious_traditionalism"
      ],
      "authority": [
        "religious_authoritarianism",
        "organic_democracy",
        "organic_statism"
      ],
      "nation": [
        "communitarianism"
      ],
      "territorial_organization": [
        "regionalism",
        "subsidiarity"
      ],
      "economics": [
        "distributism",
        "corporatism",
        "social_distributism",
        "producerism",
        "national_distributism",
        "social_credit",
        "integral_humanism"
      ],
      "resource_management": [
        "protectionism"
      ],
      "philosophy": [
        "thomism",
        "idealism",
        "dualism",
        "deontology"
      ],
      "social_change": [
        "democratization"
      ]
    },
    "National Capitalism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "resource_management": [
        "tariff_funding",
        "protectionism",
        "negative_income_taxation"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism"
      ]
    },
    "Carlism": {
      "culture": [
        "religious_traditionalism"
      ],
      "authority": [
        "absolute",
        "organic_democracy"
      ],
      "nation": [
        "religious_nationalism",
        "dynastic_loyalty"
      ],
      "territorial_organization": [
        "regionalism",
        "confederalism"
      ],
      "economics": [
        "corporatism",
        "integral_humanism"
      ],
      "social_control": [
        "legal_moralism"
      ],
      "philosophy": [
        "thomism",
        "idealism",
        "dualism",
        "deontology"
      ]
    },
    "Autocratic Monarchism": {
      "authority": [
        "absolute",
        "autocracy",
        "kratocracy"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "Theocratic Distributism": {
      "authority": [
        "theocracy"
      ],
      "economics": [
        "distributism",
        "producerism",
        "national_distributism",
        "social_credit",
        "integral_humanism"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "nation": [
        "communitarianism"
      ],
      "philosophy": [
        "thomism",
        "idealism",
        "dualism",
        "deontology"
      ]
    },
    "Reactionary Feudalism": {
      "economics": [
        "feudalism"
      ],
      "culture": [
        "reactionaryism"
      ],
      "authority": [
        "aristocracy"
      ],
      "resource_management": [
        "regressive_taxation",
        "tributary_system"
      ],
      "social_change": [
        "restorationism"
      ],
      "nation": [
        "dynastic_loyalty"
      ]
    },
    "Neo-Absolutism": {
      "authority": [
        "absolute"
      ],
      "culture": [
        "neoreactionaryism"
      ],
      "resource_management": [
        "tributary_system"
      ],
      "nation": [
        "dynastic_loyalty"
      ]
    },
    "Aristocratic Cameralism": {
      "economics": [
        "cameralism",
        "state_capitalism"
      ],
      "authority": [
        "aristocracy"
      ],
      "culture": [
        "reactionaryism"
      ],
      "resource_management": [
        "protectionism"
      ],
      "philosophy": [
        "stoicism",
        "pragmatism"
      ]
    },
    "Feudal Monarchism": {
      "economics": [
        "feudalism"
      ],
      "culture": [
        "traditionalist_conservatism"
      ],
      "authority": [
        "aristocracy"
      ],
      "territorial_organization": [
        "suzerainty"
      ],
      "resource_management": [
        "tributary_system"
      ],
      "nation": [
        "dynastic_loyalty"
      ]
    },
    "Clerical Monarchism": {
      "authority": [
        "religious_authoritarianism",
        "absolute"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "nation": [
        "religious_nationalism",
        "dynastic_loyalty"
      ],
      "philosophy": [
        "thomism",
        "idealism",
        "deontology",
        "dualism"
      ],
      "economics": [
        "integral_humanism"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "Developmental Theocracy": {
      "authority": [
        "theocracy"
      ],
      "nation": [
        "religious_nationalism",
        "dynastic_loyalty"
      ],
      "technology": [
        "industrialism"
      ],
      "culture": [
        "traditionalist_conservatism",
        "religious_traditionalism"
      ],
      "economics": [
        "dirigisme",
        "producerism",
        "social_credit",
        "integral_humanism"
      ],
      "philosophy": [
        "idealism",
        "dualism",
        "deontology",
        "stoicism"
      ]
    },
    "Classical Eurasianism": {
      "nation": [
        "civilizationism"
      ],
      "culture": [
        "traditionalist_conservatism"
      ],
      "foreign": [
        "Realpolitik"
      ],
      "economics": [
        "dirigisme",
        "producerism",
        "social_credit"
      ],
      "territorial_organization": [
        "suzerainty"
      ],
      "resource_management": [
        "protectionism"
      ],
      "philosophy": [
        "idealism"
      ]
    },
    "Mladorossism": {
      "authority": [
        "absolute"
      ],
      "economics": [
        "state_socialism",
        "dirigisme",
        "producerism",
        "social_credit"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "social_control": [
        "regimentalism"
      ],
      "resource_management": [
        "protectionism",
        "tributary_system"
      ],
      "philosophy": [
        "idealism"
      ],
      "nation": [
        "dynastic_loyalty"
      ]
    },
    "National Social Capitalism": {
      "economics": [
        "social_market",
        "integral_humanism"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "negative_income_taxation",
        "tributary_system"
      ],
      "nation": [
        "ethnic_nationalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "authority": [
        "presidential",
        "semi_presidential"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Right-State Liberalism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "resource_management": [
        "flat_taxation",
        "negative_income_taxation"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "philosophy": [
        "pragmatism"
      ]
    },
    "Monarquia Syndicalista": {
      "economics": [
        "syndicalism",
        "producerism",
        "social_credit",
        "integral_humanism"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "authority": [
        "semi_constitutional",
        "syndicracy",
        "organic_democracy"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "foreign": [
        "Non_Interventionism",
        "settlerism"
      ],
      "social_control": [
        "disciplinarianism"
      ],
      "territorial_organization": [
        "regionalism",
        "subsidiarity"
      ],
      "philosophy": [
        "idealism"
      ]
    },
    "Serenissimism": {
      "economics": [
        "cameralism",
        "corporatism",
        "producerism",
        "social_credit"
      ],
      "resource_management": [
        "tariff_funding"
      ],
      "culture": [
        "traditionalist_conservatism"
      ],
      "authority": [
        "aristocracy",
        "oligarchy",
        "kratocracy",
        "noocracy"
      ],
      "nation": [
        "communitarianism",
        "dynastic_loyalty"
      ],
      "foreign": [
        "mercantilism",
        "neo_colonialism"
      ],
      "social_control": [
        "legal_moralism"
      ],
      "territorial_organization": [
        "suzerainty"
      ],
      "philosophy": [
        "pragmatism"
      ]
    },
    "National Conservatism": {
      "nation": [
        "cultural_nationalism",
        "restrictionism"
      ],
      "culture": [
        "conservatism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "social_control": [
        "legal_moralism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Paternalistic Conservatism": {
      "economics": [
        "paternalistic_capitalism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "culture": [
        "conservatism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "resource_management": [
        "Progressive_Taxation"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Buchanan Paleoconservatism": {
      "culture": [
        "paleoconservatism"
      ],
      "nation": [
        "cultural_nationalism",
        "restrictionism"
      ],
      "resource_management": [
        "tariff_funding"
      ],
      "foreign": [
        "Isolationism",
        "settlerism"
      ],
      "social_control": [
        "legal_moralism"
      ],
      "philosophy": [
        "pragmatism"
      ]
    },
    "Hard Right Paleoconservatism": {
      "culture": [
        "paleoconservatism",
        "religious_traditionalism"
      ],
      "nation": [
        "cultural_nationalism",
        "restrictionism"
      ],
      "foreign": [
        "Isolationism",
        "settlerism"
      ],
      "social_control": [
        "legal_moralism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "economics": [
        "integral_humanism"
      ]
    },
    "Old Right Paleoconservatism": {
      "culture": [
        "paleoconservatism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "foreign": [
        "Isolationism",
        "Non_Interventionism"
      ],
      "territorial_organization": [
        "federalism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "authority": [
        "semi_presidential"
      ]
    },
    "Neoconservatism": {
      "foreign": [
        "Interventionism"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "economics": [
        "residualism"
      ],
      "culture": [
        "liberal_conservatism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ]
    },
    "Mesoconservatism": {
      "culture": [
        "conservatism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "foreign": [
        "Interventionism",
        "containment"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Red Toryism": {
      "culture": [
        "traditionalist_conservatism"
      ],
      "nation": [
        "communitarianism",
        "cultural_nationalism",
        "dynastic_loyalty"
      ],
      "authority": [
        "constitutional",
        "organic_democracy",
        "parliamentary_republic"
      ],
      "economics": [
        "social_distributism",
        "paternalistic_capitalism",
        "national_distributism"
      ],
      "philosophy": [
        "idealism",
        "virtue_ethics"
      ],
      "social_change": [
        "reformism",
        "democratization"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Green Conservatism": {
      "technology": [
        "conservationism",
        "environmentalism"
      ],
      "culture": [
        "conservatism"
      ],
      "economics": [
        "social_market"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism"
      ],
      "territorial_organization": [
        "subsidiarity"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Clerical Conservatism": {
      "culture": [
        "religious_traditionalism"
      ],
      "nation": [
        "religious_nationalism",
        "dynastic_loyalty"
      ],
      "social_control": [
        "legal_moralism"
      ],
      "philosophy": [
        "thomism",
        "idealism",
        "deontology",
        "dualism"
      ],
      "economics": [
        "integral_humanism"
      ]
    },
    "Gaullism": {
      "economics": [
        "dirigisme"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "foreign": [
        "armed_neutrality",
        "settlerism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "culture": [
        "secularism"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "Free-Market Conservatism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "culture": [
        "conservatism"
      ],
      "nation": [
        "civic_nationalism",
        "individualism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "philosophy": [
        "deontology"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ]
    },
    "Agrarian Conservatism": {
      "technology": [
        "agrarianism"
      ],
      "economics": [
        "distributism",
        "producerism",
        "national_distributism",
        "social_credit"
      ],
      "culture": [
        "conservatism"
      ],
      "nation": [
        "communitarianism"
      ],
      "authority": [
        "organic_democracy"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "democratization"
      ]
    },
    "Liberal Toryism": {
      "culture": [
        "progressive_conservatism",
        "conservatism"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Social Gaullism": {
      "economics": [
        "yellow_socialism",
        "rhine_capitalism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "foreign": [
        "armed_neutrality"
      ],
      "culture": [
        "progressive_conservatism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Neo-Gaullism": {
      "nation": [
        "civic_nationalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "culture": [
        "liberal_conservatism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "Bonapartist Gaullism": {
      "authority": [
        "autocracy",
        "kratocracy"
      ],
      "territorial_organization": [
        "hypercentralism"
      ],
      "economics": [
        "dirigisme",
        "producerism",
        "social_credit"
      ],
      "technology": [
        "industrialism"
      ],
      "foreign": [
        "armed_neutrality",
        "settlerism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "philosophy": [
        "pragmatism"
      ]
    },
    "Conservative Atlanticism": {
      "nation": [
        "civilizationism"
      ],
      "foreign": [
        "Realpolitik",
        "containment",
        "neo_colonialism"
      ],
      "culture": [
        "liberal_conservatism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ]
    },
    "Neoconservative Atlanticism": {
      "foreign": [
        "Interventionism",
        "containment"
      ],
      "nation": [
        "civilizationism"
      ],
      "social_control": [
        "securitism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ]
    },
    "One-Nation Conservatism": {
      "social_control": [
        "civic_paternalism"
      ],
      "culture": [
        "progressive_conservatism"
      ],
      "resource_management": [
        "Progressive_Taxation"
      ],
      "authority": [
        "organic_democracy"
      ],
      "philosophy": [
        "pragmatism",
        "skepticism"
      ],
      "social_change": [
        "reformism",
        "democratization"
      ],
      "economics": [
        "social_credit"
      ]
    },
    "Conservative Kemalism": {
      "territorial_organization": [
        "centralism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "culture": [
        "conservatism"
      ],
      "philosophy": [
        "naturalism",
        "empiricism",
        "rationalism",
        "pragmatism"
      ],
      "social_change": [
        "reformism"
      ],
      "authority": [
        "presidential",
        "semi_presidential"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Conservative Technoliberalism": {
      "technology": [
        "post_industrialism"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "culture": [
        "liberal_conservatism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Right-Social Authoritarianism": {
      "social_control": [
        "securitism",
        "civic_paternalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "authority": [
        "autocracy",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential"
      ],
      "culture": [
        "conservatism"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "Kjærsgaardism": {
      "nation": [
        "cultural_nationalism",
        "restrictionism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Kekkonism": {
      "foreign": [
        "armed_neutrality",
        "Non_Interventionism"
      ],
      "economics": [
        "neo_corporatism",
        "dirigisme"
      ],
      "technology": [
        "industrialism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "Reform Gaullism": {
      "economics": [
        "neo_corporatism",
        "yellow_socialism",
        "dirigisme"
      ],
      "culture": [
        "progressive_conservatism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Paleoconservatism": {
      "culture": [
        "paleoconservatism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "economics": [
        "distributism",
        "national_distributism"
      ],
      "resource_management": [
        "tariff_funding"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "social_control": [
        "legal_moralism"
      ],
      "foreign": [
        "Isolationism",
        "settlerism"
      ],
      "territorial_organization": [
        "federalism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ]
    },
    "Putinism": {
      "economics": [
        "state_capitalism",
        "corporatocracy",
        "dirigisme"
      ],
      "resource_management": [
        "flat_taxation",
        "tributary_system"
      ],
      "culture": [
        "conservatism",
        "traditionalist_conservatism"
      ],
      "authority": [
        "autocracy",
        "oligarchy",
        "kratocracy"
      ],
      "nation": [
        "civilizationism"
      ],
      "foreign": [
        "Imperialism",
        "Realpolitik",
        "irredentism",
        "settlerism",
        "neo_colonialism"
      ],
      "technology": [
        "industrialism",
        "instrumentalism"
      ],
      "social_control": [
        "securitism",
        "mass_surveillance"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "autocoup"
      ]
    },
    "Post-Soviet Autocracy": {
      "economics": [
        "state_capitalism",
        "corporatocracy",
        "producerism"
      ],
      "resource_management": [
        "flat_taxation",
        "tributary_system"
      ],
      "culture": [
        "conservatism"
      ],
      "authority": [
        "autocracy",
        "oligarchy",
        "kratocracy"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "foreign": [
        "Realpolitik",
        "neo_colonialism"
      ],
      "technology": [
        "industrialism"
      ],
      "social_control": [
        "securitism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "autocoup"
      ]
    },
    "Radicalism": {
      "culture": [
        "civil_liberalism",
        "secular_humanism",
        "secularism"
      ],
      "authority": [
        "representative_democracy",
        "demarchy",
        "deliberative_democracy",
        "sortition",
        "noocracy",
        "anocracy",
        "scientocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "nation": [
        "civic_nationalism",
        "individualism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "philosophy": [
        "naturalism",
        "pluralism",
        "rationalism",
        "empiricism",
        "utilitarianism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Third Way": {
      "economics": [
        "third_way"
      ],
      "technology": [
        "post_industrialism"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization",
        "negotiated_transition"
      ]
    },
    "Christian Democracy": {
      "economics": [
        "social_market",
        "integral_humanism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "philosophy": [
        "thomism",
        "idealism",
        "deontology",
        "dualism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization",
        "negotiated_transition"
      ],
      "territorial_organization": [
        "subsidiarity"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Compassionate Conservatism": {
      "social_control": [
        "civic_paternalism"
      ],
      "culture": [
        "conservatism"
      ],
      "philosophy": [
        "idealism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Rockefeller Republicanism": {
      "culture": [
        "liberal_conservatism"
      ],
      "foreign": [
        "Internationalism",
        "containment"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Democratic Transhumanism": {
      "technology": [
        "transhumanism"
      ],
      "economics": [
        "basic_income_capitalism",
        "social_credit"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "culture": [
        "progressivism"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "nation": [
        "Cosmopolitanism"
      ],
      "philosophy": [
        "utilitarianism",
        "naturalism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Neo-Solidarism": {
      "economics": [
        "social_solidarity_economy",
        "producerism",
        "social_credit"
      ],
      "culture": [
        "social_progressivism"
      ],
      "technology": [
        "ecomodernism",
        "environmentalism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ],
      "resource_management": [
        "circulus"
      ]
    },
    "Steppe Eurasianism": {
      "nation": [
        "civilizationism"
      ],
      "resource_management": [
        "state_enterprise_revenue",
        "tributary_system"
      ],
      "philosophy": [
        "idealism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Classical Kemalism": {
      "economics": [
        "dirigisme",
        "producerism",
        "social_credit"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "culture": [
        "progressivism",
        "secular_humanism",
        "secularism"
      ],
      "technology": [
        "industrialism"
      ],
      "philosophy": [
        "positivism",
        "empiricism",
        "naturalism",
        "rationalism",
        "pragmatism"
      ],
      "social_change": [
        "reformism"
      ],
      "authority": [
        "scientocracy"
      ]
    },
    "Centrist Kemalism": {
      "nation": [
        "civic_nationalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "scientocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "philosophy": [
        "positivism",
        "naturalism",
        "empiricism",
        "rationalism",
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Catholic Social Teaching": {
      "nation": [
        "communitarianism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "technology": [
        "conservationism",
        "environmentalism"
      ],
      "authority": [
        "organic_democracy"
      ],
      "philosophy": [
        "thomism",
        "idealism",
        "deontology",
        "dualism",
        "virtue_ethics"
      ],
      "social_change": [
        "reformism",
        "democratization"
      ],
      "economics": [
        "integral_humanism"
      ]
    },
    "Bleeding-Heart Authoritarianism": {
      "authority": [
        "autocracy",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "social_control": [
        "permissivism"
      ],
      "culture": [
        "progressivism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "Austro-Corporatism": {
      "economics": [
        "neo_corporatism",
        "state_corporatism",
        "integral_humanism"
      ],
      "foreign": [
        "armed_neutrality"
      ],
      "authority": [
        "organic_democracy",
        "organic_statism"
      ],
      "resource_management": [
        "protectionism"
      ],
      "philosophy": [
        "thomism",
        "idealism"
      ],
      "social_change": [
        "democratization"
      ]
    },
    "Davos System": {
      "economics": [
        "rhine_capitalism",
        "third_way"
      ],
      "resource_management": [
        "Progressive_Taxation"
      ],
      "culture": [
        "progressivism",
        "civil_liberalism"
      ],
      "authority": [
        "technocracy",
        "noocracy",
        "scientocracy",
        "semi_presidential"
      ],
      "nation": [
        "Cosmopolitanism"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "technology": [
        "post_industrialism",
        "ecomodernism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "territorial_organization": [
        "federalism"
      ],
      "philosophy": [
        "pragmatism",
        "naturalism",
        "utilitarianism",
        "empiricism",
        "pluralism",
        "rationalism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Nordic Model": {
      "economics": [
        "neo_corporatism",
        "rhine_capitalism",
        "ghent_system",
        "social_credit"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "negative_income_taxation"
      ],
      "social_control": [
        "civic_paternalism",
        "rehabilitationism"
      ],
      "culture": [
        "social_progressivism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "philosophy": [
        "utilitarianism",
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization",
        "negotiated_transition"
      ]
    },
    "Social Democracy": {
      "economics": [
        "social_market",
        "keynesianism",
        "social_credit",
        "integral_humanism"
      ],
      "resource_management": [
        "Progressive_Taxation"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "culture": [
        "social_progressivism"
      ],
      "social_control": [
        "civic_paternalism",
        "rehabilitationism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "philosophy": [
        "utilitarianism",
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization",
        "negotiated_transition"
      ]
    },
    "Conservative Social Democracy": {
      "culture": [
        "conservatism"
      ],
      "nation": [
        "communitarianism"
      ],
      "economics": [
        "social_market",
        "integral_humanism"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "negative_income_taxation"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "philosophy": [
        "utilitarianism",
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Social Distributism": {
      "economics": [
        "social_distributism",
        "distributism",
        "producerism",
        "national_distributism",
        "social_credit",
        "integral_humanism"
      ],
      "nation": [
        "communitarianism"
      ],
      "resource_management": [
        "Progressive_Taxation"
      ],
      "foreign": [
        "alter_globalism"
      ],
      "authority": [
        "organic_democracy"
      ],
      "philosophy": [
        "thomism",
        "deontology",
        "idealism"
      ],
      "social_change": [
        "democratization"
      ]
    },
    "Eurocommunism": {
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "resource_management": [
        "Progressive_Taxation"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism"
      ],
      "social_change": [
        "reformism",
        "evolutionism",
        "electoralism",
        "democratization"
      ],
      "economics": [
        "social_credit",
        "scientific_socialism"
      ]
    },
    "Liberal Socialism": {
      "economics": [
        "market_socialism",
        "producerism",
        "barter_trade",
        "social_credit"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "authority": [
        "representative_democracy",
        "deliberative_democracy",
        "noocracy"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "state_enterprise_revenue",
        "negative_income_taxation",
        "tributary_system"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "deontology",
        "pluralism",
        "existentialism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization",
        "negotiated_transition"
      ]
    },
    "Social Georgism": {
      "resource_management": [
        "lvt",
        "mixed_lvt",
        "negative_income_taxation"
      ],
      "economics": [
        "social_market",
        "integral_humanism"
      ],
      "culture": [
        "social_progressivism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "philosophy": [
        "utilitarianism",
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Agrarian Social Democracy": {
      "technology": [
        "agrarianism"
      ],
      "nation": [
        "communitarianism"
      ],
      "economics": [
        "social_distributism",
        "producerism",
        "national_distributism",
        "social_credit",
        "integral_humanism"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "negative_income_taxation"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "philosophy": [
        "utilitarianism",
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Progressive Corporatism": {
      "economics": [
        "neo_corporatism",
        "rhine_capitalism",
        "corporatism",
        "ghent_system",
        "producerism",
        "social_credit"
      ],
      "culture": [
        "social_progressivism"
      ],
      "resource_management": [
        "Progressive_Taxation"
      ],
      "authority": [
        "representative_democracy",
        "organic_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Left-Gaullism": {
      "economics": [
        "dirigisme"
      ],
      "foreign": [
        "armed_neutrality"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "resource_management": [
        "Progressive_Taxation"
      ],
      "culture": [
        "social_progressivism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Labour Atlanticism": {
      "economics": [
        "keynesianism",
        "social_credit"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "negative_income_taxation"
      ],
      "culture": [
        "social_progressivism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "nation": [
        "civilizationism"
      ],
      "foreign": [
        "Internationalism",
        "containment"
      ],
      "philosophy": [
        "utilitarianism",
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Green Social Democracy": {
      "technology": [
        "environmentalism"
      ],
      "economics": [
        "social_market",
        "integral_humanism"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "negative_income_taxation"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "culture": [
        "social_progressivism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "foreign": [
        "Internationalism"
      ],
      "philosophy": [
        "utilitarianism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Geo-Social Democracy": {
      "resource_management": [
        "lvt",
        "mixed_lvt"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "culture": [
        "social_progressivism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "philosophy": [
        "utilitarianism",
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Christian Social Democracy": {
      "nation": [
        "communitarianism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "negative_income_taxation",
        "circulus"
      ],
      "economics": [
        "social_solidarity_economy"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "philosophy": [
        "thomism",
        "idealism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Police Labourism": {
      "social_control": [
        "securitism",
        "civic_paternalism",
        "retributivism"
      ],
      "philosophy": [
        "utilitarianism",
        "pragmatism"
      ]
    },
    "Ecevitism": {
      "resource_management": [
        "Progressive_Taxation"
      ],
      "culture": [
        "social_progressivism"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "philosophy": [
        "positivism",
        "naturalism",
        "empiricism",
        "rationalism",
        "materialism",
        "pragmatism",
        "utilitarianism"
      ],
      "social_change": [
        "reformism"
      ],
      "authority": [
        "scientocracy"
      ]
    },
    "Left-Social Authoritarianism": {
      "authority": [
        "autocracy",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "state_enterprise_revenue",
        "tributary_system"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "economics": [
        "dirigisme",
        "social_credit"
      ],
      "philosophy": [
        "pragmatism"
      ]
    },
    "Progressive Social Authoritarianism": {
      "authority": [
        "autocracy",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential"
      ],
      "culture": [
        "progressivism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "state_enterprise_revenue",
        "tributary_system"
      ],
      "economics": [
        "dirigisme"
      ],
      "philosophy": [
        "pragmatism"
      ]
    },
    "Left-Wing Populism": {
      "authority": [
        "referendum_democracy",
        "anocracy",
        "presidential",
        "parliamentary_republic"
      ],
      "resource_management": [
        "Confiscatory_Taxation"
      ],
      "foreign": [
        "alter_globalism"
      ],
      "culture": [
        "social_progressivism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "democratization"
      ]
    },
    "Left-Social Democracy": {
      "economics": [
        "market_socialism",
        "producerism",
        "social_credit",
        "integral_humanism"
      ],
      "resource_management": [
        "Confiscatory_Taxation",
        "Progressive_Taxation"
      ],
      "culture": [
        "social_progressivism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "nation": [
        "communitarianism"
      ],
      "foreign": [
        "alter_globalism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "philosophy": [
        "utilitarianism",
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization",
        "negotiated_transition"
      ]
    },
    "Social-Helveticism": {
      "authority": [
        "referendum_democracy",
        "parliamentary_republic"
      ],
      "territorial_organization": [
        "federalism"
      ],
      "foreign": [
        "armed_neutrality"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "philosophy": [
        "pluralism",
        "utilitarianism"
      ],
      "social_change": [
        "reformism",
        "democratization"
      ]
    },
    "Left Kemalism": {
      "economics": [
        "state_socialism",
        "market_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "state_enterprise_revenue",
        "Confiscatory_Taxation",
        "tributary_system"
      ],
      "culture": [
        "social_progressivism",
        "secularism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "scientocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "foreign": [
        "armed_neutrality"
      ],
      "technology": [
        "industrialism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "positivism",
        "naturalism",
        "empiricism",
        "materialism",
        "rationalism",
        "pragmatism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ]
    },
    "Longism": {
      "economics": [
        "keynesianism",
        "paternalistic_capitalism"
      ],
      "resource_management": [
        "Confiscatory_Taxation"
      ],
      "culture": [
        "progressive_conservatism"
      ],
      "authority": [
        "representative_democracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "foreign": [
        "Isolationism"
      ],
      "technology": [
        "instrumentalism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "territorial_organization": [
        "federalism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Classical Liberalism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "authority": [
        "minarchism",
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "social_control": [
        "civil_libertarianism",
        "free_speech_absolutism"
      ],
      "nation": [
        "individualism",
        "open_borders"
      ],
      "philosophy": [
        "deontology",
        "pluralism",
        "naturalism",
        "rationalism",
        "empiricism",
        "skepticism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization",
        "negotiated_transition"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Neoliberalism": {
      "economics": [
        "laissez_faire",
        "residualism",
        "barter_trade"
      ],
      "foreign": [
        "Globalism"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "empiricism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "National Liberalism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "culture": [
        "conservative_liberalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ],
      "resource_management": [
        "negative_income_taxation"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Social Liberalism": {
      "economics": [
        "social_market",
        "integral_humanism"
      ],
      "resource_management": [
        "Progressive_Taxation"
      ],
      "culture": [
        "civil_liberalism",
        "secularism",
        "abortionism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "authority": [
        "representative_democracy",
        "deliberative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "philosophy": [
        "absolute_idealism",
        "pluralism",
        "utilitarianism"
      ],
      "nation": [
        "individualism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization",
        "negotiated_transition"
      ]
    },
    "Ordoliberalism": {
      "economics": [
        "ordnungspolitik",
        "social_market",
        "integral_humanism"
      ],
      "culture": [
        "conservative_liberalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Bleeding-Heart Liberalism": {
      "economics": [
        "basic_income_capitalism",
        "social_credit"
      ],
      "culture": [
        "social_progressivism"
      ],
      "social_control": [
        "civil_libertarianism",
        "rehabilitationism"
      ],
      "nation": [
        "Cosmopolitanism",
        "individualism"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "philosophy": [
        "utilitarianism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Bleeding-Heart Libertarianism": {
      "authority": [
        "minarchism"
      ],
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "nation": [
        "Cosmopolitanism",
        "individualism",
        "open_borders"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "philosophy": [
        "deontology"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Geo-Liberalism": {
      "resource_management": [
        "lvt",
        "mixed_lvt"
      ],
      "economics": [
        "basic_income_capitalism",
        "social_credit"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Green Liberalism": {
      "technology": [
        "environmentalism"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "economics": [
        "social_market",
        "integral_humanism"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Whiggism": {
      "authority": [
        "constitutional",
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "culture": [
        "conservative_liberalism"
      ],
      "philosophy": [
        "pluralism",
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization",
        "negotiated_transition"
      ]
    },
    "Muscular Liberalism": {
      "culture": [
        "civil_liberalism"
      ],
      "foreign": [
        "Interventionism",
        "containment",
        "settlerism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ]
    },
    "Liberal Atlanticism": {
      "culture": [
        "civil_liberalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "nation": [
        "civilizationism"
      ],
      "foreign": [
        "Interventionism",
        "containment"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Transatlantic Federalism": {
      "territorial_organization": [
        "federalism"
      ],
      "nation": [
        "civilizationism"
      ],
      "foreign": [
        "Globalism",
        "containment",
        "neo_colonialism"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "philosophy": [
        "pragmatism",
        "pluralism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "New Deal Liberalism": {
      "economics": [
        "keynesianism"
      ],
      "resource_management": [
        "Progressive_Taxation"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "philosophy": [
        "pragmatism",
        "utilitarianism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Venizelism": {
      "culture": [
        "conservative_liberalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "nation": [
        "pan_nationalism"
      ],
      "foreign": [
        "Imperialism",
        "irredentism",
        "settlerism",
        "neo_colonialism"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Liberal Kemalism": {
      "culture": [
        "civil_liberalism",
        "secularism"
      ],
      "nation": [
        "civic_nationalism",
        "individualism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "scientocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "philosophy": [
        "positivism",
        "naturalism",
        "empiricism",
        "pluralism",
        "rationalism",
        "pragmatism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Liberal Social Authoritarianism": {
      "authority": [
        "autocracy",
        "kratocracy"
      ],
      "philosophy": [
        "pragmatism"
      ]
    },
    "Techno-Social Liberalism": {
      "technology": [
        "post_industrialism"
      ],
      "economics": [
        "social_market",
        "integral_humanism"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "negative_income_taxation"
      ],
      "culture": [
        "progressivism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "scientocracy",
        "parliamentary_republic"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "philosophy": [
        "positivism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Technoliberalism": {
      "technology": [
        "post_industrialism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "nation": [
        "Cosmopolitanism",
        "individualism"
      ],
      "authority": [
        "representative_democracy",
        "liquid_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "philosophy": [
        "deontology"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "American Model": {
      "territorial_organization": [
        "federalism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "nation": [
        "civic_nationalism",
        "individualism"
      ],
      "foreign": [
        "Interventionism",
        "containment"
      ],
      "economics": [
        "residualism"
      ],
      "philosophy": [
        "pluralism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ]
    },
    "Techno-Neoliberalism": {
      "authority": [
        "technocracy",
        "noocracy",
        "scientocracy"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "technology": [
        "post_industrialism"
      ],
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "nation": [
        "Cosmopolitanism"
      ],
      "philosophy": [
        "rationalism"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Tsaingwenism": {
      "economics": [
        "third_way"
      ],
      "culture": [
        "progressivism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "technology": [
        "environmentalism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "Liberal Imperialism": {
      "economics": [
        "laissez_faire",
        "ordnungspolitik",
        "barter_trade"
      ],
      "culture": [
        "conservative_liberalism",
        "civil_liberalism",
        "liberal_conservatism"
      ],
      "authority": [
        "representative_democracy",
        "meritocracy",
        "noocracy",
        "anocracy",
        "scientocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "nation": [
        "cultural_nationalism",
        "civic_nationalism",
        "individualism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism",
        "neo_colonialism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "philosophy": [
        "pragmatism",
        "pluralism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ]
    },
    "Liberal Meritocracy": {
      "economics": [
        "social_market",
        "third_way",
        "social_credit",
        "integral_humanism"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "negative_income_taxation"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "authority": [
        "meritocracy",
        "noocracy",
        "scientocracy"
      ],
      "nation": [
        "civic_nationalism",
        "individualism"
      ],
      "foreign": [
        "Interventionism",
        "Globalism",
        "neo_colonialism"
      ],
      "technology": [
        "post_industrialism",
        "ecomodernism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "territorial_organization": [
        "federalism"
      ],
      "philosophy": [
        "rationalism",
        "pragmatism",
        "pluralism",
        "empiricism",
        "utilitarianism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Christian Socialism": {
      "nation": [
        "communitarianism"
      ],
      "economics": [
        "utopian_socialism",
        "integral_humanism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "philosophy": [
        "idealism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ]
    },
    "National Bolshevism": {
      "economics": [
        "state_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "partocracy"
      ],
      "nation": [
        "cultural_nationalism",
        "romantic_nationalism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism",
        "neo_colonialism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Democratic Socialism": {
      "economics": [
        "market_socialism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "culture": [
        "social_progressivism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "pluralism",
        "existentialism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ],
      "social_control": [
        "rehabilitationism"
      ]
    },
    "Conservative Socialism": {
      "economics": [
        "state_socialism"
      ],
      "resource_management": [
        "Confiscatory_Taxation"
      ],
      "culture": [
        "conservatism",
        "traditionalist_conservatism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Paleosocialism": {
      "economics": [
        "state_socialism",
        "integral_humanism"
      ],
      "culture": [
        "paleoconservatism"
      ],
      "nation": [
        "communitarianism",
        "cultural_nationalism"
      ],
      "foreign": [
        "Isolationism",
        "settlerism"
      ],
      "resource_management": [
        "Confiscatory_Taxation"
      ],
      "philosophy": [
        "pragmatism"
      ]
    },
    "Cybernetic Socialism": {
      "economics": [
        "state_socialism",
        "dirigisme",
        "cybernetic_socialism",
        "scientific_socialism"
      ],
      "authority": [
        "technocracy",
        "digital_democracy",
        "noocracy",
        "scientocracy"
      ],
      "technology": [
        "prometheanism"
      ],
      "culture": [
        "progressivism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "philosophy": [
        "historical_materialism",
        "positivism",
        "materialism",
        "rationalism",
        "empiricism",
        "naturalism"
      ]
    },
    "Utopian Communitarianism": {
      "economics": [
        "utopian_socialism",
        "integral_humanism"
      ],
      "authority": [
        "communalism"
      ],
      "nation": [
        "communitarianism"
      ],
      "culture": [
        "progressivism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ]
    },
    "Syndicalist Republicanism": {
      "economics": [
        "syndicalism",
        "producerism",
        "social_credit"
      ],
      "authority": [
        "representative_democracy",
        "syndicracy",
        "productive_democracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "culture": [
        "social_progressivism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ]
    },
    "Left-Eurasianism": {
      "nation": [
        "civilizationism"
      ],
      "economics": [
        "state_socialism",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "foreign": [
        "alter_globalism"
      ],
      "authority": [
        "partocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ]
    },
    "Socialist Kemalism": {
      "economics": [
        "state_socialism",
        "dirigisme",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "technology": [
        "industrialism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "culture": [
        "progressivism"
      ],
      "philosophy": [
        "historical_materialism",
        "positivism",
        "naturalism",
        "empiricism",
        "materialism",
        "rationalism",
        "pragmatism"
      ],
      "resource_management": [
        "tributary_system"
      ],
      "authority": [
        "scientocracy",
        "presidential",
        "semi_presidential"
      ]
    },
    "Socialist Technoliberalism": {
      "economics": [
        "market_socialism",
        "producerism",
        "barter_trade",
        "social_credit"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "foreign": [
        "alter_globalism"
      ],
      "resource_management": [
        "Progressive_Taxation",
        "negative_income_taxation"
      ],
      "nation": [
        "individualism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Mugabeism": {
      "economics": [
        "agrarian_socialism",
        "producerism",
        "social_credit"
      ],
      "nation": [
        "pan_nationalism"
      ],
      "authority": [
        "partocracy",
        "autocracy",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ]
    },
    "Old Left-Populism": {
      "economics": [
        "state_socialism"
      ],
      "culture": [
        "conservatism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "philosophy": [
        "pragmatism"
      ],
      "social_change": [
        "electoralism",
        "democratization"
      ],
      "foreign": [
        "settlerism"
      ]
    },
    "Left-State Liberalism": {
      "resource_management": [
        "Progressive_Taxation"
      ],
      "culture": [
        "progressivism"
      ],
      "nation": [
        "Cosmopolitanism"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "economics": [
        "dirigisme",
        "social_credit"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "utilitarianism",
        "pragmatism"
      ],
      "social_change": [
        "reformism"
      ],
      "authority": [
        "presidential",
        "semi_presidential"
      ]
    },
    "American Technocracy": {
      "economics": [
        "state_socialism",
        "cybernetic_socialism",
        "producerism",
        "social_credit"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "culture": [
        "progressivism"
      ],
      "authority": [
        "technocracy",
        "noocracy",
        "scientocracy"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "foreign": [
        "Isolationism"
      ],
      "technology": [
        "prometheanism"
      ],
      "social_control": [
        "civic_paternalism",
        "mass_surveillance"
      ],
      "territorial_organization": [
        "federalism"
      ],
      "philosophy": [
        "positivism",
        "naturalism",
        "materialism",
        "utilitarianism",
        "rationalism",
        "empiricism"
      ],
      "social_change": [
        "evolutionism"
      ]
    },
    "Fabian Socialism": {
      "economics": [
        "state_socialism",
        "dirigisme",
        "social_credit"
      ],
      "resource_management": [
        "Progressive_Taxation"
      ],
      "culture": [
        "progressivism"
      ],
      "authority": [
        "representative_democracy",
        "technocracy",
        "noocracy",
        "anocracy",
        "scientocracy",
        "presidential",
        "semi_presidential"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "technology": [
        "post_industrialism",
        "instrumentalism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "territorial_organization": [
        "municipalism"
      ],
      "philosophy": [
        "pragmatism",
        "utilitarianism",
        "empiricism",
        "naturalism"
      ],
      "social_change": [
        "reformism",
        "evolutionism",
        "electoralism",
        "democratization"
      ]
    },
    "Ujamaa": {
      "economics": [
        "agrarian_socialism",
        "producerism",
        "social_credit"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "culture": [
        "progressive_conservatism"
      ],
      "authority": [
        "partocracy",
        "organic_democracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "nation": [
        "pan_nationalism"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "technology": [
        "agrarianism"
      ],
      "social_control": [
        "civic_paternalism"
      ],
      "territorial_organization": [
        "regionalism"
      ],
      "social_change": [
        "democratization"
      ]
    },
    "Bordigism": {
      "economics": [
        "communization",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "partocracy"
      ],
      "foreign": [
        "Internationalism"
      ],
      "nation": [
        "Cosmopolitanism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism"
      ],
      "social_change": [
        "revolutionism",
        "evolutionism"
      ]
    },
    "Italian Left Communism": {
      "economics": [
        "communization",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "partocracy"
      ],
      "foreign": [
        "Internationalism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism"
      ],
      "social_change": [
        "revolutionism",
        "evolutionism"
      ]
    },
    "Juche": {
      "economics": [
        "state_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "partocracy",
        "autocracy",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "foreign": [
        "Isolationism",
        "settlerism"
      ],
      "social_control": [
        "regimentalism",
        "mass_surveillance"
      ]
    },
    "Mao Zedong Thought": {
      "economics": [
        "agrarian_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "partocracy"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism",
        "monism"
      ],
      "social_change": [
        "revolutionism",
        "guerrilla_warfare",
        "evolutionism"
      ]
    },
    "Maoism Third Worldism": {
      "economics": [
        "agrarian_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "partocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "foreign": [
        "alter_globalism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism"
      ],
      "social_change": [
        "revolutionism",
        "guerrilla_warfare",
        "evolutionism"
      ]
    },
    "Marxism Leninism Maoism": {
      "economics": [
        "agrarian_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "partocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "foreign": [
        "Internationalism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism"
      ],
      "social_change": [
        "revolutionism",
        "guerrilla_warfare",
        "evolutionism"
      ]
    },
    "Luxemburgism": {
      "authority": [
        "councilism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "foreign": [
        "Internationalism"
      ],
      "nation": [
        "Cosmopolitanism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism",
        "monism"
      ],
      "social_change": [
        "revolutionism",
        "insurrectionism",
        "evolutionism",
        "general_strike"
      ],
      "economics": [
        "scientific_socialism"
      ]
    },
    "Trotskyism": {
      "economics": [
        "state_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "partocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "foreign": [
        "Internationalism"
      ],
      "nation": [
        "Cosmopolitanism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism",
        "monism"
      ],
      "social_change": [
        "revolutionism",
        "evolutionism"
      ]
    },
    "Marxism-Leninism": {
      "economics": [
        "state_socialism",
        "dirigisme",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "tributary_system",
        "circulus"
      ],
      "authority": [
        "partocracy"
      ],
      "foreign": [
        "Internationalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "monism",
        "naturalism"
      ],
      "social_change": [
        "revolutionism",
        "evolutionism"
      ]
    },
    "Stalinism": {
      "economics": [
        "state_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "tributary_system",
        "circulus"
      ],
      "authority": [
        "partocracy",
        "autocracy",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "technology": [
        "industrialism"
      ],
      "social_control": [
        "totalism",
        "mass_surveillance"
      ],
      "territorial_organization": [
        "centralism",
        "hypercentralism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "monism"
      ],
      "social_change": [
        "revolutionism",
        "evolutionism"
      ]
    },
    "Titoism": {
      "economics": [
        "market_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "state_enterprise_revenue",
        "tributary_system",
        "circulus"
      ],
      "territorial_organization": [
        "federalism"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "authority": [
        "partocracy",
        "productive_democracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism"
      ],
      "social_change": [
        "revolutionism",
        "guerrilla_warfare",
        "democratization"
      ]
    },
    "Dengism": {
      "economics": [
        "state_capitalism",
        "scientific_socialism"
      ],
      "authority": [
        "partocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "culture": [
        "alternative_modernism"
      ],
      "foreign": [
        "Realpolitik",
        "neo_colonialism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "resource_management": [
        "state_enterprise_revenue",
        "tributary_system"
      ],
      "philosophy": [
        "historical_materialism",
        "pragmatism",
        "materialism",
        "empiricism"
      ],
      "social_change": [
        "reformism",
        "evolutionism"
      ]
    },
    "Hoxhaism": {
      "economics": [
        "state_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "partocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "foreign": [
        "Isolationism"
      ],
      "technology": [
        "industrialism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism"
      ],
      "social_change": [
        "revolutionism",
        "evolutionism"
      ]
    },
    "Castroism": {
      "economics": [
        "state_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "partocracy",
        "autocracy",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "foreign": [
        "Interventionism",
        "Internationalism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism"
      ],
      "social_change": [
        "revolutionism",
        "guerrilla_warfare",
        "evolutionism"
      ]
    },
    "Guevarism": {
      "economics": [
        "agrarian_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "foreign": [
        "Interventionism",
        "Internationalism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism"
      ],
      "social_change": [
        "revolutionism",
        "guerrilla_warfare"
      ]
    },
    "Cyber-Communism": {
      "economics": [
        "state_socialism",
        "cybernetic_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "technocracy",
        "noocracy",
        "scientocracy"
      ],
      "technology": [
        "prometheanism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "rationalism",
        "empiricism",
        "naturalism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "De Leonism": {
      "economics": [
        "syndicalism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "technology": [
        "industrialism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "authority": [
        "syndicracy",
        "productive_democracy"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism"
      ],
      "social_change": [
        "revolutionism",
        "democratization"
      ]
    },
    "Marxism-Kemalism": {
      "economics": [
        "state_socialism",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "nation": [
        "civic_nationalism"
      ],
      "authority": [
        "partocracy",
        "anocracy",
        "scientocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "technology": [
        "industrialism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism",
        "rationalism",
        "empiricism"
      ]
    },
    "National Communism": {
      "economics": [
        "state_socialism",
        "producerism",
        "social_credit",
        "scientific_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "tributary_system",
        "circulus"
      ],
      "culture": [
        "social_progressivism"
      ],
      "authority": [
        "partocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "foreign": [
        "Realpolitik",
        "settlerism",
        "neo_colonialism"
      ],
      "technology": [
        "industrialism"
      ],
      "social_control": [
        "civic_paternalism",
        "disciplinarianism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "historical_materialism",
        "naturalism",
        "materialism",
        "pragmatism",
        "utilitarianism",
        "empiricism"
      ],
      "social_change": [
        "revolutionism",
        "evolutionism"
      ]
    },
    "Libertarian Municipalism": {
      "territorial_organization": [
        "municipalism",
        "confederalism"
      ],
      "authority": [
        "communalism",
        "deliberative_democracy",
        "scientocracy"
      ],
      "economics": [
        "free_socialism",
        "integral_humanism"
      ],
      "technology": [
        "environmentalism"
      ],
      "nation": [
        "communitarianism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "philosophy": [
        "pluralism",
        "materialism",
        "rationalism"
      ],
      "social_change": [
        "democratization"
      ],
      "resource_management": [
        "circulus"
      ]
    },
    "Communalism": {
      "authority": [
        "communalism",
        "referendum_democracy",
        "anocracy",
        "scientocracy",
        "parliamentary_republic"
      ],
      "territorial_organization": [
        "confederalism",
        "municipalism"
      ],
      "economics": [
        "free_socialism",
        "integral_humanism"
      ],
      "technology": [
        "environmentalism"
      ],
      "nation": [
        "communitarianism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "philosophy": [
        "naturalism",
        "materialism",
        "rationalism"
      ]
    },
    "Minarcho-Socialism": {
      "authority": [
        "minarchism"
      ],
      "economics": [
        "free_socialism"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "social_control": [
        "social_autonomy"
      ],
      "philosophy": [
        "deontology"
      ]
    },
    "Libertarian Socialism": {
      "economics": [
        "free_socialism",
        "parecon"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "councilism",
        "anarchism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "philosophy": [
        "existentialism",
        "deontology",
        "materialism",
        "pluralism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Council Communism": {
      "economics": [
        "communization",
        "scientific_socialism"
      ],
      "authority": [
        "councilism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "foreign": [
        "Internationalism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism",
        "monism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Democratic Confederalism": {
      "authority": [
        "communalism"
      ],
      "territorial_organization": [
        "confederalism"
      ],
      "technology": [
        "environmentalism",
        "convivialism"
      ],
      "nation": [
        "communitarianism",
        "multiculturalism"
      ],
      "economics": [
        "free_socialism",
        "parecon",
        "integral_humanism"
      ],
      "culture": [
        "social_progressivism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "philosophy": [
        "pluralism"
      ],
      "social_change": [
        "guerrilla_warfare"
      ],
      "resource_management": [
        "circulus"
      ]
    },
    "Guild Socialism": {
      "economics": [
        "guild_socialism",
        "producerism",
        "social_credit",
        "integral_humanism"
      ],
      "nation": [
        "communitarianism"
      ],
      "authority": [
        "productive_democracy"
      ]
    },
    "Eco-Socialism": {
      "technology": [
        "environmentalism",
        "conservationism"
      ],
      "economics": [
        "free_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "communalism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "philosophy": [
        "naturalism"
      ]
    },
    "Cybersyn Socialism": {
      "authority": [
        "technocracy",
        "noocracy",
        "scientocracy"
      ],
      "technology": [
        "prometheanism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "culture": [
        "progressivism"
      ],
      "economics": [
        "state_socialism",
        "yellow_socialism",
        "scientific_socialism"
      ],
      "philosophy": [
        "historical_materialism",
        "materialism",
        "naturalism",
        "rationalism",
        "empiricism"
      ]
    },
    "Fourierism": {
      "economics": [
        "utopian_socialism",
        "integral_humanism"
      ],
      "authority": [
        "communalism"
      ],
      "nation": [
        "communitarianism"
      ],
      "social_control": [
        "permissivism"
      ],
      "culture": [
        "social_progressivism"
      ],
      "resource_management": [
        "circulus"
      ]
    },
    "Gandhian Socialism": {
      "nation": [
        "communitarianism"
      ],
      "foreign": [
        "Non_Interventionism",
        "pacifism"
      ],
      "technology": [
        "neoluddism",
        "convivialism"
      ],
      "economics": [
        "distributism",
        "agrarian_socialism",
        "national_distributism",
        "integral_humanism"
      ],
      "social_control": [
        "reputationalism",
        "social_autonomy",
        "rehabilitationism"
      ],
      "authority": [
        "organic_democracy"
      ],
      "philosophy": [
        "idealism",
        "deontology",
        "monism",
        "stoicism",
        "virtue_ethics"
      ],
      "social_change": [
        "reformism",
        "civil_resistance"
      ]
    },
    "Scythianism": {
      "economics": [
        "agrarian_socialism",
        "producerism",
        "social_credit"
      ],
      "nation": [
        "civilizationism"
      ],
      "culture": [
        "alternative_modernism"
      ],
      "authority": [
        "ochlocracy"
      ],
      "philosophy": [
        "idealism"
      ],
      "social_change": [
        "revolutionism",
        "insurrectionism"
      ]
    },
    "Proutism": {
      "nation": [
        "Cosmopolitanism"
      ],
      "technology": [
        "conservationism"
      ],
      "territorial_organization": [
        "confederalism"
      ],
      "culture": [
        "progressivism"
      ]
    },
    "Geolibertarianism": {
      "resource_management": [
        "lvt",
        "negative_income_taxation"
      ],
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "authority": [
        "minarchism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "deontology"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Social Libertarianism": {
      "economics": [
        "basic_income_capitalism",
        "social_credit"
      ],
      "resource_management": [
        "lvt",
        "negative_income_taxation"
      ],
      "authority": [
        "minarchism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "culture": [
        "social_progressivism"
      ],
      "nation": [
        "individualism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Helvetic Model": {
      "authority": [
        "referendum_democracy",
        "parliamentary_republic"
      ],
      "territorial_organization": [
        "confederalism",
        "federalism"
      ],
      "foreign": [
        "armed_neutrality"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "philosophy": [
        "pluralism"
      ],
      "social_change": [
        "reformism",
        "democratization"
      ]
    },
    "Minarcho-Distributism": {
      "economics": [
        "distributism",
        "free_market_distributism",
        "producerism",
        "national_distributism",
        "social_credit"
      ],
      "authority": [
        "minarchism"
      ],
      "nation": [
        "communitarianism"
      ],
      "culture": [
        "traditionalist_conservatism"
      ],
      "social_control": [
        "social_autonomy"
      ],
      "philosophy": [
        "deontology",
        "idealism"
      ]
    },
    "Pirate Politics": {
      "authority": [
        "digital_democracy",
        "sortition",
        "liquid_democracy"
      ],
      "social_control": [
        "civil_libertarianism",
        "free_speech_absolutism"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "pluralism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Agorist Minarchism": {
      "economics": [
        "countereconomics",
        "laissez_faire",
        "barter_trade"
      ],
      "authority": [
        "minarchism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "resource_management": [
        "Voluntaryism",
        "negative_income_taxation"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "deontology"
      ]
    },
    "Communal Distributism": {
      "economics": [
        "social_distributism",
        "distributism",
        "producerism",
        "national_distributism",
        "social_credit",
        "integral_humanism"
      ],
      "authority": [
        "communalism"
      ],
      "nation": [
        "communitarianism"
      ],
      "territorial_organization": [
        "municipalism"
      ],
      "philosophy": [
        "deontology",
        "idealism"
      ],
      "resource_management": [
        "circulus"
      ]
    },
    "Yangism": {
      "economics": [
        "basic_income_capitalism",
        "social_credit"
      ],
      "culture": [
        "progressivism"
      ],
      "authority": [
        "representative_democracy",
        "noocracy",
        "parliamentary_republic"
      ],
      "philosophy": [
        "utilitarianism",
        "pragmatism",
        "empiricism"
      ],
      "social_change": [
        "reformism",
        "electoralism",
        "democratization"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Libertarian Social Democracy": {
      "economics": [
        "basic_income_capitalism",
        "social_credit"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "culture": [
        "social_progressivism"
      ],
      "authority": [
        "minarchism"
      ],
      "resource_management": [
        "lvt",
        "negative_income_taxation"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "utilitarianism"
      ],
      "social_change": [
        "reformism"
      ]
    },
    "Progressive Helveticism": {
      "authority": [
        "referendum_democracy",
        "parliamentary_republic"
      ],
      "foreign": [
        "armed_neutrality"
      ],
      "territorial_organization": [
        "federalism"
      ],
      "economics": [
        "social_market",
        "integral_humanism"
      ],
      "culture": [
        "progressivism"
      ],
      "technology": [
        "environmentalism"
      ],
      "philosophy": [
        "pluralism"
      ],
      "social_change": [
        "reformism",
        "democratization"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Cosmopolitan Distributism": {
      "economics": [
        "social_distributism",
        "producerism",
        "national_distributism",
        "social_credit"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "culture": [
        "social_progressivism"
      ],
      "authority": [
        "communalism"
      ],
      "nation": [
        "Cosmopolitanism",
        "individualism",
        "open_borders"
      ],
      "foreign": [
        "alter_globalism"
      ],
      "technology": [
        "conservationism",
        "environmentalism",
        "convivialism"
      ],
      "social_control": [
        "permissivism",
        "civil_libertarianism"
      ],
      "territorial_organization": [
        "municipalism"
      ],
      "philosophy": [
        "pluralism",
        "deontology"
      ]
    },
    "Cyber-Federalism": {
      "economics": [
        "social_solidarity_economy",
        "social_market",
        "producerism",
        "social_credit",
        "integral_humanism"
      ],
      "culture": [
        "civil_liberalism",
        "conservative_liberalism"
      ],
      "authority": [
        "digital_democracy",
        "liquid_democracy"
      ],
      "nation": [
        "communitarianism",
        "civic_nationalism",
        "individualism"
      ],
      "foreign": [
        "Realpolitik",
        "armed_neutrality",
        "neo_colonialism"
      ],
      "technology": [
        "ecomodernism",
        "post_industrialism"
      ],
      "social_control": [
        "permissivism",
        "civil_libertarianism"
      ],
      "territorial_organization": [
        "federalism",
        "subsidiarity"
      ],
      "philosophy": [
        "pluralism",
        "deontology",
        "existentialism",
        "pragmatism"
      ],
      "resource_management": [
        "negative_income_taxation",
        "circulus"
      ]
    },
    "Neolibertarianism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "authority": [
        "minarchism"
      ],
      "foreign": [
        "Interventionism"
      ],
      "resource_management": [
        "flat_taxation",
        "negative_income_taxation"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "nation": [
        "individualism",
        "open_borders"
      ],
      "philosophy": [
        "deontology"
      ]
    },
    "Libertarian Conservatism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "authority": [
        "minarchism",
        "semi_presidential"
      ],
      "culture": [
        "conservatism"
      ],
      "nation": [
        "cultural_nationalism",
        "individualism"
      ],
      "foreign": [
        "Non_Interventionism",
        "settlerism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "resource_management": [
        "flat_taxation",
        "negative_income_taxation"
      ],
      "territorial_organization": [
        "federalism"
      ],
      "philosophy": [
        "deontology"
      ]
    },
    "National Libertarianism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "authority": [
        "minarchism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "foreign": [
        "Isolationism",
        "settlerism"
      ],
      "social_control": [
        "securitism"
      ],
      "resource_management": [
        "flat_taxation",
        "negative_income_taxation"
      ],
      "philosophy": [
        "deontology"
      ]
    },
    "Paleolibertarianism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "resource_management": [
        "Voluntaryism",
        "negative_income_taxation"
      ],
      "culture": [
        "paleoconservatism"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "territorial_organization": [
        "confederalism"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "deontology"
      ]
    },
    "Dark Enlightenment": {
      "culture": [
        "neoreactionaryism"
      ],
      "authority": [
        "neocameralism"
      ],
      "technology": [
        "technocapitalism"
      ],
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "philosophy": [
        "social_darwinism"
      ],
      "social_change": [
        "putsch"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Cyber-Libertarianism": {
      "social_control": [
        "civil_libertarianism",
        "free_speech_absolutism"
      ],
      "technology": [
        "technocapitalism"
      ],
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "authority": [
        "minarchism",
        "liquid_democracy"
      ],
      "nation": [
        "Cosmopolitanism",
        "individualism"
      ],
      "philosophy": [
        "deontology"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Objectivism": {
      "philosophy": [
        "egoism",
        "rationalism",
        "naturalism"
      ],
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "authority": [
        "minarchism",
        "scientocracy"
      ],
      "culture": [
        "civil_liberalism",
        "secular_humanism"
      ],
      "nation": [
        "individualism"
      ],
      "social_control": [
        "free_speech_absolutism"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Fusionism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "culture": [
        "traditionalist_conservatism"
      ],
      "authority": [
        "minarchism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "foreign": [
        "Interventionism",
        "containment"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "deontology",
        "dualism",
        "idealism"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Minarcho-Avaritionism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "philosophy": [
        "egoism"
      ],
      "authority": [
        "minarchism"
      ],
      "social_control": [
        "permissivism"
      ],
      "nation": [
        "individualism"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Libertarian Helveticism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "resource_management": [
        "flat_taxation",
        "negative_income_taxation"
      ],
      "authority": [
        "referendum_democracy",
        "anocracy",
        "presidential",
        "parliamentary_republic"
      ],
      "foreign": [
        "armed_neutrality"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "territorial_organization": [
        "confederalism"
      ],
      "philosophy": [
        "pluralism"
      ],
      "social_change": [
        "reformism",
        "democratization"
      ]
    },
    "Yarvinism": {
      "economics": [
        "cameralism",
        "laissez_faire",
        "barter_trade"
      ],
      "resource_management": [
        "flat_taxation",
        "negative_income_taxation"
      ],
      "culture": [
        "neoreactionaryism"
      ],
      "authority": [
        "neocameralism"
      ],
      "technology": [
        "instrumentalism",
        "industrialism"
      ],
      "social_control": [
        "securitism",
        "disciplinarianism"
      ],
      "territorial_organization": [
        "patchwork"
      ],
      "philosophy": [
        "pragmatism",
        "social_darwinism"
      ],
      "social_change": [
        "putsch",
        "secessionism"
      ]
    },
    "Landianism": {
      "economics": [
        "laissez_faire",
        "countereconomics",
        "barter_trade"
      ],
      "culture": [
        "neoreactionaryism"
      ],
      "authority": [
        "neocameralism",
        "polycentrism"
      ],
      "technology": [
        "technocapitalism",
        "posthumanism"
      ],
      "social_control": [
        "permissivism"
      ],
      "territorial_organization": [
        "patchwork"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "nihilism",
        "social_darwinism"
      ],
      "social_change": [
        "secessionism"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Anarcho-Syndicalism": {
      "economics": [
        "syndicalism",
        "producerism",
        "social_credit"
      ],
      "authority": [
        "anarchism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "territorial_organization": [
        "confederalism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "philosophy": [
        "existentialism",
        "materialism",
        "pluralism"
      ],
      "social_change": [
        "revolutionism",
        "general_strike"
      ]
    },
    "Platformism": {
      "authority": [
        "anarchism"
      ],
      "economics": [
        "communization",
        "free_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "foreign": [
        "Internationalism"
      ],
      "territorial_organization": [
        "confederalism"
      ],
      "philosophy": [
        "existentialism",
        "materialism",
        "pluralism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Left-Agorism": {
      "economics": [
        "countereconomics",
        "barter_trade"
      ],
      "authority": [
        "anarchism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "culture": [
        "social_progressivism"
      ],
      "nation": [
        "Cosmopolitanism",
        "individualism",
        "open_borders"
      ],
      "philosophy": [
        "existentialism",
        "deontology",
        "pluralism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Lys Noir": {
      "culture": [
        "reactionaryism"
      ],
      "authority": [
        "anarcho_monarchism"
      ],
      "nation": [
        "ethnic_nationalism"
      ],
      "foreign": [
        "Isolationism",
        "settlerism"
      ],
      "technology": [
        "neoluddism"
      ]
    },
    "Anarcho-Communism": {
      "authority": [
        "anarchism"
      ],
      "economics": [
        "communization",
        "producerism",
        "social_credit"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "territorial_organization": [
        "confederalism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "philosophy": [
        "existentialism",
        "materialism",
        "pluralism"
      ],
      "social_change": [
        "revolutionism",
        "insurrectionism"
      ],
      "nation": [
        "open_borders"
      ]
    },
    "Solarpunk Anarchism": {
      "authority": [
        "anarchism"
      ],
      "technology": [
        "technogaianism",
        "environmentalism",
        "convivialism"
      ],
      "economics": [
        "free_socialism"
      ],
      "social_control": [
        "civil_libertarianism",
        "reputationalism",
        "social_autonomy"
      ],
      "nation": [
        "Cosmopolitanism"
      ],
      "culture": [
        "social_progressivism"
      ],
      "philosophy": [
        "naturalism",
        "deontology"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Christian Anarchism": {
      "authority": [
        "anarchism"
      ],
      "resource_management": [
        "Voluntaryism"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "nation": [
        "communitarianism"
      ],
      "foreign": [
        "Non_Interventionism",
        "pacifism"
      ],
      "social_control": [
        "civil_libertarianism",
        "reputationalism",
        "rehabilitationism"
      ],
      "philosophy": [
        "idealism",
        "deontology",
        "dualism"
      ],
      "economics": [
        "integral_humanism"
      ]
    },
    "Insurrectionary Anarchism": {
      "authority": [
        "anarchism"
      ],
      "philosophy": [
        "egoism",
        "existentialism",
        "nihilism",
        "pluralism",
        "post_structuralism"
      ],
      "social_control": [
        "permissivism",
        "civil_libertarianism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "nation": [
        "individualism"
      ],
      "social_change": [
        "revolutionism",
        "insurrectionism"
      ]
    },
    "Catholic Workerism": {
      "authority": [
        "anarchism"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "nation": [
        "communitarianism"
      ],
      "foreign": [
        "Non_Interventionism",
        "pacifism"
      ],
      "technology": [
        "convivialism"
      ],
      "social_control": [
        "reputationalism",
        "social_autonomy",
        "rehabilitationism"
      ],
      "philosophy": [
        "thomism",
        "idealism",
        "deontology",
        "dualism"
      ],
      "economics": [
        "integral_humanism"
      ]
    },
    "Mutualism": {
      "economics": [
        "mutualism",
        "integral_humanism"
      ],
      "authority": [
        "anarchism"
      ],
      "territorial_organization": [
        "confederalism"
      ],
      "nation": [
        "communitarianism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "resource_management": [
        "circulus"
      ]
    },
    "Market Anarchism": {
      "authority": [
        "anarchism"
      ],
      "resource_management": [
        "Voluntaryism",
        "negative_income_taxation"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "social_control": [
        "civil_libertarianism",
        "free_speech_absolutism"
      ],
      "economics": [
        "laissez_faire"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "territorial_organization": [
        "panarchy"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "deontology",
        "existentialism",
        "pluralism"
      ]
    },
    "Mutualist Distributism": {
      "economics": [
        "mutual_distributism",
        "distributism",
        "producerism",
        "national_distributism",
        "social_credit"
      ],
      "authority": [
        "anarchism"
      ],
      "nation": [
        "communitarianism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "philosophy": [
        "deontology"
      ]
    },
    "Panarchism": {
      "resource_management": [
        "Voluntaryism"
      ],
      "authority": [
        "anarchism",
        "polycentrism"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "nation": [
        "Cosmopolitanism",
        "individualism"
      ],
      "social_control": [
        "permissivism"
      ],
      "territorial_organization": [
        "patchwork",
        "panarchy"
      ],
      "philosophy": [
        "pluralism",
        "existentialism",
        "deontology"
      ],
      "social_change": [
        "secessionism"
      ]
    },
    "Geoanarchism": {
      "resource_management": [
        "lvt",
        "negative_income_taxation"
      ],
      "authority": [
        "anarchism"
      ],
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "deontology"
      ]
    },
    "Green Anarchism": {
      "authority": [
        "anarchism"
      ],
      "technology": [
        "environmentalism",
        "conservationism"
      ],
      "nation": [
        "communitarianism"
      ],
      "economics": [
        "free_socialism",
        "integral_humanism"
      ],
      "foreign": [
        "alter_globalism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "philosophy": [
        "monism",
        "naturalism"
      ],
      "social_change": [
        "revolutionism",
        "insurrectionism"
      ]
    },
    "Anarcho-Primitivism": {
      "technology": [
        "primitivism",
        "neoluddism"
      ],
      "authority": [
        "anarchism"
      ],
      "nation": [
        "Tribalism"
      ],
      "territorial_organization": [
        "anti_organizationalism"
      ],
      "philosophy": [
        "naturalism",
        "post_structuralism"
      ],
      "social_change": [
        "revolutionism",
        "insurrectionism"
      ]
    },
    "Post-Anarchism": {
      "culture": [
        "postmodernism"
      ],
      "authority": [
        "anarchism"
      ],
      "social_control": [
        "permissivism",
        "civil_libertarianism"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "pluralism",
        "existentialism",
        "deontology",
        "skepticism",
        "relativism",
        "post_structuralism"
      ]
    },
    "Post-left": {
      "authority": [
        "anarchism"
      ],
      "philosophy": [
        "egoism",
        "amoralism",
        "existentialism",
        "nihilism",
        "pluralism",
        "relativism",
        "post_structuralism"
      ],
      "culture": [
        "postmodernism"
      ],
      "social_control": [
        "permissivism",
        "civil_libertarianism"
      ],
      "territorial_organization": [
        "anti_organizationalism"
      ],
      "nation": [
        "individualism"
      ],
      "social_change": [
        "revolutionism",
        "insurrectionism"
      ]
    },
    "Anarcho-Transhumanism": {
      "authority": [
        "anarchism"
      ],
      "technology": [
        "transhumanism"
      ],
      "social_control": [
        "permissivism",
        "civil_libertarianism"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "existentialism",
        "deontology"
      ]
    },
    "Ego-Communism": {
      "philosophy": [
        "egoism",
        "amoralism",
        "existentialism",
        "nihilism"
      ],
      "economics": [
        "communization"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "anarchism"
      ],
      "social_control": [
        "permissivism"
      ],
      "foreign": [
        "Internationalism"
      ],
      "nation": [
        "individualism"
      ],
      "social_change": [
        "revolutionism",
        "insurrectionism"
      ]
    },
    "National-Anarchism": {
      "authority": [
        "anarchism"
      ],
      "nation": [
        "Tribalism",
        "ethnic_nationalism"
      ],
      "culture": [
        "perennial_traditionalism"
      ],
      "foreign": [
        "Isolationism",
        "settlerism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Ego-Mutualism": {
      "economics": [
        "mutualism",
        "barter_trade"
      ],
      "culture": [
        "postmodernism",
        "civil_liberalism"
      ],
      "authority": [
        "anarchism"
      ],
      "philosophy": [
        "egoism",
        "amoralism",
        "existentialism",
        "pluralism",
        "nihilism"
      ],
      "foreign": [
        "alter_globalism",
        "Non_Interventionism"
      ],
      "social_control": [
        "permissivism",
        "civil_libertarianism"
      ],
      "territorial_organization": [
        "municipalism",
        "confederalism"
      ],
      "nation": [
        "individualism"
      ],
      "resource_management": [
        "circulus"
      ]
    },
    "Anarcho-Capitalism": {
      "authority": [
        "anarchism",
        "polycentrism"
      ],
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "resource_management": [
        "Voluntaryism",
        "negative_income_taxation"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "social_control": [
        "civil_libertarianism",
        "free_speech_absolutism"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "territorial_organization": [
        "panarchy"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "deontology",
        "existentialism"
      ]
    },
    "Hoppeanism": {
      "economics": [
        "laissez_faire",
        "barter_trade",
        "integral_humanism"
      ],
      "resource_management": [
        "Voluntaryism",
        "negative_income_taxation"
      ],
      "authority": [
        "anarchism"
      ],
      "nation": [
        "communitarianism",
        "individualism"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "territorial_organization": [
        "patchwork"
      ],
      "social_change": [
        "secessionism"
      ]
    },
    "Bleeding-Heart Anarcho-Capitalism": {
      "authority": [
        "anarchism"
      ],
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "resource_management": [
        "Voluntaryism",
        "negative_income_taxation"
      ],
      "culture": [
        "social_progressivism"
      ],
      "nation": [
        "Cosmopolitanism",
        "individualism"
      ],
      "foreign": [
        "Globalism",
        "neo_colonialism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "philosophy": [
        "deontology"
      ]
    },
    "Traditionalist Anarcho-Distributism": {
      "economics": [
        "distributism",
        "producerism",
        "national_distributism",
        "social_credit",
        "integral_humanism"
      ],
      "resource_management": [
        "Voluntaryism"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "authority": [
        "anarchism"
      ],
      "nation": [
        "communitarianism"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "philosophy": [
        "thomism",
        "idealism",
        "deontology"
      ]
    },
    "Crypto-Anarchism": {
      "economics": [
        "countereconomics",
        "laissez_faire",
        "barter_trade"
      ],
      "social_control": [
        "civil_libertarianism",
        "free_speech_absolutism"
      ],
      "authority": [
        "anarchism"
      ],
      "resource_management": [
        "Voluntaryism",
        "negative_income_taxation"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "technology": [
        "technocapitalism"
      ],
      "nation": [
        "Cosmopolitanism",
        "individualism"
      ],
      "philosophy": [
        "deontology",
        "existentialism",
        "pluralism"
      ]
    },
    "Avaritionism": {
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "philosophy": [
        "egoism",
        "amoralism",
        "existentialism",
        "nihilism",
        "social_darwinism"
      ],
      "authority": [
        "anarchism",
        "polycentrism"
      ],
      "resource_management": [
        "Voluntaryism",
        "negative_income_taxation"
      ],
      "technology": [
        "technocapitalism"
      ],
      "social_control": [
        "permissivism"
      ],
      "territorial_organization": [
        "panarchy"
      ],
      "nation": [
        "individualism"
      ]
    },
    "Autarchism": {
      "philosophy": [
        "egoism",
        "existentialism",
        "deontology"
      ],
      "authority": [
        "anarchism"
      ],
      "resource_management": [
        "Voluntaryism",
        "negative_income_taxation"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "nation": [
        "individualism"
      ]
    },
    "Free-Market Anarcho-Distributism": {
      "economics": [
        "free_market_distributism",
        "laissez_faire",
        "distributism",
        "producerism",
        "national_distributism",
        "barter_trade",
        "social_credit"
      ],
      "resource_management": [
        "Voluntaryism",
        "negative_income_taxation"
      ],
      "authority": [
        "anarchism"
      ],
      "nation": [
        "communitarianism",
        "individualism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "philosophy": [
        "deontology"
      ]
    },
    "Agorism": {
      "economics": [
        "countereconomics",
        "barter_trade"
      ],
      "resource_management": [
        "Voluntaryism"
      ],
      "culture": [
        "civil_liberalism"
      ],
      "authority": [
        "anarchism",
        "polycentrism"
      ],
      "philosophy": [
        "egoism",
        "existentialism",
        "deontology",
        "pluralism"
      ],
      "nation": [
        "Cosmopolitanism",
        "individualism"
      ],
      "foreign": [
        "Non_Interventionism"
      ],
      "social_control": [
        "permissivism",
        "civil_libertarianism"
      ],
      "territorial_organization": [
        "confederalism",
        "panarchy"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Left-Accelerationism": {
      "technology": [
        "prometheanism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "foreign": [
        "Internationalism"
      ],
      "culture": [
        "social_progressivism",
        "futurism"
      ],
      "philosophy": [
        "materialism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Right-Accelerationism": {
      "technology": [
        "technocapitalism"
      ],
      "economics": [
        "laissez_faire"
      ],
      "territorial_organization": [
        "patchwork"
      ],
      "culture": [
        "futurism"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "nihilism",
        "social_darwinism"
      ],
      "social_change": [
        "revolutionism",
        "secessionism"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Effective Accelerationism": {
      "technology": [
        "technocapitalism",
        "prometheanism",
        "extropianism"
      ],
      "economics": [
        "laissez_faire",
        "barter_trade"
      ],
      "culture": [
        "futurism"
      ],
      "philosophy": [
        "utilitarianism",
        "rationalism"
      ],
      "resource_management": [
        "negative_income_taxation"
      ]
    },
    "Unconditional Accelerationism": {
      "technology": [
        "techno_fatalism",
        "technocapitalism"
      ],
      "philosophy": [
        "amoralism",
        "nihilism",
        "social_darwinism"
      ],
      "culture": [
        "futurism"
      ],
      "social_change": [
        "revolutionism"
      ]
    },
    "Neo-Libertarian Falangism": {
      "economics": [
        "yellow_socialism"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "authority": [
        "minarchism"
      ],
      "nation": [
        "ethnic_nationalism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism",
        "neo_colonialism"
      ]
    },
    "Ingsoc": {
      "economics": [
        "state_socialism"
      ],
      "authority": [
        "partocracy",
        "evil_statism"
      ],
      "social_control": [
        "totalism",
        "mass_surveillance"
      ],
      "territorial_organization": [
        "hypercentralism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism",
        "neo_colonialism"
      ],
      "philosophy": [
        "idealism",
        "monism"
      ]
    },
    "Neo-Bolshevism": {
      "economics": [
        "state_socialism",
        "producerism",
        "social_credit"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "authority": [
        "partocracy",
        "evil_statism",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "technology": [
        "industrialism"
      ],
      "social_control": [
        "totalism"
      ],
      "territorial_organization": [
        "hypercentralism"
      ],
      "philosophy": [
        "materialism",
        "monism"
      ]
    },
    "Obliteration of the Self": {
      "social_control": [
        "totalism"
      ],
      "territorial_organization": [
        "hypercentralism"
      ],
      "authority": [
        "ethical_statism",
        "partocracy",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential",
        "parliamentary_republic"
      ],
      "economics": [
        "state_socialism"
      ],
      "philosophy": [
        "monism"
      ]
    },
    "World State Fordism": {
      "economics": [
        "state_capitalism"
      ],
      "authority": [
        "technocracy",
        "noocracy",
        "scientocracy"
      ],
      "foreign": [
        "Globalism"
      ],
      "technology": [
        "transhumanism"
      ],
      "territorial_organization": [
        "hypercentralism"
      ],
      "philosophy": [
        "positivism",
        "utilitarianism",
        "naturalism",
        "materialism"
      ]
    },
    "Gileadism": {
      "authority": [
        "theocracy"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "nation": [
        "religious_nationalism",
        "dynastic_loyalty"
      ],
      "social_control": [
        "totalism",
        "securitism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "idealism",
        "dualism"
      ],
      "economics": [
        "integral_humanism"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "One State Benefactorism": {
      "social_control": [
        "totalism",
        "mass_surveillance"
      ],
      "territorial_organization": [
        "hypercentralism"
      ],
      "authority": [
        "technocracy",
        "autocracy",
        "evil_statism",
        "kratocracy",
        "noocracy",
        "anocracy",
        "scientocracy",
        "presidential",
        "semi_presidential"
      ],
      "technology": [
        "prometheanism"
      ],
      "philosophy": [
        "positivism",
        "rationalism",
        "utilitarianism",
        "monism"
      ]
    },
    "Cyberpunk Corpostatism": {
      "economics": [
        "laissez_faire",
        "corporatocracy",
        "state_corporatism",
        "barter_trade"
      ],
      "authority": [
        "neocameralism",
        "oligarchy",
        "kratocracy"
      ],
      "technology": [
        "technocapitalism",
        "transhumanism"
      ],
      "social_control": [
        "securitism",
        "mass_surveillance"
      ],
      "resource_management": [
        "regressive_taxation",
        "negative_income_taxation"
      ],
      "philosophy": [
        "materialism",
        "pragmatism",
        "social_darwinism"
      ]
    },
    "Fireman Statism": {
      "authority": [
        "autocracy",
        "evil_statism",
        "kratocracy",
        "anocracy",
        "presidential",
        "semi_presidential"
      ],
      "social_control": [
        "totalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "utilitarianism"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "Soylentism": {
      "economics": [
        "state_capitalism",
        "producerism",
        "social_credit"
      ],
      "culture": [
        "reactionary_modernism"
      ],
      "authority": [
        "autocracy",
        "kratocracy",
        "semi_presidential"
      ],
      "foreign": [
        "Isolationism"
      ],
      "technology": [
        "industrialism"
      ],
      "social_control": [
        "totalism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "philosophy": [
        "utilitarianism",
        "materialism",
        "social_darwinism"
      ],
      "resource_management": [
        "tributary_system"
      ]
    },
    "Burgundian System": {
      "economics": [
        "state_socialism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "culture": [
        "reactionary_modernism"
      ],
      "authority": [
        "stratocracy",
        "evil_statism",
        "kratocracy"
      ],
      "nation": [
        "racial_nationalism"
      ],
      "foreign": [
        "Isolationism"
      ],
      "technology": [
        "techno_fatalism"
      ],
      "social_control": [
        "totalism"
      ],
      "territorial_organization": [
        "hypercentralism"
      ],
      "philosophy": [
        "monism",
        "stoicism",
        "social_darwinism"
      ]
    },
    "Russian Imperial Cult": {
      "economics": [
        "state_capitalism",
        "integral_humanism"
      ],
      "resource_management": [
        "Confiscatory_Taxation",
        "tributary_system"
      ],
      "culture": [
        "religious_traditionalism"
      ],
      "authority": [
        "absolute",
        "theocracy"
      ],
      "nation": [
        "ethnic_nationalism",
        "dynastic_loyalty"
      ],
      "foreign": [
        "Isolationism",
        "settlerism"
      ],
      "technology": [
        "industrialism"
      ],
      "social_control": [
        "disciplinarianism"
      ],
      "territorial_organization": [
        "hypercentralism"
      ],
      "philosophy": [
        "idealism",
        "stoicism"
      ]
    },
    "Nihilist Anarchism": {
      "authority": [
        "anarchism"
      ],
      "territorial_organization": [
        "anti_organizationalism"
      ],
      "social_control": [
        "civil_libertarianism"
      ],
      "nation": [
        "individualism"
      ],
      "philosophy": [
        "nihilism",
        "existentialism",
        "post_structuralism"
      ],
      "social_change": [
        "revolutionism",
        "insurrectionism"
      ]
    },
    "Paetel's National Bolshevism": {
      "economics": [
        "state_socialism",
        "scientific_socialism"
      ],
      "authority": [
        "councilism"
      ],
      "nation": [
        "cultural_nationalism"
      ],
      "foreign": [
        "alter_globalism",
        "irredentism",
        "settlerism"
      ],
      "resource_management": [
        "collective_distribution",
        "circulus"
      ],
      "culture": [
        "alternative_modernism"
      ],
      "philosophy": [
        "materialism",
        "monism"
      ],
      "social_change": [
        "revolutionism",
        "evolutionism"
      ]
    },
    "National Radicalism": {
      "economics": [
        "dirigisme",
        "corporatism",
        "state_corporatism",
        "yellow_socialism",
        "social_distributism",
        "distributism",
        "national_distributism",
        "integral_humanism"
      ],
      "technology": [
        "instrumentalism",
        "industrialism"
      ],
      "culture": [
        "religious_traditionalism",
        "reactionary_modernism",
        "alternative_modernism"
      ],
      "social_control": [
        "civic_paternalism",
        "legal_moralism",
        "securitism",
        "disciplinarianism",
        "regimentalism",
        "totalism",
        "retributivism"
      ],
      "authority": [
        "ethical_statism",
        "religious_authoritarianism",
        "autocracy",
        "stratocracy",
        "organic_democracy",
        "organic_statism",
        "kratocracy"
      ],
      "foreign": [
        "Realpolitik",
        "Imperialism",
        "irredentism",
        "mercantilism",
        "settlerism"
      ],
      "nation": [
        "cultural_nationalism",
        "religious_nationalism",
        "ethnic_nationalism",
        "racial_nationalism",
        "communitarianism",
        "romantic_nationalism",
        "civilizationism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "resource_management": [
        "tariff_funding",
        "state_enterprise_revenue"
      ],
      "philosophy": [
        "thomism",
        "idealism"
      ]
    },
    "Anarcho-Fascism": {
      "territorial_organization": [
        "patchwork",
        "subsidiarity",
        "confederalism"
      ],
      "nation": [
        "Tribalism",
        "civilizationism",
        "communitarianism"
      ],
      "foreign": [
        "armed_neutrality"
      ],
      "authority": [
        "anarchism",
        "ethical_statism",
        "kratocracy"
      ],
      "economics": [
        "mutualism",
        "corporatism",
        "laissez_faire",
        "barter_trade",
        "integral_humanism"
      ],
      "philosophy": [
        "idealism"
      ],
      "social_change": [
        "secessionism"
      ],
      "resource_management": [
        "negative_income_taxation",
        "circulus"
      ]
    },
    "Gigaism": {
      "economics": [
        "laissez_faire",
        "countereconomics",
        "barter_trade"
      ],
      "technology": [
        "primitivism",
        "neoluddism"
      ],
      "culture": [
        "postmodernism",
        "reactionary_modernism"
      ],
      "social_control": [
        "permissivism",
        "free_speech_absolutism"
      ],
      "social_change": [
        "revolutionism",
        "general_strike"
      ],
      "authority": [
        "anarchism",
        "anarcho_monarchism"
      ],
      "foreign": [
        "Realpolitik",
        "mercantilism"
      ],
      "nation": [
        "racial_nationalism",
        "multiculturalism"
      ],
      "territorial_organization": [
        "confederalism",
        "anti_organizationalism"
      ],
      "resource_management": [
        "Voluntaryism",
        "state_enterprise_revenue",
        "negative_income_taxation"
      ],
      "philosophy": [
        "virtue_ethics"
      ]
    },
    "TikTokianism": {
      "economics": [
        "pornocracy"
      ],
      "culture": [
        "abortionism"
      ],
      "authority": [
        "evil_statism"
      ],
      "resource_management": [
        "regressive_taxation"
      ],
      "nation": [
        "racial_nationalism"
      ],
      "foreign": [
        "Imperialism",
        "settlerism",
        "neo_colonialism"
      ],
      "technology": [
        "technocapitalism"
      ],
      "social_control": [
        "totalism"
      ],
      "territorial_organization": [
        "hypercentralism"
      ],
      "social_change": [
        "reformism"
      ],
      "philosophy": [
        "social_darwinism"
      ]
    },
    "Tsarist Socialism": {
      "philosophy": [
        "byzantinism"
      ],
      "culture": [
        "religious_traditionalism",
        "traditionalist_conservatism",
        "perennial_traditionalism"
      ],
      "authority": [
        "absolute",
        "autocracy"
      ],
      "nation": [
        "civilizationism",
        "dynastic_loyalty"
      ],
      "economics": [
        "feudalism",
        "guild_socialism"
      ],
      "social_control": [
        "disciplinarianism"
      ],
      "territorial_organization": [
        "centralism"
      ],
      "social_change": [
        "restorationism"
      ],
      "resource_management": [
        "collective_distribution"
      ],
      "foreign": [
        "Imperialism"
      ]
    }
  }
};

/* Every place the game can be set in. One block per place, seven lines each:
   id | name | "in ..." phrase | outside (building, out, tent, ship, space, sea, sky, train, street, snow, cave) | palette
   six rooms: task room, task room, OPEN room with the bell, task room, task room, OPEN room
   props for each room (drawn in scene.js)
   the crime
   vague hints that fit any word here
   twenty secret words from easy to hard, each followed by hints for the bots
   To add a place, copy a block. A hint is one word. Hints that are also a secret word there are dropped. Add the id to GROUPS below. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.Themes = make(); })(typeof self !== 'undefined' ? self : this, function () {
const RAW = `
market|Street market|the market|tent|sand
Fruit stall|Fish counter|Food court|Spice store|Butcher|Loading yard
stall fruit scales|fish scales crate|table stall umbrella|shelf sack bottles|fridge scales table|crate barrel cart
Somebody has emptied the traders’ cash box.
busy buy fresh morning
mango sweet yellow juicy tropical stone summer/fish smelly scales ice river bones silver/basket carry woven handle picnic shopping straw/spice hot powder colourful aroma kitchen red/coin money metal round change pocket small/trader shouting bargain seller apron haggle loud/onion tears layers peel cooking/umbrella rain shade fold handle/butcher knife apron meat cleaver/honey bee sticky golden jar/candle wax flame scent wick/cheese smelly holes milk slice/flower petals bouquet smell vase/pickpocket thief wallet sneaky crowd/bargain cheap deal lucky haggle/lantern glow hang paper night/carpet rug weave pattern roll/tomato red salad squash ketchup/pottery clay bowl spin fragile/receipt paper total proof change
stadium|Football stadium|the stadium|out|pitch
Changing room|Kit store|Stands|Trophy room|Commentary box|Pitch
locker bench ball|shelf ball crate|bench megaphone popcorn|trophy trophy painting|mic screen desk|goal ball cone
The cup has disappeared an hour before the final.
match crowd weekend sport
goal net score post celebrate keeper white/referee whistle black strict cards rules running/trophy gold winner shiny lift engraved final/fan singing scarf loyal loud painted ticket/boots studs laces muddy leather pair kick/penalty spot nervous twelve pressure foul silence/captain armband leader speech coin/helmet head protect strap hard/mascot costume dance fluffy silly/anthem song flag stand hand/whistle blow loud referee stop/stretcher injured carry hurt medics/striker shoot fast hero nine/bench wait substitute wood cold/corner flag kick curve angle/scoreboard numbers lights time high/jersey shirt number sponsor swap/offside line confusing flag late/commentator voice talk excited microphone/turnstile entrance push click metal
farm|Farm|the farm|out|field
Barn|Milking shed|Farmhouse yard|Tractor shed|Greenhouse|Field
hay sheep ladder|cow barrel stool|table lamp plant|tractor toolbox tyres|plant tomato shelf|corn hay tree
Somebody has opened every gate and let the animals out.
country early outside mud
cow milk grass spots large bell brown/tractor wheels engine heavy red plough diesel/egg breakfast shell oval fragile dozen white/scarecrow straw crows hat still field stuffed/horse saddle gallop mane ride strong hay/harvest autumn crops basket reap gather wheat/sheep wool white flock count/pig mud pink snort curly/chicken eggs feathers cluck wings/fence wood gate boundary paint/tomato red vine salad juicy/duck quack pond yellow feathers/goat beard climb stubborn milk/beehive honey buzz sting wax/windmill spin blades tall breeze/shovel dig metal handle soil/pumpkin orange round carve soup/barn red wood hay big/compost rot smelly soil peel/orchard apples rows trees pick
train|Night train|the train|train|ruby
Engine|Kitchen car|Lounge|Luggage van|Radio room|Cabins
boiler barrel toolbox|stove table cake|sofa lamp plant|suitcase crate chest|radar desk mic|bed bed curtain
The Countess’s sapphire vanished when the lights went out.
travel rails moving journey
ticket paper punch seat inspector buy barrier/tunnel dark mountain echo through long underground/whistle loud blow steam sharp departure signal/suitcase heavy pack wheels handle clothes zip/conductor uniform polite cap announcement checks aisle/bridge river high cross arch steel span/platform wait gap crowd edge/window view glass seat reflection/engine power loud front heat/newspaper read headlines fold print/map lines route colours fold/toilet small door flush queue/pillow soft head sleep neck/clock time hands late wall/driver front cap controls alone/barrier close stop arm striped/snack crisps trolley crunchy small/commuter tired suit daily coffee/derailment accident crash rare danger/buffer end stop spring block
beach|Beach|the beach|out|sand
Lifeguard hut|Surf shop|Promenade|Ice cream van|Rock pools|Shore
ring ladder binoculars|surfboard shelf mirror|deckchair umbrella palm|fridge icecream stall|rock shell net|sandcastle umbrella palm
Somebody has stolen the lifeguard’s boat.
summer holiday sunny outdoors
shell spiral collect sound pearl washed smooth/sunscreen lotion white greasy burn bottle protection/wave surf crash blue tide foam roll/crab sideways claws red pinch hard small/towel dry stripes lie soft fold wet/bucket sand spade plastic handle castle water/volleyball net jump team serve/sandcastle bucket moat tower collapse/jellyfish sting transparent float avoid/kite string breeze tail fly/lifeguard whistle red tower rescue/coconut hairy milk hard tree/flipflops feet rubber cheap noise/pebble smooth small skim grey/pier long wood walk fishing/snorkel mask breathe tube fish/hammock swing lazy ropes nap/seaweed green slimy smelly wrap/deckchair fold stripes sit fabric/driftwood old floating carved grey
castle|Castle|the castle|building|stone
Armoury|Royal kitchen|Great hall|Dungeon|Alchemist’s tower|Courtyard
shield sword cannon|stove barrel table|throne painting candle|cage chain skull|flask books candle|statue tree barrel
The crown is missing on the eve of the coronation.
old history medieval legend
king throne ruler beard royal queen powerful/dragon fire wings scales myth cave huge/moat water around deep bridge defence ditch/knight armour horse brave sword shining oath/tower tall stairs lookout stone princess round/feast banquet meat table goblets music plenty/crown gold head jewels ruler/prince young heir charming frog/arrow bow sharp fly target/torch flame wall dark carry/dungeon dark chains below rats/shield protect metal arm crest/flag wind colours top wave/ghost white scary walls night/jester joke bells funny hat/drawbridge chain lower cross wood/catapult throw stones siege swing/armour metal heavy suit shine/tapestry wall woven story hang/blacksmith hammer hot iron sparks
hospital|Hospital|the hospital|building|clinic
Operating room|Pharmacy|Waiting room|X-ray room|Laboratory|Ward
bed lamp monitor|shelf medicine desk|sofa plant clock|screen skeleton monitor|microscope flask fridge|bed curtain monitor
Somebody has swapped the labels in the pharmacy.
clean care serious white
nurse uniform kind shift caring busy pulse/needle sharp thread injection thin sting steel/bandage wrap wound roll cotton tight ankle/ambulance siren fast lights emergency driver road/stethoscope listen heartbeat cold neck chest tubes/plaster cast broken leg signed itchy weeks/doctor coat clever patient degree/wheelchair wheels push sit ramp/thermometer fever hot number mercury/mask face cover breathe blue/pill swallow small water daily/crutches lean walk two armpit/xray bones picture black glow/surgeon cut careful gloves steady/blood red type donate vein/baby cry tiny newborn blanket/clipboard notes hang write chart/scrubs green loose pyjamas uniform/defibrillator shock heart clear pads/anaesthetic sleep numb gas count
school|School|the school|building|wood
Science lab|Canteen|Playground|Library|Music room|Classroom
flask microscope skeleton|table fridge fruit|slide ball tree|books globe lamp|piano drum guitar|desk board globe
The answers to the final exam are gone.
young learning noisy weekday
teacher marking strict patient lessons clever chalk/homework evening forgotten essay dog late boring/bell ring break loud corridor finally end/lunch noon tray box sandwich queue friends/uniform tie matching iron shirt logo smart/exam silence nervous results revision clock pen/pencil write sharp eraser wood/backpack straps heavy books zip/desk wood sit gum drawer/ruler straight measure thirty plastic/library quiet books shelves borrow/bully mean bigger lunch coward/principal boss office strict trouble/football kick break team grass/science lab explosion test white/detention late punished stay boring/calculator numbers buttons maths battery/graduation gown hat proud photo/chalkboard dusty green writing squeak/plagiarism copy cheat essay caught
space|Space station|the station|space|space
Reactor|Galley|Observation deck|Cargo bay|Comms room|Sleep pods
boiler monitor toolbox|fridge table bottles|telescope sofa globe|crate robot rocket|radar computer screen|pod pod lamp
Somebody has cut the oxygen line.
future far floating silent
rocket launch fuel fast countdown nose flame/alien green unknown eyes friendly invasion strange/planet round orbit rings giant red distant/helmet visor glass protect head round breathing/gravity falling heavy apple down pull missing/satellite orbiting signal dish metal spinning television/astronaut suit float brave training/moon night round craters flag/star bright night far twinkle/spacesuit white bulky oxygen layers/robot metal arm beep helper/telescope lens look far tube/sun hot bright yellow burn/comet tail ice fast rare/airlock door sealed pressure exit/laser beam red cut light/oxygen breathe tank invisible life/galaxy spiral huge billions milk/blackhole pull dark escape nothing/quarantine isolated weeks germs alone
submarine|Submarine|the submarine|sea|deepsea
Engine room|Galley|Control room|Torpedo room|Sonar room|Bunks
boiler wheel toolbox|stove fridge barrel|periscope wheel monitor|torpedo chain crate|radar mic computer|bed bed locker
The sonar has been sabotaged a mile under the sea.
deep underwater metal crew
periscope look tube up spy lenses surface/whale huge song blue mammal blowhole gentle/torpedo explode fired missile fast target weapon/pressure depth squeeze crush gauge high ears/anchor drop heavy chain stop iron harbour/captain orders leader rank cap beard decision/sonar ping sound screen waves/hatch round metal close turn/shark teeth fin fear bite/leak water drip panic tape/bunk narrow sleep shared stacked/map lines chart route table/engine loud heat power back/squid arms ink giant soft/treasure gold sunken chest map/diver suit bubbles tank fins/radio talk static signal headphones/seabed bottom sand dark flat/ballast weight tanks sink balance/claustrophobia small fear walls trapped
circus|Circus|the circus|tent|candy
Costume tent|Sweet stand|Big top|Animal cages|Magic wagon|Ticket gate
mirror mask dresses|popcorn stall balloon|cannon balloon drum|cage hay ball|chest cards candle|booth balloon barrel
The ringmaster’s top hat has been stolen mid-show.
show family applause fun
clown nose makeup funny wig scary shoes/trapeze swing high net catch daring flying/juggler balls hands catch three practice clubs/lion roar mane tamer cage golden pride/popcorn salty butter bag pop warm crunchy/magician rabbit wand cards cape trick vanish/elephant trunk big grey ears/tent striped huge canvas ropes/ringmaster hat whip loud announce/unicycle wheel balance single wobble/cannon loud human fire fly/tightrope high balance thin pole/balloon air pop string colourful/acrobat flip bendy strong leotard/juggling catch balls clubs three/seal ball clap nose wet/monkey cheeky banana climb hat/stilts tall legs wood walk/contortionist bend box flexible bones/knifethrower target sharp trust spin
zoo|Zoo|the zoo|out|jungle
Lion den|Feeding kitchen|Visitor plaza|Reptile house|Aviary|Monkey hill
rock cage tree|fruit fridge sack|bench booth icecream|rock cactus lamp|cage tree parrot|tree tree tyres
Somebody has unlocked the lion’s cage.
wild animals visitors nature
giraffe neck tall spots leaves tongue yellow/penguin waddle ice tuxedo fish cold bird/keeper keys feeding boots uniform bucket brave/monkey climb banana cheeky swing tail clever/elephant trunk grey memory large ears tusks/snake slither hiss scales venom long tongue/panda bamboo black lazy bear/zebra stripes black horse herd/tiger stripes orange roar fierce/parrot colourful talk beak feathers/crocodile teeth river still snap/cage bars locked metal sad/feeding bucket time meat crowd/flamingo pink leg stand shrimp/tortoise slow shell old hundred/kangaroo jump pouch box tail/vet animals doctor needle gentle/camel hump spit desert thirsty/aviary birds net fly noisy/enclosure fence glass space habitat
museum|Museum|the museum|building|stone
Fossil hall|Vault|Entrance hall|Egyptian room|Restoration lab|Gallery
skeleton rock rope|safe laser chest|column booth statue|mummy column vase|desk microscope vase|painting painting statue
A priceless mask was replaced with a fake.
old quiet history valuable
mummy wrapped bandage curse pharaoh tomb ancient/statue marble still stone pose carved museum/guard torch watching night uniform bored protect/fossil bones ammonite rock million print dig/vase flowers fragile clay china painted tall/guide tour talking group facts leading microphone/painting frame wall oil famous/dinosaur extinct huge bones teeth/sword sharp metal old display/ticket entry paper queue pay/coin old round gold rare/crown jewels gold royal glass/map old paper lands folded/skeleton bones white hang spooky/diamond sparkle rare glass theft/cannon war heavy iron ball/shop souvenirs exit postcards magnets/audioguide headphones numbers voice boring/curator expert careful collection gloves/artefact old dug label ancient
airport|Airport|the airport|building|city
Control tower|Baggage hall|Departure lounge|Security|Hangar|Gate
radar screen mic|suitcase suitcase crate|sofa plant screen|scanner desk cone|plane toolbox ladder|bench booth screen
A mystery bag was swapped before boarding.
travel waiting early international
passport stamp photo border booklet identity travel/pilot cockpit wings captain sunglasses calm uniform/runway long lights landing straight tarmac speed/luggage heavy carousel lost wheels tag packed/delay late annoying weather board sorry hours/customs declare officer bags red channel suspicious/suitcase wheels pack heavy handle/window seat clouds view small/scanner beep metal arms shoes/taxi yellow queue ride meter/gate number wait walk far/dutyfree perfume cheap chocolate shop/boarding queue group pass late/stewardess smile uniform trolley drinks/helicopter blades loud hover small/visa stamp permission embassy sticker/trolley push luggage wheel stack/turbulence bumpy scared seatbelt shake/tarmac black hot ground walk/jetlag tired awake zone body
hotel|Grand hotel|the hotel|building|royal
Laundry|Kitchen|Lobby|Penthouse|Wine cellar|Guest rooms
washer basket shelf|stove fridge cake|sofa lamp plant|piano painting safe|barrel bottles candle|bed lamp curtain
The guest in room 13 never checked out, and never came down.
stay comfortable service guests
key door card room turn metal lost/pillow soft feathers head fluffy sleep fight/lift buttons floors up mirror awkward music/reception desk smile bell welcome front check/breakfast buffet eggs morning coffee included toast/robe white soft bath belt cosy stolen/suitcase wheels heavy unpack handle/towel dry white fold stolen/pool swim blue deckchair chlorine/balcony view outside rail smoke/minibar expensive tiny drinks fridge/slippers soft white free feet/shower water steam glass hot/suite big expensive honeymoon champagne/bellboy bags tip uniform cap/safe code valuables small wardrobe/housekeeping clean knock trolley sheets/chandelier crystal ceiling light lobby/doorman open greet coat stand/reservation book name date confirm
restaurant|Restaurant|the restaurant|building|ruby
Hot kitchen|Cold room|Dining room|Wine cellar|Pastry corner|Terrace
stove table shelf|fridge fish crate|table candle painting|barrel bottles crate|cake bread table|umbrella table plant
Somebody has poisoned the head chef’s soup.
evening tasty table expensive
menu choose list prices starters folded read/waiter tray polite tip carrying order apron/chef hat white shouting knives creative busy/dessert sweet last spoon cake share chocolate/bill pay end total split card surprise/wine red glass grapes cork aged pour/knife sharp cut steak silver/pizza round cheese slice oven/candle romantic flame wax table/steak meat rare grill expensive/napkin fold lap wipe cloth/salad green healthy leaves dressing/reservation book table name late/spaghetti long twirl sauce Italian/critic review picky stars secret/allergy careful nuts ask reaction/kitchen hot busy steam noise/apron tie stains pocket cook/sommelier expert nose recommend glass/garnish parsley decoration green top
cinema|Cinema|the cinema|building|night
Projector room|Snack bar|Foyer|Poster store|Sound booth|Screen one
camera reel shelf|popcorn fridge bottles|sofa booth plant|painting ladder crate|speaker computer mic|screen bench bench
The only copy of tonight’s film has been cut to pieces.
dark weekend story evening
popcorn salty bucket butter crunchy noisy sweet/screen huge white watch bright front flat/trailer preview before short upcoming loud skip/ticket paper seat number buy online torn/villain evil laugh scar plan cape hated/sequel second again number worse more follow/usher torch seats dark quiet/horror scream scary blood jump/comedy laugh funny silly joke/actor famous role lines award/director chair shout vision cap/subtitles read words foreign bottom/glasses plastic depth red pair/superhero cape powers mask save/soundtrack music album mood orchestra/stuntman danger fall brave double/romance kiss love cry couple/queue wait line friends ticket/credits names end music scroll/premiere carpet first famous flash
theatre|Theatre|the theatre|building|royal
Wardrobe|Prop store|Foyer|Lighting rig|Orchestra pit|Stage
dresses mirror mask|crate skull sword|sofa booth statue|spotlight ladder toolbox|piano drum guitar|curtain spotlight throne
The lead actor’s script was burned minutes before curtain up.
drama live evening performance
curtain red velvet open heavy final pull/actor lines pretend famous dramatic memory role/spotlight bright follow centre beam hot attention/applause clapping standing loud hands end bow/costume wig sewing dress character fitting old/script pages lines written read learn dialogue/mask face hide two emotion/stage wood performers front high/audience seats watch crowd dark/dressing mirror lights room star/opera sing loud glass foreign/ballet dance toes tutu swan/director vision chair shout notes/orchestra violins pit conductor music/understudy backup waiting chance learn/prompter whisper forgot hidden help/trapdoor floor hidden fall disappear/monologue alone long speech memory/interval drinks break queue halfway/encore again more clapping bow
library|Library|the library|building|wood
Archive|Book repair|Reading room|Rare books|Computer room|Children’s corner
shelf crate ladder|desk books lamp|books sofa globe|safe books candle|computer desk screen|bear books slide
A rare book lost its most important page.
quiet paper reading knowledge
silence shh quiet golden finger awkward empty/bookmark page place ribbon thin remember folded/librarian glasses shush cardigan helpful stamp organised/novel story chapters author long fiction plot/ladder climb rungs high shelf lean wooden/dictionary words alphabet meaning thick spelling definition/shelf books wood high rows/computer screen keyboard search mouse/magazine glossy pictures monthly covers/mystery clues detective secret solve/poem rhyme short feelings lines/atlas maps world large countries/student tired laptop coffee deadline/fine money late small pay/index alphabet back numbers find/cardcatalogue drawer old tiny find/archive old boxes basement dust/manuscript handwritten old original gloves/encyclopedia volumes facts heavy set/overdue late forgot stamp guilty
bakery|Bakery|the bakery|building|candy
Oven room|Flour store|Shop front|Cake studio|Cold store|Tea corner
stove bread table|sack sack shelf|bread cake booth|cake table bottles|fridge crate cake|table coffee plant
Somebody has put salt in the wedding cake.
morning warm sweet smell
bread loaf slice crust toast sandwich warm/oven hot door bake timer heat gloves/flour white powder dusty wheat sack sieve/croissant french flaky curved butter layers breakfast/icing sugar piping white decorate smooth top/yeast rise bubbles living dough wait beer/cake candles layers birthday slice/cookie round chips crunchy jar/apron tie flour pocket white/doughnut hole sugar round glazed/pie filling crust apple slice/rollingpin wood flat roll angry/cupcake small icing paper sprinkles/baguette long crusty French arm/whisk mix wire eggs fast/cinnamon brown spice roll smell/scale weigh grams exact numbers/pretzel twisted salty knot German/sourdough starter tangy old bubbles/kneading hands push fold muscles
police|Police station|the station|building|city
Evidence room|Interview room|Front desk|Armoury|Radio room|Cells
shelf crate safe|table lamp mirror|desk clock bench|locker shield shelf|radar mic computer|cage bench cage
Evidence has vanished from a locked room.
law serious crime uniform
handcuffs wrists metal locked pair arrest click/detective clues coat pipe clever question notebook/siren loud blue flashing chase wail emergency/fingerprint unique ink powder touch swirl proof/badge star shiny show pin authority metal/alibi excuse elsewhere prove story witness night/gun weapon dangerous holster trigger/dog sniff loyal bark trained/car lights fast chase blue/prison bars locked years cell/thief steal mask run sneaky/uniform blue smart badge boots/radio static talk code shoulder/witness saw court scared statement/bribe money secret corrupt envelope/warrant paper judge search permission/interrogation questions lamp room mirror/informant secret whisper risky paid/forensics gloves tiny lab evidence/undercover disguise secret fake risky
fire|Fire station|the fire station|building|ruby
Engine bay|Equipment room|Mess room|Training tower|Alarm room|Dormitory
car hose ladder|locker hose shelf|sofa table stove|ladder rope dummy|siren screen mic|bed bed locker
Somebody has let the water out of every engine.
brave emergency hot danger
ladder climb rungs tall rescue extend lean/hose water long spray roll pressure rubber/helmet head hard protect yellow visor strap/smoke grey cough rising choking chimney signal/alarm loud ring wake sudden red button/hydrant street water red dogs corner cap/truck red loud big wheels/axe chop wood sharp door/boots rubber heavy big waterproof/pole slide fast down metal/siren loud wail warning street/blanket cover warm wool smother/kitten tree stuck rescue tiny/bucket carry chain handle splash/match strike small flame box/oxygen tank breathe back mask/arson crime petrol deliberate insurance/sprinkler ceiling spray automatic wet/evacuate leave calm stairs assembly/backdraft explosion door sudden air
pirate|Pirate ship|the ship|ship|wood
Gun deck|Galley|Main deck|Treasure hold|Captain’s cabin|Crew hammocks
cannon barrel cannon|stove barrel fish|wheel mast barrel|chest chest barrel|globe desk telescope|bed barrel net
Somebody has torn the treasure map in half.
sea adventure danger legend
parrot shoulder talking feathers green squawk cage/treasure gold buried chest jewels island dig/hook hand sharp metal curved hang captain/map cross paper route folded island secret/plank walk wooden edge splash board punishment/rum drink barrel bottle sailor sugar strong/sword sharp fight curved metal/flag skull black high bones/cannon loud smoke iron boom/eyepatch one cover black strap/island sand palm deserted remote/ship sails wood float storm/anchor heavy chain drop iron/skull bones scary white eyes/compass north needle lost round/mutiny rebel crew angry captain/shipwreck sunk rocks broken ghost/scurvy sick oranges gums weeks/crowsnest high look mast basket/doubloon coin gold Spanish shiny
cruise|Cruise ship|the ship|ship|ice
Engine room|Buffet|Sun deck|Casino|Bridge|Cabins
boiler toolbox wheel|table fruit cake|deckchair umbrella ring|slot cards table|wheel radar telescope|bed lamp mirror
A passenger’s diamonds disappeared between two ports.
holiday sea luxury relaxing
captain hat white steering uniform leader salute/buffet plates endless queue food hungry choice/iceberg cold hidden tip huge white collision/lifeboat small emergency orange rescue rowing rope/cabin small sleep bunk window number narrow/port arrive harbour stop left wine dock/waiter tray polite towel drinks/pool swim small crowded slide/dance floor music evening partner/seagull white noisy chips steal/sunset orange horizon romantic photo/seasick green stomach waves pills/balcony view rail expensive private/bingo numbers elderly shout win/casino gamble chips night lose/karaoke sing bad microphone drunk/excursion bus guide island hours/stowaway hidden secret illegal hungry/muster drill vests siren deck/purser money office complaints officer
haunted|Haunted house|the house|building|night
Crypt|Witch’s kitchen|Hallway|Attic|Séance room|Bedroom
coffin skull candle|cauldron bottles shelf|clock mirror painting|chest cobweb crate|table candle crystal|bed curtain mirror
The door locked itself, and one of you is not a guest.
scary night old creepy
ghost white boo sheet floating transparent haunting/vampire blood fangs bat garlic cape pale/cobweb spider sticky dusty corner silk old/broom sweep fly witch wooden stick clean/candle wax flame flicker melt wick light/skeleton bones white rattle ribs closet thin/witch hat broom spell cat/bat wings night upside cave/pumpkin orange carve candle grin/zombie slow brains dead hungry/basement stairs dark below damp/mirror reflection cracked someone glass/scream loud fear throat help/spider legs web eight fear/doll eyes porcelain creepy blinks/graveyard stones buried fog flowers/werewolf moon hairy howl bite/seance hands table spirits circle/poltergeist throws noisy invisible angry/exorcist priest demon water chant
jungle|Jungle camp|the camp|out|jungle
Radio tent|Cook fire|Clearing|Supply hut|River dock|Treetops
radar tent mic|campfire barrel fruit|tree tent campfire|crate shelf sack|boat net palm|tree palm rope
Somebody has poured out all the drinking water.
hot green wild adventure
tiger stripes orange prowling fierce cat hunt/vine swing green hanging climb rope long/mosquito bite buzz itchy small malaria net/explorer hat map brave compass boots discover/river flowing crocodile water wide crossing canoe/parrot colourful talking feathers beak loud tropical/snake long poison slither tree/monkey banana swing cheeky tail/tent sleep zip poles canvas/leaf green big rain shade/spider hairy legs web poison/waterfall loud splash rocks swim/machete cut blade path sharp/gorilla strong chest big black/canoe paddle narrow float wood/frog small poison jump bright/quicksand sink slow panic trapped/leech blood sticky suck leg/canopy leaves high roof birds/malaria mosquito fever pills shiver
desert|Desert oasis|the oasis|out|sand
Camel stable|Water well|Bazaar square|Buried tomb|Star tower|Tents
hay barrel camel|well barrel palm|stall vase umbrella|mummy column chest|telescope globe lamp|tent campfire cactus
The well has been poisoned at the hottest hour.
hot dry sand far
camel hump spit thirsty slow ride eyelashes/cactus spikes green prickly tall water flower/mirage illusion shimmer false lake distance heat/pyramid triangle tomb ancient huge blocks pharaoh/scorpion sting tail pincers small night poisonous/dune hill wind slope golden shifting climb/oasis water palms rest rare/sandstorm wind blind cover sudden/snake slide poison rattle hidden/sun burn bright yellow above/tent fabric shade poles nomad/turban wrap head cloth long/lizard small tail quick sunbathe/date sweet brown sticky palm/bedouin nomad tea tent guest/caravan camels line trade slow/vulture bald circle dead wait/dehydration thirsty dry dizzy drink/tomb buried king gold curse/nomad travel tent wander herd
ski|Ski lodge|the lodge|building|ice
Lift station|Rental shop|Fireplace lounge|Snowcat garage|First aid|Slope
wheel chain booth|skis shelf bench|sofa fireplace lamp|car toolbox tyres|bed medicine shelf|snowman pine skis
Somebody cut the cable on the ski lift.
cold winter white holiday
snowman carrot cold round melt scarf children/avalanche danger rumble mountain bury sudden loud/goggles eyes strap tinted glass protect fog/chocolate hot mug sweet cream cosy brown/sledge slide downhill wooden rope fast children/glove warm fingers pair wool lost hand/mountain high snow climb peak/boots stiff heavy clip walk/lift chair cable queue high/helmet head hard strap crash/scarf wool neck wrap long/fireplace warm logs orange cosy/hut wood small soup high/slope steep down white fast/icicle hang sharp melt drip/snowboard one sideways baggy trick/instructor patient red teach beginner/fondue cheese melted dip bread/frostbite fingers black numb danger/moguls bumps knees hard field
volcano|Volcano lab|the lab|building|deepsea
Magma pump|Cooling room|Lookout|Sample store|Control room|Escape pod
boiler rock wheel|fridge barrel bottles|telescope bench rock|shelf rock crate|computer screen monitor|rocket ladder locker
Somebody has switched off the warning system.
hot danger science mountain
lava red flowing molten glowing slow burn/eruption explosion sudden boom loud disaster sky/crater hole round moon rim deep smoking/ash grey dust falling cloud cough fine/scientist coat clever glasses data curious test/evacuate leave hurry everyone alarm escape orderly/smoke grey rising cloud smell/rock hard hot black heavy/helmet hard head yellow protect/mountain tall climb cone snow/helicopter blades rescue loud hover/earthquake shake crack ground seconds/map lines contour danger zone/island ocean small born remote/alarm loud red run button/steam hot white hiss vent/sulphur yellow egg smell gas/seismograph needle paper shake lines/obsidian black glass sharp shiny/dormant asleep quiet waiting centuries
gym|Gym|the gym|building|city
Weights room|Juice bar|Reception|Boxing ring|Spin studio|Changing room
weights weights mirror|fruit bottles stool|desk plant screen|punchbag bench clock|bike bike speaker|locker bench mirror
The champion’s belt was taken from a locked cabinet.
fit effort morning healthy
dumbbell heavy lift metal pair arm grip/treadmill running still belt speed incline boring/trainer whistle motivate shout shoes plan coach/sweat wet drip salty towel forehead effort/muscle strong flex arm sore bicep big/protein shake powder scoop chicken eggs chocolate/mirror selfie glass check flex/yoga stretch mat calm breathe/shower water hot soap after/bicycle pedal still legs seat/rope skip jump fast swing/towel wipe sweat small shoulder/locker key bag metal code/boxing gloves punch bag ring/squat legs down bend deep/membership card monthly unused cancel/scale weight numbers stand worry/plank hold floor minutes shake/steroids illegal needle huge cheat/kettlebell handle swing iron round
pool|Swimming pool|the pool|building|clinic
Pump room|Snack kiosk|Poolside|Sauna|Lifeguard office|Diving boards
boiler wheel barrel|icecream fridge stall|deckchair ring plant|bench rock lamp|desk ring clock|ladder ring flag
Somebody has dyed the whole pool green.
wet water swim splash
goggles eyes rubber tight strap clear foggy/diver jump board deep graceful somersault splash/chlorine smell chemical clean eyes sting blue/lifeguard whistle chair rescue tanned watching red/armbands inflatable children orange float learning pair/slide fast curved down queue tube steps/swimsuit tight wet small colours/shower rinse cold before feet/ladder climb metal out steps/towel dry wrap bench fold/splash water loud jump wet/float easy back rest arms/cap rubber head tight hair/deep dark end feet dive/lane rope swim straight share/whistle blow loud stop run/verruca foot sock itchy catch/butterfly stroke arms hard shoulders/chlorinate chemical clean powder weekly/bellyflop ouch loud red funny
funfair|Theme park|the park|tent|candy
Ride control|Candy kitchen|Plaza|Ghost ride|Repair shop|Carousel
computer wheel siren|cake popcorn stove|balloon icecream bench|skull coffin cobweb|toolbox tyres chain|horse horse balloon
Somebody has loosened the bolts on the big ride.
fun loud queue summer
rollercoaster loop scream fast drop tracks seatbelt/carousel horses round music slow painted pole/candyfloss pink sugar sticky fluffy stick cloud/mirror reflection funny maze glass wobbly shape/prize win teddy shoot lucky claw choose/height tall measure minimum scared stand short/ferriswheel round high slow view/popcorn salty bucket warm butter/clown nose funny scary shoes/ghosttrain dark scary skeleton ride/balloon air string pop helium/teddy soft win prize cuddle/bumpercars crash drive electric spin/ticket booth paper queue tokens/toffeeapple sticky red stick teeth/dodgems crash sparks steer pole/fortune future crystal palm tent/vomit sick spin stomach mess/maintenance bolts grease check nobody/hallofmirrors reflection lost funny glass
casino|Casino|the casino|building|royal
Vault|Bar|Main floor|Card room|Security room|Penthouse
safe cash laser|bottles stool shelf|slot slot plant|cards table lamp|screen screen computer|sofa piano painting
A million in chips walked out of the vault.
night luck money risky
dice roll cube dots six throw pair/dealer shuffle hands cards fair vest quick/jackpot winner lights million rare bells lucky/roulette spin red black wheel ball numbers/bluff lie poker face pretend confident hide/chip stack round colourful plastic bet clay/poker face cards bluff chips/money cash win lose green/blackjack cards number hit stand/slot machine lever fruit spin/waitress drinks tray smile tips/carpet pattern ugly soft red/clock missing time none night/bouncer big suit door ear/champagne bubbles celebrate expensive pop/cheat sleeve caught banned mirror/highroller rich private suite reckless/addiction stop debt sad help/croupier stick table polite spin/surveillance cameras ceiling watching screens
bank|Bank|the bank|building|stone
Vault|Counting room|Main hall|Alarm room|Manager’s office|Loading dock
safe cash cash|table cash scales|column booth plant|siren screen laser|desk painting lamp|car crate cone
The vault is empty and the lock was never broken.
money serious secure weekday
vault thick door secret steel combination underground/robber mask bag getaway gun demand alarm/loan borrow interest repay monthly house sign/gold bars shiny heavy yellow precious ring/cashier counter smile counting window queue polite/password secret typing forgotten letters strong hidden/money cash notes count green/card plastic chip numbers tap/coin round metal small jar/queue line rope slow wait/safe locked heavy code dial/pen chain sign broken blue/alarm button hidden silent loud/interest percent grow small yearly/mortgage house years sign debt/cheque paper sign old bounce/briefcase leather handcuffed money suit/laundering dirty clean money illegal/collateral promise asset lose guarantee/bankrupt broke zero closed debt
supermarket|Supermarket|the supermarket|building|pitch
Stockroom|Freezer aisle|Checkout|Bakery corner|Security office|Car park
crate shelf crate|fridge fish icecream|booth fruit scales|bread cake shelf|screen computer desk|car cart cone
Every price tag in the shop was changed overnight.
shopping weekly food bright
trolley wheels push wobbly coin metal full/receipt paper long total proof printed return/coupon discount save cut expired paper code/freezer cold frozen ice peas door chilly/barcode lines black beep scan stripes numbers/queue waiting line slow behind patient long/milk white carton cow fridge/basket carry handle small plastic/banana yellow bunch peel curved/bread loaf sliced soft fresh/egg box fragile dozen crack/cheese yellow slice fridge smelly/aisle long shelves lost numbers/cashier beep bored total till/shampoo hair bottle bubbles aisle/sample free tiny toothpick taste/shoplifter steal pocket guard run/avocado green ripe stone toast/loyaltycard points swipe forgot plastic/selfcheckout unexpected bagging beep help
wedding|Wedding|the wedding|tent|candy
Dressing room|Cake kitchen|Dance floor|Gift room|Band stage|Garden
dresses mirror flowers|cake table bottles|speaker balloon table|gift gift chest|guitar drum mic|flowers tree bench
The rings have gone missing before the ceremony.
love family white celebration
bride dress veil white nervous beautiful aisle/ring gold finger circle promise diamond forever/speech microphone nervous funny toast long embarrassing/bouquet flowers throw catch roses hold colourful/honeymoon travel couple after romantic beach relaxing/dance floor music slow first shoes together/cake tiers white cut icing/dress white long expensive train/church bells aisle priest candles/groom nervous suit waiting altar/champagne toast bubbles glass pop/photographer smile pose camera group/veil lace white face lift/bestman speech rings joke drunk/confetti throw paper colourful hair/guest hat gift seated hungry/vows promise words cry forever/motherinlaw opinion hat tears boss/prenup lawyer money sign awkward/bridesmaid matching flowers dress friend
club|Nightclub|the club|building|night
DJ booth|Bar|Dance floor|VIP room|Power room|Cloakroom
speaker computer mic|bottles stool shelf|speaker spotlight speaker|sofa bottles lamp|boiler toolbox siren|dresses locker mirror
Somebody pulled the plug at midnight and took the takings.
night loud music weekend
bouncer door big list strict muscles arms/disco ball glitter seventies mirror spinning dance/headphones ears music DJ over wireless pair/cocktail umbrella glass shaken fruity expensive sip/bass low guitar thump speakers deep feel/queue outside waiting line cold guestlist long/dj headphones music booth hands/lights flash colours laser strobe/bar drinks queue sticky shout/dancer moves sweat floor rhythm/speaker loud black big vibrate/heels painful high tall carry/shot small strong quick lemon/kebab late greasy after sauce/taxi home late expensive back/hangover headache morning regret water/viparea rope velvet private bottle/earplugs quiet foam protect ears/cloakroom coat number ticket hanger/afterparty more late kitchen friends sunrise
tv|TV studio|the studio|building|space
Control room|Make-up room|Studio floor|Props store|Newsroom|Green room
screen computer mic|mirror stool lamp|camera spotlight desk|crate mask chest|computer printer clock|sofa plant fruit
Somebody has switched the live broadcast to a blank screen.
live famous broadcast lights
presenter smile hair voice famous talking suit/camera lens film record angle tripod focus/makeup powder brush lips face mirror foundation/audience clapping seats laugh watching crowd live/teleprompter reading words scrolling screen speech help/interview questions chair guest answers nervous talk/news serious desk headlines evening/microphone clip voice small sound/spotlight bright hot heat centre/script lines pages read learn/remote buttons lost sofa batteries/weather map rain point sunny/studio lights big set cold/producer boss money stress phone/celebrity famous autograph rich guest/autocue words roll read invisible/greenscreen background fake colour effects/ratings numbers viewers pressure weekly/stylist clothes hair brush rush/blooper mistake funny laugh again
news|Newspaper office|the office|building|city
Printing press|Photo lab|Newsroom|Archive|Editor’s office|Delivery yard
printer wheel barrel|camera bottles lamp|desk computer clock|shelf books crate|desk painting plant|car mail crate
Tomorrow’s front page has been rewritten with a lie.
paper daily words facts
headline big bold front top letters shocking/deadline late clock pressure finish hurry tomorrow/reporter notebook questions curious story pen chasing/ink black stain printing pen liquid smudge/crossword puzzle clues squares pencil across coffee/rumour gossip whisper spread maybe false secret/camera flash picture lens click/printer ink paper loud jam/coffee cup tired black strong/phone ring tip call source/keyboard type fast letters noise/scandal secret famous shame photo/horoscope stars sign future vague/editor boss red cut decide/cartoon drawing funny small satire/weather rain small box wrong/scoop first exclusive secret rival/obituary dead life sad page/paparazzi hide lens celebrity chase/libel lie sue court damage
post|Post office|the post office|building|ruby
Sorting room|Stamp vault|Counter|Parcel store|Repair room|Van yard
mail shelf table|safe desk lamp|booth scales clock|gift crate crate|bike toolbox shelf|car mail cone
A letter addressed to the king was opened.
paper delivery daily send
stamp sticky corner small lick collect queen/parcel box string gift heavy wrapped arrive/postman bag dogs early walking whistle uniform/envelope seal white paper lick letter window/address street number house city write lost/postcard holiday picture short sunny wish back/bicycle red pedal basket ride/scale weigh parcel grams price/queue slow line number wait/van red drive deliver back/tape sticky roll noise brown/dog bite bark chase fence/letterbox slot red push mouth/signature sign squiggle proof finger/christmas cards busy december rush/love heart letter perfume secret/customs form abroad declare tax/bubblewrap pop plastic protect fun/zipcode numbers area digits sort/telegram old urgent short stop
building|Building site|the site|out|sand
Crane base|Tool shed|Site yard|Cement mixer|Foreman’s hut|Scaffold
chain wheel cone|toolbox shelf ladder|bricks cone barrel|barrel sack bricks|desk computer locker|ladder bricks rope
Somebody has moved the plans, and the wall is in the wrong place.
work noisy dusty outdoors
crane tall lift hook bird arm yellow/brick red heavy wall square clay lay/cement grey mix wet harden sticky pour/helmet hard yellow head safety strap protect/drill noise hole electric spin wall bit/blueprint plan blue paper lines architect rolled/shovel dig handle soil metal/hammer nail hit thumb metal/ladder climb steps lean tall/nail small sharp hit metal/bulldozer push yellow heavy tracks/bricklayer wall straight string row/sandwich lunch bread box break/wheelbarrow push one handles heavy/scaffolding poles climb outside metal/plumber pipes leak wrench crack/architect drawing vision pencil round/asbestos dangerous old remove suit/foundation deep first below strong/girder steel beam heavy lift
garage|Car garage|the garage|building|city
Lift bay|Paint shop|Front office|Tyre store|Engine room|Forecourt
car toolbox ladder|bottles car shelf|desk coffee clock|tyres tyres crate|boiler toolbox chain|car cone plant
The racing car’s engine has been swapped for a fake.
oily tools metal vehicles
mechanic overalls fixing dirty hands under expensive/tyre rubber round black flat spare pump/oil black slippery engine liquid change expensive/brake stop pedal squeal foot sudden safety/horn beep loud angry press traffic steering/exhaust pipe smoke back fumes loud grey/engine power loud heat hood/wheel round four spin steering/car drive doors speed red/key start turn small jingle/battery dead charge jump acid/toolbox metal drawers heavy red/screwdriver turn cross handle small/bill shock expensive paper sigh/headlight bright front bulb pair/gearbox shift stick grind five/scratch line paint key angry/carwash foam brushes wet shiny/sparkplug small fire screw engine/catalyticconverter stolen underneath expensive metal
harbour|Fishing harbour|the harbour|out|ice
Boat shed|Fish market|Quay|Ice house|Harbour office|Net loft
boat toolbox ladder|fish scales crate|bench barrel anchor|fridge crate barrel|radar desk telescope|net rope barrel
Somebody cut the fleet loose in the night.
sea boats early salty
seagull noisy white chips steal wings beach/net catch holes rope string tangled goal/fisherman patient beard boots early rod story/lobster red claws expensive trap boiled butter/buoy float orange marker bobbing round ring/fog thick grey hidden damp morning horn/boat float wood paint small/anchor heavy iron chain drop/rope knot tie wet thick/fish silver smell scales fresh/crab claws sideways pot red/lighthouse beam tall warn rocks/captain beard cap pipe orders/barrel wood round roll salt/wave roll splash rock blue/bait worm hook small smelly/tide moon low high twice/smuggler night illegal hidden boxes/trawler net big deep rust/quay stone edge tie steps
vineyard|Vineyard|the vineyard|out|field
Press house|Bottling line|Tasting terrace|Barrel cellar|Laboratory|Vines
barrel wheel barrel|bottles bottles crate|table umbrella bottles|barrel barrel candle|flask microscope desk|grapes grapes tree
The best barrel of the century has been drained.
country summer taste slow
grape bunch purple small seedless juicy crush/cork pop bottle stopper twist floating bark/cellar cold underground stairs dark storage damp/harvest autumn picking baskets workers gather season/label sticky name year design bottle read/glass clear stem fragile clink swirl drink/wine red glass drunk aged/bottle glass green neck pour/barrel oak round roll old/sun warm ripe shine gold/leaf green shape autumn vine/basket carry wicker heavy pick/hill slope rows view steep/cheese board pair slice slab/tractor narrow rows slow diesel/bird steal peck scare net/tasting spit swirl nose describe/fermentation bubbles yeast time sugar/rosé pink summer chilled light/tannin dry mouth bitter skin
chocolate|Chocolate factory|the factory|building|wood
Cocoa roaster|Mixing vats|Tasting room|Mould room|Wrapping line|Warehouse
boiler sack barrel|cauldron wheel ladder|table cake sofa|shelf table toolbox|gift wheel table|crate crate cart
The secret recipe has been leaked to a rival.
sweet brown delicious machine
cocoa bean powder bitter brown tropical hot/wrapper foil shiny rustle paper golden litter/recipe secret steps grandmother ingredients follow written/caramel sticky golden chewy salted sugar soft/truffle round rich dusted luxury pigs mushroom/mould shape pour tray set hollow bunny/bar squares snap break foil/milk creamy white pour cow/nut crunchy allergy hazel shell/bunny ears easter hollow gold/box ribbon gift assorted heart/machine loud belt metal turning/hotchocolate mug warm marshmallow winter/taster lucky job tongue expert/praline smooth filled Belgian nut/fountain flow dip party strawberries/conveyor moving belt endless line/tempering shiny temperature snap skill/roasting smell beans heat brown/percentage dark number bitter high
toy|Toy shop|the toy shop|building|candy
Workshop|Gift wrap desk|Shop floor|Robot room|Doll hospital|Window display
toolbox table robot|gift table shelf|bear ball train|robot robot computer|bear shelf mirror|bear balloon gift
Every toy in the window has lost its head.
children colourful play gift
teddy bear soft cuddle button brown sleep/puzzle pieces jigsaw missing picture corners patient/robot metal batteries beep walking arms future/kite wind string tail diamond sky colourful/doll dress hair plastic house pretty eyes/yoyo string up down spin wrist trick/ball round bounce kick roll/car small wheels push race/blocks build stack fall wood/train track circle small whistle/dinosaur teeth extinct roar plastic/balloon air pop rubber string/plane fly wings throw glue/marbles glass round roll lose/slime sticky green stretch gross/boardgame dice family argue rules/batteries missing small power dead/jackinthebox surprise spring clown wind/collector rich boxed never adult/trampoline bounce jump net knee
salon|Hair salon|the salon|building|candy
Colour bar|Wash room|Waiting area|Wig store|Nail bar|Styling floor
bottles shelf mirror|sink basket bottles|sofa plant clock|mask shelf dresses|table lamp bottles|mirror stool mirror
Somebody has filled the shampoo with glue.
beauty talk style mirror
scissors sharp cut two paper snip handles/shampoo bubbles bottle wash eyes foam scent/fringe forehead front short eyes straight brave/dryer hot air loud blow plug wind/gossip talk secrets whisper neighbours juicy rumours/braid three plait long twist patient tight/comb teeth plastic straight parting/wig fake disguise cap bald/mirror reflection big sit stare/dye colour gloves smell change/chair swivel high sit pump/nails paint long file dry/curls bounce heat roll springy/spray hold cloud cough can/magazine old gossip wait celebrity/tips cash extra thanks jar/regret short cry hat wait/extensions long fake clip glue/foils silver wrap highlights wait/undercut shaved hidden side edgy
gallery|Art gallery|the gallery|building|clinic
Framing room|Vault|Main hall|Sculpture hall|Paint studio|Café
painting toolbox table|safe laser crate|painting bench painting|statue statue column|easel bottles table|table coffee plant
The most famous painting is still wet. It is a forgery.
quiet creative expensive looking
painter brush beret colours canvas messy creative/frame border gold square around hang wood/portrait face person sitting smile serious oil/sculpture stone chisel shape clay carved standing/auction hammer bid price fast paddle sold/forgery fake copy signature crime clever identical/canvas white stretched wood blank/statue still marble arm naked/colour bright mix wheel mood/museum quiet tickets shoes shop/critic opinion pretentious write chin/sketch pencil quick rough lines/thief night rope laser rolled/guard bored chair stand uniform/spotlight light angle ceiling warm/wine free opening glass plastic/abstract shapes confusing child modern/banana tape wall expensive joke/restorer brush tiny patient chemicals/surrealism dream melting strange clock
lab|Science lab|the lab|building|clinic
Chemical store|Robot workshop|Break room|Cold chamber|Test room|Roof dish
flask bottles shelf|robot toolbox computer|sofa coffee plant|fridge fridge monitor|microscope flask desk|radar telescope antenna
The formula was wiped from every computer.
clever careful research white
microscope small lens cells zoom slide eye/experiment test hypothesis result try careful fail/acid burn dangerous lemon green drip gloves/robot metal arm program beep future helper/formula equation letters secret numbers chalkboard racing/goggles eyes safety plastic strap clear protect/gloves rubber blue protect thin/mouse white cage small maze/coat white buttons long pocket/testtube thin glass rack shake/explosion bang smoke eyebrows oops/computer data screen model crash/chemical bottle symbol careful smell/magnet pull metal poles stick/poison skull bottle deadly label/hypothesis guess idea prove wrong/centrifuge spin fast tubes separate/nobel prize Sweden medal genius/contamination dirty spoiled suit sealed/placebo fake pill trial belief sugar
aquarium|Aquarium|the aquarium|sea|deepsea
Filter room|Feeding station|Tunnel|Shark tank|Coral lab|Gift shop
boiler wheel barrel|fish fridge sack|fishtank bench fishtank|fishtank ladder ring|flask fishtank microscope|bear shelf booth
Somebody has pulled the plug on the biggest tank.
blue water glass calm
shark teeth fin bite fast grey fear/octopus eight arms ink clever suckers soft/jellyfish sting transparent floating tentacles brainless glowing/seahorse tiny upright curly father tail slow/coral reef colourful living hard bleached pink/turtle shell slow old green eggs flippers/fish swim scales school gold/penguin waddle black feeding slide/diver bubbles suit feed wave/glass thick tap clear nose/whale huge sing blue deep/crab pinch sideways shell hide/tunnel walk above blue round/starfish five arms stick slow/bubbles rise round air pop/stingray flat tail glide touch/clownfish orange striped anemone movie/eel long electric slimy hide/plankton tiny food drift invisible/filtration pump clean noise pipes
arctic|Arctic base|the base|building|ice
Generator|Supply room|Mess hall|Ice core lab|Radio room|Dog kennels
boiler barrel toolbox|crate shelf sack|table stove sofa|flask fridge microscope|radar mic antenna|dog hay barrel
The heating failed, and it was no accident.
cold white far snow
igloo blocks round ice house entrance dome/husky dog blue pull sledge fluffy howl/blizzard storm wind white blind snow howling/penguin waddle bird black south egg slide/frostbite fingers numb toes black danger skin/aurora lights green sky night dancing magic/snow white cold flakes soft/bear white hungry big paws/ice slippery frozen clear crack/sledge pull runners dogs slide/seal fat bark hole whiskers/boots fur warm heavy laces/tent orange wind peg storm/soup hot spoon steam tin/iceberg hidden tip float huge/generator power loud diesel heat/snowmobile fast engine tracks helmet/thermos hot flask lid tea/permafrost ground frozen melting deep/cabinfever crazy bored inside months
festival|Music festival|the festival|tent|night
Main stage|Food trucks|Field|Sound tent|Backstage|Campsite
guitar drum speaker|stall stove table|flag balloon bench|speaker computer mic|sofa fruit mirror|tent campfire tent
The headline act has vanished ten minutes before the show.
music summer weekend loud
tent camping poles sleep zip pegs rain/guitar strings solo strum electric neck rock/wristband arm paper entry colourful souvenir tight/crowd people pushing sea thousands noise front/mud boots brown rain stuck dirty slippery/encore again more end shout final return/stage high lights speakers front/toilet smell queue blue avoid/beer plastic warm spill expensive/hat straw shade silly bucket/drummer sticks back sweat rhythm/sunburn red peel shoulders cream/rain wet poncho cloud ruined/flag wave tall find crowd/dance jump arms sweat together/burger hungry bun queue overpriced/glitter face sparkle everywhere cheeks/crowdsurf hands above carried shoes/setlist songs order tape paper/headliner last famous biggest night
camp|Campsite|the campsite|out|jungle
Boat house|Camp kitchen|Campfire|Ranger hut|Lookout|Tents
boat net ring|stove table barrel|campfire tent guitar|radar desk map|telescope ladder pine|tent tent pine
Somebody has stolen all the food, and it wasn’t a bear.
outdoors night friends nature
marshmallow toasted sticky white soft stick sweet/torch light battery dark hand beam shadow/bear growl honey large claws hide brown/compass north direction needle lost round magnetic/firewood logs chop dry burn stack collect/sleeping snore night bag closed dream tired/tent zip poles rain sleep/campfire warm logs sparks songs/backpack straps heavy hike pockets/map fold lost paths lines/mosquito buzz bite itchy night/river cold flow wash fish/axe chop wood sharp handle/owl hoot night eyes tree/stars bright above count quiet/boots mud laces hike blister/guitar song strings strum chords/ghoststory scary torch whisper night/latrine hole smell far night/tinder small dry spark catch
temple|Lost temple|the temple|building|jungle
Trap corridor|Offering room|Courtyard|Treasure chamber|Oracle room|Secret garden
rock chain skull|vase fruit candle|column tree statue|chest crown chest|crystal candle books|tree flowers statue
The golden idol is gone and the doors are closing.
ancient mystery stone legend
idol gold statue worship small stolen heavy/trap floor sudden spikes hidden danger mouse/torch flame light dark carry burning wall/curse bad spell unlucky doomed spoken forever/explorer hat whip map brave dusty professor/inscription carved words wall ancient translate symbols/statue stone arms eyes giant/gold shiny yellow treasure rich/snake hiss pit slide poison/stairs steep many climb stone/candle wax flame rows smell/monk robe quiet shaved chant/skull bones teeth stare warning/vine green hang creep walls/puzzle solve turn stones pattern/boulder roll huge run round/sacrifice altar blood gods offer/labyrinth lost walls turns centre/prophecy future chosen words vague/sarcophagus lid stone body carved
west|Wild West town|the town|out|wood
Blacksmith|Saloon kitchen|Main street|Bank vault|Telegraph office|Stables
boiler toolbox barrel|stove bottles barrel|barrel cactus cart|safe cash chest|desk mic clock|horse hay barrel
The gold from the stagecoach never arrived.
dusty old hot danger
sheriff star badge law hat justice tough/saloon doors swinging whiskey piano fights drinks/cowboy hat boots lasso cattle spurs horse/gold rush river pan yellow rich dig/duel noon two draw steps fast staring/wanted poster reward face outlaw dead paper/horse ride mane fast saddle/gun fire holster smoke quick/hat wide brown tip shade/train steam robbery tracks whistle/bank vault robbed money teller/cactus spikes green arms dry/whiskey strong brown glass burn/bandit mask rob gang hide/lasso rope circle throw catch/tumbleweed roll dry empty wind/coffin wood nails box dead/undertaker measure black tape waiting/prospector pan beard river lucky/bounty reward hunt money alive
garden|Botanical garden|the garden|out|pitch
Greenhouse|Potting shed|Rose garden|Cactus house|Seed bank|Pond
plant palm flowers|toolbox sack plant|flowers bench flowers|cactus cactus rock|shelf fridge flask|rock tree boat
The flower that blooms once a century has been picked.
green calm nature growing
rose thorns red romantic petals scent dozen/gardener gloves hat kneeling patient digging green/bee buzz honey sting stripes busy pollen/seed small plant grow bury packet start/butterfly wings colourful caterpillar flutter delicate stomach/watering can thirsty pour daily spout drops/flower petals smell bright pot/tree tall leaves shade trunk/greenhouse glass hot humid panes/bench sit wood quiet plaque/spider web legs corner dew/worm soil wriggle pink bird/frog pond green jump croak/fountain water stone coins sound/tulip Dutch spring bulb cup/labels latin small sign stake/orchid delicate purple expensive pot/bonsai tiny tree patient trim/venusflytrap trap insect teeth close/pollination bees dust spread spring
fashion|Fashion show|the show|building|night
Sewing room|Make-up room|Runway|Shoe store|Lighting booth|Backstage
dresses table lamp|mirror stool bottles|spotlight camera bench|shelf shelf mirror|computer spotlight ladder|dresses sofa mirror
The final dress was slashed an hour before the show.
style expensive glamour beautiful
model tall walk thin pose famous runway/designer sketch creative name black vision famous/heels high shoes pain tall click pointed/fabric cloth silk roll cut soft pattern/photographer flash camera shouting angle lens portfolio/sequin sparkle tiny shiny sewn dress disco/dress long zip silk hang/shoes pair leather size walk/makeup brush face colour lips/magazine glossy cover issue pages/handbag leather strap designer tiny/mirror reflection full turn check/hat wide head silly tall/perfume bottle spray smell French/needle thread tiny prick sew/frontrow famous seats sunglasses view/zipper teeth stuck pull back/catwalk long lights strut stare/couture handmade expensive Paris unique/wardrobe clothes rail hangers full
yacht|Luxury yacht|the yacht|ship|ice
Engine room|Champagne bar|Sun deck|Dive store|Bridge|Master cabin
boiler toolbox barrel|bottles stool fruit|deckchair umbrella sofa|ring net surfboard|wheel radar telescope|bed painting safe
The host has gone overboard, and it was no accident.
rich sea summer party
champagne bubbles cork toast glass expensive celebration/billionaire rich money private jet few owner/sunglasses dark eyes cool shade summer plastic/anchor heavy drop chain stop metal seabed/helicopter blades loud landing rotor hover roof/jacuzzi bubbles hot relax jets round warm/captain white hat wheel orders/sea blue deep waves salt/bikini small sun two string/party music champagne guests loud/jetski fast spray noise hands/seafood lobster oysters lemon fresh/crew uniform polos tips smile/deck wood barefoot polish sun/sunset orange glass photo horizon/dolphin jump grey smile fins/scandal photo secret affair press/taxhaven island money hidden legal/tender small boat shore shuttle/regatta race sails cup wind
lagos|Lagos streets|Lagos|street|earth
Bus park|Suya spot|Computer market|Barbershop|Generator house|Rooftop
bus megaphone tyres|grill barrel lamp|phone stall computer|mirror stool clippers|generator barrel toolbox|speaker palm table
Somebody has switched off the lights in the whole street on purpose.
loud hustle hot everyday
danfo yellow bus stripes conductor squeeze/traffic horn stuck late sweat hawkers/jollof rice red party spicy smoky/generator noise fuel light smoke neighbour/suya meat spicy skewer onions newspaper/okada motorbike fast risky helmet shortcut/lagoon water bridge boats wide smell/agbero park tout shouting ticket rough/plantain sweet fried yellow slices/umbrella shade stall colours rain/hawker traffic selling run balance head/barber clippers line fade mirror/tailor needle cloth measure late party/puffpuff round dough oil sweet snack/headtie wrap tall shiny aunty stiff/pothole deep road splash tyre/transformer explosion light street darkness/landlord rent keys angry gate/afrobeats dance drums star speakers/bridge long third water jogging
owambe|Owambe party|the party|tent|gold
Dressing room|Party kitchen|Dance floor|Gift table|Live band|Canopy seats
mirror flowers dresses|cauldron grill crate|speaker cash balloon|gift gift basket|drum guitar mic|bench umbrella bottles
Somebody has run off with all the money that was sprayed on the couple.
family colourful loud celebration
dance floor music moves sweat waist/money spray notes forehead dollars change/cake tiers cut icing knife white/drummer talking beat sticks praise sweat/gele headtie tall wrap shiny pins/souvenir bowl bag towel free print/caterer jollof pots serve apron late/cooler ice drinks hidden table heavy/photographer flash pose group smile sweat/bride beads fan spotlight aunties entrance/gatecrasher uninvited hungry sneaky seat plate/takeaway pack plastic nylon rice aunty/fabric matching colour pay sew expensive/singer praise names microphone band envelope/aunty gossip handbag marriage questions gele/fan hand feathers wave heat sweat/canopy shade chairs poles rain white/moimoi beans leaf soft steam wrapped/chairs plastic white stack rows broken/agbada flowing robe sleeves wide chief
ubahn|Berlin U-Bahn|the underground|train|neon
Driver’s cab|Snack kiosk|Platform|Ticket hall|Tunnel workshop|Night train
wheel screen lamp|kebab bottles coffee|bench board bike|booth scanner board|toolbox boiler cone|bench graffiti speaker
Somebody has sent the last train down the wrong tunnel.
underground yellow city late
ticket stamp machine pay fine zone/tunnel dark echo rats rails underground/platform wait gap edge bench/musician guitar coins hat song passengers/graffiti spray colourful tags illegal wall/inspector plain badge fine sudden scary/kebab meat bread sauce garlic midnight/bicycle wheels carriage blocked pedal lane/map lines colours circle stations lost/dog leash bark seat big calm/escalator stairs moving stand right broken/announcement voice delay unclear loudspeaker sorry/beer bottle evening cold foam deposit/doors beep close jump stuck red/rat tail small tracks night quick/commuter tired headphones morning laptop crowd/newspaper read fold free headlines/driver alone cabin controls brake front/vomit smell Saturday avoid puddle/ghoststation closed dark history wall abandoned
berlin|Berlin corner shop|the neighbourhood|street|sunset
Späti counter|Flea market|Courtyard|Techno cellar|Record shop|Canal bridge
fridge bottles booth|stall lamp vase|bike tree bench|speaker spotlight barrel|reel shelf books|boat rope lantern
Somebody has emptied every deposit bottle machine in the street.
city night cool cheap
currywurst sausage sauce curry fork paper/bottle deposit glass return green clink/wall history paint pieces divided long/techno bass dark hours club black/bouncer no door queue strict face/canal boats water sunny sit swans/pretzel salt twisted brown bread knot/fleamarket old Sunday lamps bargain junk/bear city symbol statue brown strong/tower ball tall antenna spinning view/bicycle lane bell fast stolen helmet/apartment rent search expensive viewing queue/recycling bins colours sort strict neighbour/sunday quiet closed rest walk brunch/sauna hot naked towel sweat wood/doner kebab garlic spicy queue late/vinyl record round scratch old music/snow grey cold salt slippery boots/paperwork stamp appointment form office wait/currency euro coins cash only change
london|London day out|London|street|ruby
Double-decker|Fish and chip shop|Palace gate|Tea room|Clock tower|Riverside
bus map umbrella|fish fridge bottles|statue shield flag|teapot cake table|clock wheel ladder|boat bench lantern
Somebody has stopped the big clock at midnight.
city grey polite tourist
bus red double top stop driver/umbrella rain fold wind black/tea milk cup biscuit afternoon kettle/queen royal crown corgi stamps wave/fog grey thick mystery morning hidden/guard hat tall still red fur/tube mind gap escalator crowded lines/chips vinegar fried salt fish hot/pub beer carpet Sunday quiz pint/bridge opens tower river cross/taxi black cab hail knowledge chat/phonebox red glass old calls photo/pigeon square grey crumbs dirty flap/theatre west show lights musical ticket/scone jam cream crumbs argue bake/market stalls borough food antiques crowd/sorry polite bump say often habit/bigben bell tower tall chime clock/museum free dinosaurs queue marble school/detective pipe street violin clever hat
tokyo|Tokyo arcade|the arcade|building|neon
Claw machines|Noodle bar|Neon street|Racing floor|Karaoke booth|Photo corner
slot bear screen|stove stool lantern|lantern robot board|car screen wheel|mic speaker sofa|camera mirror balloon
Somebody has frozen every high score in the building.
bright neon late playful
claw grab toy miss prize metal/ramen noodles broth hot slurp bowl/karaoke sing bad microphone booth lyrics/robot metal future beep arms waiter/sushi raw rice fish roll soy/token coin round slot pocket spend/joystick hand red move grip shake/highscore letters top beat record proud/neon light pink signs glow buzz/vending machine drinks buttons corner cold/anime cartoon big eyes hair series/racing wheel pedals speed seat overtake/drum beat taiko sticks rhythm loud/photobooth curtain stickers faces filter squeeze/ninja black silent star mask quick/capsule small sleep pod hotel surprise/headphones ears music loud cover gamer/lantern paper red glow hang alley/mascot cute costume wave giant fluffy/chopsticks two wood pinch noodles snap
carnival|Rio carnival|the carnival|tent|sunset
Costume shed|Juice bar|Parade street|Float workshop|Samba school|Beach party
dresses mask feathers|fruit bottles stool|drum balloon megaphone|toolbox car flowers|drum guitar speaker|palm surfboard campfire
The queen of the parade has lost her crown.
colourful summer dance music
samba dance hips fast drums feet/feather bird colourful headdress light tickle/mask face hidden painted glitter ribbon/float truck slow giant wave decorated/drum beat loud skin sticks rhythm/parade march street crowd rows slow/glitter sparkle skin shiny everywhere sticky/costume sew sequins tiny expensive weeks/whistle blow loud start leader neck/confetti paper throw colourful sweep air/coconut water straw green hard drink/statue arms open mountain tall view/football beach barefoot goal yellow kick/sweat hot wet drip towel dance/queen crown sash smile heels top/judge score table numbers strict pen/stilts tall wood walk careful legs/hangover morning headache water dark regret/trumpet brass loud gold blow band/whistleblower secret tell report risky truth
rome|Ancient arena|the arena|building|stone
Weapon store|Lion cages|Arena floor|Emperor’s box|Bath house|Senate steps
sword shield crate|cage rock hay|column shield skull|throne fruit curtain|vase column candle|column statue column
The champion’s sword was swapped for a wooden one.
ancient history stone brutal
gladiator fight sword sweat brave crowd/lion roar cage mane hungry teeth/emperor thumb purple crown power throne/chariot wheels horses race fast dust/shield round block metal heavy arm/toga sheet white drape shoulder fold/column tall marble stone round broken/slave chains serve freedom sold work/sand floor blood hot dry footprints/helmet metal plume head crest visor/bath hot steam naked talk marble/senator speech white old vote knife/trident three fork sharp net spear/legion march thousands soldiers rows red/mosaic tiles tiny floor picture pattern/olive oil green pressed salty tree/aqueduct water arches bridge flow stone/poison cup king taster silent slow/scroll paper roll read old words/laurel leaves wreath winner green head
wizard|Wizard school|the school of magic|building|royal
Potion room|Great kitchen|Owl tower|Forbidden library|Mirror hall|Dormitory
cauldron flask bottles|cauldron fireplace fruit|crystal telescope tree|books candle wand|mirror wand crystal|bed trunk candle
Somebody has let a curse out of the forbidden book.
magic secret old spell
wand wood wave spell stick sparks/potion bubbling drink bottle green recipe/broom fly sweep stick ride straw/dragon fire wings egg scales huge/cloak invisible hide fabric wear long/owl letters night wise feathers post/crystal ball future round cloudy glow/cauldron pot black bubbling stir heavy/spell words loud wave mistake Latin/toad warty croak jump green pet/phoenix fire bird ashes reborn red/goblin small greedy ears gold bank/mirror reflection wish truth glass tall/riddle question clever answer door think/portrait moves frame talks sleeps wall/curse forehead forever dark break words/prefect badge rules strict corridor older/apparition vanish pop appear elsewhere dizzy/staircase moves steps lost trick high/amulet neck protect stone old glow
dragon|Dragon’s cave|the cave|cave|ember
Bone tunnel|Lava kitchen|Treasure heap|Egg nest|Rune chamber|Hidden lake
skull rock torch|cauldron rock barrel|chest crown dragon|egg hay rock|crystal column candle|boat rock mushroom
Somebody woke the dragon by stealing its only egg.
legend dark danger fire
dragon wings scales fire roar smoke/treasure gold chest pile greedy shiny/egg shell warm crack oval hatch/knight armour brave sword horse shiny/bat upside wings night small squeak/torch flame stick light carry wall/bones white dry crunch pile old/princess tower dress rescue crown braid/sword sharp blade shine swing heavy/lava hot orange river melt glow/echo sound repeat shout twice hollow/mushroom small damp glow umbrella poison/crystal glow pointed clear pink wall/spider web legs eight huge sticky/troll big ugly bridge stupid club/smoke grey nostrils cough curl warning/dwarf short beard axe dig ale/rune carved symbol stone old secret/hoard pile sleep protect coins years/stalactite hang drip point ceiling slow
timelab|Time machine|the time lab|building|space
Clock engine|Dinosaur pen|Time portal|Knight’s hall|Future deck|Lost hours room
clock boiler wheel|dinosaur rock palm|hourglass crystal clock|shield sword throne|robot screen rocket|hourglass sofa clock
Somebody has erased last Tuesday.
strange science clever danger
clock hands tick round alarm wall/dinosaur extinct huge teeth roar egg/future flying robots unknown later shiny/hourglass sand flip slow glass curve/lever pull handle switch big metal/portal door swirl jump glow blue/caveman club fire hairy grunt paint/robot metal beep arm servant arms/paradox confusing loop grandfather head impossible/yesterday past gone regret before memory/pharaoh gold tomb mask eyes sand/button red press do not big/calendar days months boxes pages wall/lightning flash storm electric zigzag power/inventor crazy hair genius notes coat/fossil bone stone old dig print/watch wrist strap tick gift battery/clone copy twin same identical lab/butterfly wings effect small change flap/deja familiar again feeling strange twice
zombie|Zombie bunker|the bunker|cave|toxic
Armoury|Tinned food store|Gate|Infirmary|Radio room|Sleeping hall
locker shield crate|shelf barrel crate|siren chain zombie|bed medicine monitor|mic radar mapboard|bed bed lantern
Somebody has been bitten and is not telling anyone.
scary survival danger dark
zombie slow brains dead groan hungry/bite teeth infected arm mark skin/bunker concrete underground thick door safe/shotgun loud barrel pump shells kick/tin can food opener beans metal/radio static signal voice hope dial/barricade planks nails block door push/virus sick spread tiny lab cough/torch light battery dark beam shaky/graveyard stones buried hands fog dig/axe chop sharp swing wood handle/survivor alone alive tired lucky dirty/cure medicine hope needle bottle save/mask gas face filter breathe rubber/siren loud warning run wail tower/petrol fuel can smell rare burn/helicopter rescue loud roof blades leave/rationing small share hungry count strict/traitor secret trust lie betray door/apocalypse end world empty silence fire
houseparty|House party|the house|street|neon
Kitchen|Bathroom queue|Living room|DJ bedroom|Garage|Garden
fridge bottles table|mirror washer sink|sofa speaker lamp|speaker computer bed|car bike shelf|grill tree bench
Somebody invited two hundred strangers.
friends loud night messy
pizza slice cheese box late cold/speaker loud bass neighbours black vibrate/neighbour angry knock wall complain slippers/sofa sit cushions spill nap crash/fridge cold beer magnet open light/toilet queue locked flush emergency paper/dj playlist phone requests booth annoying/punch bowl fruity strong ladle red/police knock blue noise calm lights/balloon string helium pop voice float/cups red plastic stack everywhere names/selfie phone arm pose filter group/charger cable steal wall battery beg/coats bed pile lost pockets wrong/karaoke sing bad microphone confident duet/vase broken glue expensive mum hide/taxi app late wait surge home/hangover headache water morning regret eggs/ex awkward avoid drama surprise corner/parents early home trouble holiday secret
villa|Group holiday villa|the villa|out|sunset
Pool house|Barbecue|Terrace|Wine cellar|Laundry room|Bedrooms
ring ladder barrel|grill table fruit|deckchair umbrella plant|bottles barrel candle|washer basket shelf|bed bed lamp
Somebody has spent the whole group’s shared holiday money.
summer friends sunny relaxing
pool swim blue dive float cold/sunburn red peel sore cream shoulders/barbecue smoke meat tongs coals apron/passport lost photo stamp drawer panic/villa big rent view white gate/groupchat messages muted plans hundreds late/kitty shared money envelope missing count/suitcase heavy zip wheels overpacked clothes/mosquito bite night itchy buzz spray/sangria fruit jug red wine ice/hammock lazy swing nap trees rope/scooter rent helmet fast island risky/snoring loud night roommate nose pillow/bill split argue calculator unfair receipt/towel chair reserve early dry stripes/boat rent captain waves music sunset/speaker music pool loud waterproof playlist/flight early late airport cheap tired/lizard wall small quick tail harmless/itinerary schedule spreadsheet bossy plan strict
barber|Barbershop|the barbershop|street|candy
Cutting chairs|Wash basin|Waiting bench|Clipper store|Shave corner|Back office
mirror stool clippers|sink bottles basket|bench screen clock|clippers shelf crate|stool mirror candle|desk safe painting
Somebody has shaved a crooked line into the champion’s head.
talk style mirror sharp
clippers buzz fade electric number neck/fade sides skin smooth fresh low/beard face hair trim oil long/razor sharp blade shave careful cold/mirror reflection back check hold glass/gossip talk rumours laugh neighbours juicy/chair spin pump leather sit high/football argue television team shout Saturday/cape cloth neck snap black hair/hairline front straight edge crooked push/spray alcohol sting bottle cold mist/comb teeth plastic pocket afro black/magazine old pages wait boring sports/queue wait turn next bench skip/tip extra cash hand thanks pocket/dreadlocks long twist rope years wash/bald shiny smooth head cold none/pole stripes red spin outside sign/apprentice young sweep learn nervous first/hairpiece fake cover glue secret wind
family|Big family dinner|grandma’s house|street|gold
Kitchen|Cousins’ room|Dining table|Uncle’s garage|Photo wall|Porch
stove cauldron table|console bed ball|table candle cake|car toolbox crate|painting painting lamp|bench plant lantern
Somebody has eaten the last piece and will not admit it.
warm loud home relatives
grandma cook hug old stories glasses/uncle jokes loud drunk money sofa/cousin play young share annoying same/recipe secret steps old card taste/leftovers fridge box tomorrow cold foil/argument politics shout table door again/baby cry tiny nappy cute sleep/photo album old embarrassing smile frame/dishes wash soap pile nobody wet/prayer hands quiet before thanks eyes/television remote loud channel match sleep/inheritance will money house lawyer fight/wedding when questions single aunt pressure/dog under begging scraps tail loyal/slippers feet soft warm throw old/chair kids small table plastic head/spoon wood stir hit taste big/favourite child denied obvious spoiled golden/newpartner nervous polite judged first meet/secret whisper everyone knows hidden years
roadtrip|Road trip|the road|out|earth
Camper van|Petrol station|Scenic stop|Motel|Diner|Desert highway
bus mapboard cooler|fuelpump stall coffee|telescope rock bench|bed lamp sign|stool cake coffee|cactus car sign
Somebody threw the car keys out of the window.
travel friends long open
map lost fold directions paper lines/petrol fuel station smell expensive pump/playlist songs argue skip loud driver/motel cheap bed neon key night/snacks crisps crumbs share sweet bag/flat tyre pump jack spare roadside/passenger seat sleep feet navigate window/sunglasses dark shade cool eyes glare/hitchhiker thumb stranger wait risky lift/cactus spikes desert green tall dry/toilet stop urgent bush hold dirty/diner pancakes coffee booth waitress refill/speeding fast police fine camera red/sunset orange sky photo horizon slow/convertible roof wind open hair car/sign arrow miles green name next/deer eyes night jump horns brake/carsick green window bag bends stop/backseat squeeze middle kids argue legs/detour longer closed orange scenic lost
hostel|University hostel|the hostel|building|mint
Shared kitchen|Laundry|Common room|Study hall|Bunk room|Rooftop
fridge stove sign|washer washer basket|sofa console screen|desk books lamp|bed bed backpack|antenna bench speaker
Somebody has leaked tomorrow’s exam in the group chat.
young shared cheap noisy
noodles instant hot cheap cup slurp/roommate share messy snore borrow stranger/exam study nervous sleepless pass results/laundry smell pile coins machine socks/coffee tired night cup black strong/deadline late midnight panic essay submit/lecture boring hall slides sleep back/bunk ladder top small bed climb/scholarship free money letter proud marks/library quiet books seats laptop full/kettle boil steam water tea hot/wifi password slow signal router weak/cockroach fast ugly night scream kitchen/warden keys strict rules patrol old/graduation gown hat throw parents proud/sneakin window night guest quiet shoes/loan debt broke pay months friend/protest signs shout march crowd fees/plagiarism copy caught paste cheat software/caretaker mop broom keys fix grumpy
airplane|Airplane|the plane|sky|ice
Cockpit|Galley|Cabin aisle|Cargo hold|First class|Tail toilets
wheel radar screen|cart coffee fridge|sofa suitcase screen|suitcase crate cage|sofa bottles bed|sink mirror curtain
Both pilots ate the fish, and only one of them is awake.
travel high clouds seats
pilot captain hat calm cockpit wings/turbulence shake bumpy belt scared drop/trolley drinks aisle narrow elbow wheels/window seat clouds view wing blind/seatbelt click strap sign lap tight/toilet tiny queue loud flush blue/headphones ears film free cheap wire/baby cry loud ears hours pray/parachute jump silk string pull float/runway long lights land bump strip/blackbox orange record crash find truth/armrest elbow fight middle share small/oxygen mask yellow drop breathe pull/peanuts snack tiny salty bag allergy/hijack danger threat door code sweat/jetlag tired awake zone clock body/lifejacket yellow under inflate whistle seat/steward smile uniform polite point exits/snorer mouth open loud neighbour shoulder/stowaway wheel hidden cold illegal desperate
embassy|Embassy|the embassy|building|royal
Archive|Banquet kitchen|Reception|Ambassador’s office|Secure room|Garden party
shelf safe laser|stove cake bottles|column flag plant|desk painting globe|computer screen laser|umbrella statue table
A secret letter was opened before it reached the ambassador.
formal polite secret serious
passport stamp photo booklet border identity/flag colours pole wave country fabric/spy hidden secret listen coat double/ambassador car polite suit country speech/visa sticker queue permission refused form/bodyguard suit ear big sunglasses follow/treaty sign paper peace pens handshake/handshake firm grip palms camera greet/champagne bubbles glass toast tray pop/microphone tiny hidden bug listen lamp/interpreter language whisper repeat ear two/chandelier crystal ceiling light heavy hang/briefcase leather code papers handcuffed lock/shredder paper strips loud destroy teeth/asylum safe escape stay gate refuge/protocol rules seating bow order strict/portrait president wall frame stare oil/telegram old urgent short coded stop/defector switch sides escape night secrets/sanctions punish trade ban list pressure
spa|Spa retreat|the spa|building|mint
Mud bath|Juice kitchen|Lounge|Steam room|Massage room|Hot pool
barrel plant candle|fruit bottles plant|sofa fountain plant|rock bench lamp|bed candle bottles|rock lantern ring
Somebody has swapped the massage oil for chilli sauce.
calm quiet warm relaxing
massage hands back oil relax press/sauna hot sweat wood towel dry/robe white soft belt wear hotel/cucumber eyes green slices cool salad/candle wax scent flame calm glow/mud brown sticky dirty smear dry/steam fog hot white breathe wet/facial skin cream clean mask glow/whispering quiet voice soft shh low/slippers soft feet white free slide/stones hot smooth black back round/bamboo green tall stick panda music/tea herbal cup green sip leaves/voucher gift paper birthday expire code/bubbles jets hot air pop water/yoga stretch mat bend breathe morning/hammam marble scrub steam bath towel/detox juice hungry green headache days/acupuncture needles tiny skin points brave/knot shoulder tight stress press ouch
office|Office party|the office|building|city
Meeting room|Kitchenette|Open office|Server room|Boss’s office|Rooftop bar
board table screen|coffee fridge microwave|desk plant printer|computer laser siren|desk safe trophy|bottles speaker balloon
Somebody replied to everyone with a message meant for one person.
work awkward colleagues suits
boss office salary strict shoes door/meeting long table boring agenda chairs/printer paper jam ink broken loud/coffee mug machine morning black refill/deadline late stress clock finish Friday/email inbox reply send wrong everyone/karaoke sing microphone brave colleagues regret/promotion raise title jealous handshake deserve/stapler metal click papers red borrowed/spreadsheet cells numbers formula rows grid/photocopier scan light face paper button/intern young coffee unpaid eager lost/lanyard neck card name swipe plastic/gossip kitchen whisper rumour lunch laugh/buzzword synergy meaningless jargon slides nod/secretsanta gift budget draw name mug/hr trouble polite complaint policy meeting/microwave fish beep smell kitchen spin/redundancy box desk sad letter escort/bonus money December hope envelope extra
court|Courtroom|the court|building|wood
Evidence vault|Jury kitchen|Courtroom|Judge’s chambers|Press room|Holding cells
safe shelf crate|coffee table fridge|gavel bench flag|books desk painting|camera mic computer|cage bench chain
The key witness changed the story overnight.
serious law truth tense
judge wig robe hammer old strict/hammer bang wood order small sound/jury twelve strangers bench decide bored/lawyer suit argue expensive papers objection/witness saw swear nervous stand truth/oath hand swear book promise truth/evidence bag proof photo label number/prison bars years cell uniform sentence/objection shout stand interrupt lawyer overruled/alibi elsewhere excuse friend proof lie/fingerprint finger ink unique swirl dust/bribe envelope money secret wink corrupt/confession admit guilty tears tape sign/sketch pencil artist faces drawn rough/guilty verdict wrong blame crowd gasp/appeal again higher second chance hope/bail money release wait pay friend/perjury lying oath crime caught trap/parole early behave release officer check/loophole trick clever escape small clause
prison|Prison island|the prison|cave|ice
Cell block|Prison kitchen|Yard|Warden’s office|Visitor room|Tunnel
cage bed cage|cauldron table sink|weights ball bench|desk screen safe|booth bench screen|barrel shovel lantern
Somebody has dug a tunnel, and it has room for only one.
locked serious escape time
cell bars small bed locked cold/warden keys boss strict office walk/tunnel dig spoon dirt dark escape/spoon metal soup dig bent hidden/yard walk fence sun circle weights/tattoo ink skin needle arm symbol/guard uniform keys stick patrol rounds/visitor glass phone Sunday tears hug/chain ankle metal heavy rattle drag/shower soap wet careful slippery cold/tray lunch slop metal queue grey/riot fire shout mattress chaos smoke/snitch tell secret whisper danger punished/letter paper read opened love wait/lifer forever old respected years calm/smuggle hidden inside phone cake secret/searchlight beam tower sweep bright night/solitary alone dark silent weeks hole/decoy pillow fake bed shape fool/clemency mercy governor letter hope signature
mine|Gold mine|the mine|cave|ember
Shaft lift|Miners’ canteen|Main tunnel|Gem sorting|Dynamite store|Underground lake
wheel chain cage|barrel table lantern|cart shovel rock|crystal scales table|crate barrel siren|boat rock lantern
Somebody has cut the rope on the only lift.
dark deep dangerous work
gold yellow shiny rich nugget heavy/helmet hard head lamp yellow protect/pickaxe swing metal dig handle rock/dynamite explosion fuse sticks red bang/canary bird yellow cage gas sing/cart wheels rails push heavy rust/lamp light head oil glow dark/shaft deep lift down hole fall/diamond ring sparkle hard rare cut/rope thick pull tie snap lower/dust cough grey lungs air sneeze/collapse rocks trapped sudden fall noise/sweat hot wet work forehead shirt/ladder climb rungs wood up down/boots heavy mud steel feet wet/gas invisible smell poison leak spark/foreman boss clipboard shout list hat/echo repeat voice hollow shout distant/seam line layer black follow wall/silicosis lungs dust sick slow cough
xmas|Christmas market|the market|snow|xmas
Mulled wine hut|Toy maker|Ice rink|Gingerbread house|Choir stage|Santa’s cabin
barrel cauldron stall|bear toolbox train|pine lantern skates|cake bread candle|mic candle bell|fireplace gift sofa
Somebody has swapped the names on every present.
winter festive family cold
santa beard red belly sack jolly/reindeer antlers sleigh red nose pull/gift wrap ribbon box surprise under/snowman carrot cold round scarf melt/tree green star lights needles pine/wine hot spice mug orange cinnamon/stocking sock hang fireplace fill red/bell ring metal jingle small gold/elf small green ears workshop hat/skates ice blade slide fall laces/candle wax flame advent four window/star top bright gold point night/turkey oven big stuffing roast bird/choir sing robes together carols notes/gingerbread biscuit spice man icing house/sleigh ride snow pull sky seat/mistletoe kiss hang green berries awkward/chimney climb narrow soot brick smoke/receipt return paper swap keep shop/regifting again awkward secret wrap unwanted
newyear|New Year’s Eve|the party|street|neon
Champagne bar|Rooftop kitchen|Countdown square|Firework store|TV truck|Balcony
bottles table spotlight|stove fruit cake|clock screen firework|firework crate barrel|camera screen antenna|telescope lantern plant
Somebody has set the big clock five minutes wrong.
midnight night loud celebration
fireworks sky loud colours bang smoke/countdown ten numbers backwards shout seconds/champagne cork bubbles pop toast glass/kiss lips midnight awkward cheek couple/resolution promise gym january broken list/confetti paper throw tiny floor sweep/midnight twelve late dark clock change/taxi expensive queue home cold app/sparkler stick hand burn write bright/crowd people squeeze square warm push/text message late network love drunk/party music friends hats dance outfit/clock hands tower tick big strike/calendar new wall months empty pages/hangover headache morning water couch regret/dress sparkle short cold new sequins/speech drunk toast glass emotional long/diet salad monday chocolate fail week/fortune cookie lead future lucky guess/amnesia forget memory blank photos night
halloween|Halloween street|the street|street|toxic
Pumpkin porch|Sweet shop|Fog street|Costume garage|Witch’s house|Graveyard
pumpkin lantern candle|stall bottles shelf|pumpkin tree lantern|mask dresses mirror|cauldron wandbroom skull|coffin skull tree
One of the costumes is not a costume.
scary night autumn children
pumpkin orange carve candle grin seeds/costume dress mask pretend sew rent/sweets sugar bag sticky share teeth/ghost sheet white boo float eyes/witch hat broom nose black spell/knock door knuckles wait open loud/vampire fangs cape blood pale bite/spider web legs plastic corner fake/bat wings night hang black flap/fog machine grey thick hidden low/skeleton bones white dance rattle suit/broom fly sweep stick ride straw/bucket carry plastic orange full handle/moon full round night bright howl/scream loud film throat fright run/eggs throw house shell mess trick/zombie slow makeup groan arms torn/cobweb sticky fake stretch corner white/dentist teeth after bill regret drill/clown makeup nose creepy balloon red
safari|Safari park|the savannah|out|earth
Jeep garage|Bush kitchen|Watering hole|Ranger post|Bird hide|Tent camp
car toolbox tyres|grill campfire table|tree rock binoculars|radar desk mapboard|binoculars camera bench|tent campfire lantern
A poacher is hiding among the guests.
wild hot far nature
lion mane roar pride sleep king/elephant trunk ears grey huge memory/giraffe neck tall leaves spots tongue/jeep drive bumpy open wheels dust/binoculars eyes far look strap two/zebra stripes black horse herd run/camera lens click zoom strap quiet/rhino horn grey charge thick rare/ranger hat gun guide uniform radio/hippo water fat mouth teeth lazy/tent canvas zip night sleep poles/crocodile teeth river still snap green/cheetah fast spots run slim quick/hyena laugh night steal pack ugly/vulture bald circle dead wing wait/waterhole drink animals mud gather danger/poacher illegal ivory hidden cruel hunt/migration herd thousands move river yearly/termite small mound wood army tall/baobab tree fat old upside trunk
farmjp|Rice terraces|the village|out|mint
Drying barn|Noodle kitchen|Village square|Tea house|Temple workshop|Terraces
hay barrel sack|stove cauldron table|lantern tree bench|teapot table lantern|statue candle toolbox|corn boat umbrella
Somebody has drained the water from every field.
green quiet village mountain
rice white grain bowl plant wet/buffalo horns heavy mud pull slow/tea leaves green pour cup steam/umbrella rain paper bamboo open shade/dragon festival long dance red paper/silk soft worm shiny thread scarf/bamboo tall green panda hollow stick/temple gold bell steps quiet roof/lantern paper glow float hang red/noodles long slurp bowl soup hot/monk robe bald calm chant orange/duck pond quack feathers row wet/hat cone straw shade wide field/village small houses gossip elders quiet/basket woven carry back straw heavy/firecracker loud red string bang smoke/monsoon rain weeks flood wind season/chopsticks two wood pinch pair eat/incense smoke stick smell thin prayer/ancestor old family altar photo respect
arena|Esports arena|the arena|building|toxic
Player booth|Energy drink bar|Main stage|Server room|Caster desk|Fan zone
console computer sofa|fridge bottles stool|screen trophy spotlight|computer laser siren|mic screen camera|bench console balloon
Somebody has unplugged the finalists one second before the win.
loud screen young fast
controller buttons thumbs hold vibrate wireless/keyboard click keys light fast loud/headset ears microphone wear noise team/lag slow freeze angry internet delay/trophy lift gold winner shiny heavy/mouse click hand small pad wire/noob beginner bad new laugh carry/streamer camera chat donations bedroom famous/energydrink can wings sugar awake tall/screen big bright watch glass wall/boss final big hard health music/cheat hack banned unfair walls code/respawn again alive wait base die/pixel tiny square dot colour old/loot box chest random rare open/speedrun fast record glitch route clock/sponsor logo money shirt brand smile/teammate blame trust friend shout help/ragequit slam angry leave chair broken/meta strategy best patch everyone current
`;
/* Kinds of place. The random picker never plays two of the same kind close together. */
const GROUPS = {
  'City streets and cultures': 'lagos owambe ubahn berlin london tokyo carnival farmjp',
  'Home and parties': 'houseparty family villa hostel wedding club festival',
  'Shops, food and style': 'market restaurant bakery supermarket vineyard chocolate toy salon barber fashion spa',
  'Work and duty': 'hospital school office bank post news tv building garage lab embassy court',
  'Crime and danger': 'police fire prison mine casino arena',
  'Travel': 'train airport airplane hotel cruise yacht roadtrip harbour ski',
  'Nature': 'farm beach zoo jungle desert safari camp arctic aquarium volcano garden',
  'Shows and sport': 'stadium circus cinema theatre museum gallery library gym pool funfair',
  'Legend and history': 'castle pirate rome temple west dragon wizard',
  'Strange and spooky': 'space submarine haunted zombie timelab',
  'Seasonal': 'xmas newyear halloween'
};
const low = x => x.toLowerCase(), tidy = l => { const W = l.split('/').map(w => w.split(' ')), bad = W.flatMap(w => [low(w[0]), low(w[0]) + 's']); return Object.fromEntries(W.map(([k, ...h]) => [k, [...new Set(h)].filter(x => !bad.includes(low(x)))])); };
const LIST = RAW.trim().split('\n').reduce((a, l, i) => { if (i % 6 === 0) a.push([]); a[a.length - 1].push(l); return a; }, []).map(b => {
  const [id, name, place, ext, pal] = b[0].split('|');
  return { id, name, place, ext, pal, rooms: b[1].split('|'), props: b[2].split('|').map(x => x.split(' ')), crime: b[3], any: b[4].split(' '), group: Object.keys(GROUPS).find(g => GROUPS[g].split(' ').includes(id)), words: tidy(b[5]) };
});
return { LIST, GROUPS, get: id => LIST.find(t => t.id === id) || LIST[0] };
});

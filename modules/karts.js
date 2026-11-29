(()=>{ /* 🎨 ARTS & CULTURES (v268): a platform of its own on the same frame as Books, Cosmos and Science & Technology. Every form of
   art and craft people have made, in every culture: painting (techniques and twenty famous works, each with its date and museum),
   drawing and illustration, sculpture, architecture, photography, film and digital art, printmaking, ceramics and glass, textiles
   and fibre, crafts and folk art, calligraphy and lettering, the art of Africa, Asia, the Middle East, Europe, the Americas and
   Oceania, the movements in order of time, body art, fashion and beauty, the performing arts, colour and design basics, and the
   world's museums and open collections. THE PAINT & SOUND STUDIO: draw with a soft brush, pen, spray, glow or eraser, in a mirror or
   a kaleidoscope of 4 to 12 sides; every stroke plays a note of the chosen scale (higher on the canvas sings higher, left to right
   pans the sound), ▶ Replay redraws the picture stroke by stroke with its music, 💾 saves it to My library, 🖌 opens the full Easel
   and 🎛 opens the Music Studio to make a beat for it. THE ART GAMES (Color Mixer, Spot the Difference, Masterpiece Slide, Art
   Timeline, Culture Quest) open in the Games screen. THE MUSEUMS: one search box reaches fifteen museums' and archives' collections.
   Every card links its source; descriptions are ours. */
 const W=a=>'https://en.wikipedia.org/wiki/'+a, WP='Wikipedia';
 const w=(t,x,a)=>[t,x,WP,W(a)];
 const A={
 painting:[
  ['Techniques and media',[
   w('Oil paint','Pigment ground in a drying oil such as linseed. Refined in fifteenth-century Flanders by Jan van Eyck and others; it dries slowly, so colours can be blended and laid in thin glazes.','Oil_painting'),
   w('Tempera','Pigment mixed with egg yolk: the paint of medieval and early Renaissance panels, quick-drying and luminous.','Tempera'),
   w('Fresco','Pigment brushed into wet lime plaster so it becomes part of the wall, as on Michelangelo’s Sistine Chapel ceiling (1508–1512).','Fresco'),
   w('Watercolour','Transparent pigment in water and gum arabic; the white of the paper is the light.','Watercolor_painting'),
   w('Acrylic','Pigment in a plastic polymer that dries in minutes; artists’ acrylics spread in the 1950s and 60s.','Acrylic_paint'),
   w('Gouache','Opaque watercolour, flat and bright: the paint of posters, design and illustration.','Gouache'),
   w('Encaustic','Pigment in hot beeswax, as in the Fayum mummy portraits of Roman Egypt (1st–3rd century AD).','Encaustic_painting'),
   w('Ink wash','East Asian painting with brush and ink in many tones, from black to the palest grey.','Ink_wash_painting'),
   w('Murals','Paintings on walls, from ancient tombs to the Mexican muralists Rivera, Orozco and Siqueiros and today’s street murals.','Mural')]],
  ['Famous paintings',[
   w('Mona Lisa · c. 1503–1519','Leonardo da Vinci. The most visited painting in the world, in the Louvre, Paris; the soft blending is called sfumato.','Mona_Lisa'),
   w('The Birth of Venus · c. 1484–1486','Sandro Botticelli. Venus arrives on a shell; Uffizi Gallery, Florence.','The_Birth_of_Venus'),
   w('The Last Supper · c. 1495–1498','Leonardo da Vinci. A mural in Santa Maria delle Grazie, Milan.','The_Last_Supper_(Leonardo)'),
   w('The Garden of Earthly Delights · c. 1490–1510','Hieronymus Bosch. A dream-like triptych of paradise, pleasure and punishment; Prado, Madrid.','The_Garden_of_Earthly_Delights'),
   w('Along the River During the Qingming Festival · 12th century','Zhang Zeduan. A five-metre scroll of a Song dynasty city at festival time; Palace Museum, Beijing.','Along_the_River_During_the_Qingming_Festival'),
   w('The Night Watch · 1642','Rembrandt. A militia company bursts into light and shadow; Rijksmuseum, Amsterdam.','The_Night_Watch'),
   w('Las Meninas · 1656','Diego Velázquez. The painter paints himself painting the Spanish court; Prado, Madrid.','Las_Meninas'),
   w('Girl with a Pearl Earring · c. 1665','Johannes Vermeer. A glance over the shoulder; Mauritshuis, The Hague.','Girl_with_a_Pearl_Earring'),
   w('Liberty Leading the People · 1830','Eugène Delacroix. Liberty carries the flag over the barricades of Paris; Louvre.','Liberty_Leading_the_People'),
   w('A Sunday on La Grande Jatte · 1884–1886','Georges Seurat. Painted in tiny dots of pure colour (pointillism); Art Institute of Chicago.','A_Sunday_Afternoon_on_the_Island_of_La_Grande_Jatte'),
   w('The Starry Night · 1889','Vincent van Gogh. A swirling night sky over a village; Museum of Modern Art, New York.','The_Starry_Night'),
   w('The Scream · 1893','Edvard Munch. A figure on a bridge under a blood-red sky; several versions, Oslo.','The_Scream'),
   w('The Kiss · 1907–1908','Gustav Klimt. Two lovers wrapped in gold leaf; Belvedere, Vienna.','The_Kiss_(Klimt)'),
   w('Water Lilies · c. 1896–1926','Claude Monet. About 250 paintings of his pond at Giverny; the great panels are in the Orangerie, Paris.','Water_Lilies_(Monet_series)'),
   w('American Gothic · 1930','Grant Wood. A farmer and his daughter before their house; Art Institute of Chicago.','American_Gothic'),
   w('The Persistence of Memory · 1931','Salvador Dalí. Melting clocks in a dream landscape; Museum of Modern Art.','The_Persistence_of_Memory'),
   w('Guernica · 1937','Pablo Picasso. The bombing of a Basque town, in black, white and grey; Museo Reina Sofía, Madrid.','Guernica_(Picasso)'),
   w('The Two Fridas · 1939','Frida Kahlo. Two selves holding hands, hearts exposed; Museo de Arte Moderno, Mexico City.','The_Two_Fridas'),
   w('The Migration Series · 1940–1941','Jacob Lawrence. Sixty panels on the Great Migration of Black Americans north; shared by MoMA and the Phillips Collection.','Migration_Series'),
   w('Nighthawks · 1942','Edward Hopper. A late-night diner seen through glass; Art Institute of Chicago.','Nighthawks')]]],
 drawing:[
  ['Drawing and illustration',[
   w('Pencil and graphite','In 1795 Nicolas-Jacques Conté baked graphite with clay, making the modern pencil whose hardness can be set.','Pencil'),
   w('Charcoal','Burnt wood: one of the oldest drawing materials, used in cave art and still for bold, smudgy drawings.','Charcoal'),
   w('Pen, ink and hatching','Lines laid side by side (hatching) and across each other (cross-hatching) build up shadow.','Hatching'),
   w('Pastel','Sticks of almost pure pigment; Edgar Degas drew his dancers in pastel.','Pastel'),
   w('Silverpoint','A metal stylus on prepared paper leaves a fine grey line: a Renaissance favourite.','Silverpoint'),
   w('Linear perspective','Brunelleschi showed it around 1415 and Alberti wrote it down in 1435: lines that meet at a vanishing point make depth.','Perspective_(graphical)'),
   w('Figure and gesture drawing','Drawing people from life, catching movement in quick lines.','Figure_drawing'),
   w('Comics and manga','Stories told in panels; manga is Japan’s comics tradition, read right to left.','Manga'),
   w('Concept art','The drawings that design the worlds, creatures and costumes of films and games before they are built.','Concept_art'),
   w('Children’s book illustration','The Caldecott Medal has honoured the year’s best American picture book since 1938.','Caldecott_Medal')]]],
 sculpture:[
  ['How sculpture is made',[
   w('Carving','Taking away: stone, marble, wood or ivory cut down to the form inside.','Stone_carving'),
   w('Lost-wax casting','A wax model is coated in clay, the wax melted out and bronze poured in its place: in use for about 6,000 years.','Lost-wax_casting'),
   w('Relief','Figures raised from a flat background, like the Parthenon frieze.','Relief'),
   w('Assemblage and installation','Found objects put together, and whole rooms made into a work.','Assemblage_(art)'),
   w('Mobiles and kinetic sculpture','Sculpture that moves: Alexander Calder hung his first mobiles in the early 1930s.','Mobile_(sculpture)')]],
  ['Famous sculptures',[
   w('Venus of Willendorf · about 30,000 years old','A small limestone figure found in Austria in 1908; Natural History Museum, Vienna.','Venus_of_Willendorf'),
   w('Great Sphinx of Giza · c. 2500 BC','A lion with a king’s head carved from the bedrock of the Giza plateau.','Great_Sphinx_of_Giza'),
   w('Bust of Nefertiti · c. 1345 BC','The painted limestone portrait of an Egyptian queen; Neues Museum, Berlin.','Nefertiti_Bust'),
   w('Olmec colossal heads · c. 1200–900 BC','Seventeen giant basalt heads from Mexico’s Gulf Coast, the oldest civilization of Mesoamerica.','Olmec_colossal_heads'),
   w('Terracotta Army · c. 210 BC','Thousands of life-size clay soldiers buried with China’s first emperor near Xi’an.','Terracotta_Army'),
   w('Winged Victory of Samothrace · c. 190 BC','The goddess Nike lands on a ship’s prow; Louvre.','Winged_Victory_of_Samothrace'),
   w('Benin Bronzes · mostly 16th–19th century','Brass and bronze plaques and heads made for the royal palace of the Kingdom of Benin, in today’s Nigeria.','Benin_Bronzes'),
   w('Moai of Rapa Nui · c. 1250–1500','Nearly a thousand stone figures on Easter Island, carved by the Rapa Nui people.','Moai'),
   w('David · 1501–1504','Michelangelo. Seventeen feet of marble; Galleria dell’Accademia, Florence.','David_(Michelangelo)'),
   w('The Thinker · 1880 (enlarged 1904)','Auguste Rodin. A man lost in thought, first made for The Gates of Hell.','The_Thinker'),
   w('Statue of Liberty · 1886','Frédéric Auguste Bartholdi, with Gustave Eiffel’s iron frame; New York Harbor.','Statue_of_Liberty'),
   w('Bird in Space · 1923','Constantin Brâncuși. Not a bird but the idea of flight, in polished bronze.','Bird_in_Space'),
   w('Cloud Gate · 2006','Anish Kapoor. “The Bean”, a mirror of stainless steel in Chicago.','Cloud_Gate')]]],
 arch:[
  ['Architecture',[
   w('Stonehenge · c. 3000–1500 BC','A ring of standing stones on Salisbury Plain, aligned with the solstice sun.','Stonehenge'),
   w('Great Pyramid of Giza · c. 2560 BC','The tallest building in the world for nearly 4,000 years.','Great_Pyramid_of_Giza'),
   w('Parthenon · 447–432 BC','The temple of Athena on the Acropolis of Athens.','Parthenon'),
   w('Pantheon · c. 113–125 AD','Rome’s temple to all the gods: its concrete dome is still the largest unreinforced one in the world.','Pantheon,_Rome'),
   w('Hagia Sophia · 537','Justinian’s great domed church in Constantinople, later a mosque, in Istanbul.','Hagia_Sophia'),
   w('Angkor Wat · early 12th century','The largest religious monument on Earth, in Cambodia.','Angkor_Wat'),
   w('Chartres Cathedral · 1194–1220','Gothic stone and stained glass in France.','Chartres_Cathedral'),
   w('Forbidden City · 1406–1420','The Ming and Qing emperors’ palace in Beijing.','Forbidden_City'),
   w('Machu Picchu · c. 1450','An Inca estate high in the Andes of Peru, its stones fitted without mortar.','Machu_Picchu'),
   w('Taj Mahal · 1632–1653','Shah Jahan’s white marble tomb for Mumtaz Mahal in Agra, India.','Taj_Mahal'),
   w('Great Mosque of Djenné · rebuilt 1907','The largest mud-brick building in the world, in Mali, re-plastered by the whole town each year.','Great_Mosque_of_Djenné'),
   w('Fallingwater · 1936–1939','Frank Lloyd Wright. A house built over a waterfall in Pennsylvania.','Fallingwater'),
   w('Sydney Opera House · 1973','Jørn Utzon’s sails over Sydney Harbour.','Sydney_Opera_House'),
   w('Guggenheim Museum Bilbao · 1997','Frank Gehry’s curves of titanium in Spain.','Guggenheim_Museum_Bilbao'),
   w('Burj Khalifa · 2010','In Dubai, the tallest building in the world at 828 metres.','Burj_Khalifa')]]],
 photo:[
  ['Photography, film and digital art',[
   w('Camera obscura','A dark room with a pinhole throws an upside-down picture of the outside on the wall; Ibn al-Haytham explained it around 1021.','Camera_obscura'),
   w('The first photograph · c. 1826–1827','Nicéphore Niépce’s View from the Window at Le Gras, an exposure of hours.','View_from_the_Window_at_Le_Gras'),
   w('Daguerreotype · 1839','The first public photographic process, on a silvered copper plate.','Daguerreotype'),
   w('Migrant Mother · 1936','Dorothea Lange’s photograph of the Great Depression.','Migrant_Mother'),
   w('Ansel Adams','Black-and-white landscapes of the American West and the Zone System of exposure.','Ansel_Adams'),
   w('Gordon Parks','Photographer, filmmaker and writer of Black American life, from his 1942 American Gothic portrait on.','Gordon_Parks'),
   w('Animation','Drawings or models brought to life one frame at a time.','Animation'),
   w('Video art','Nam June Paik made television itself an art material.','Nam_June_Paik'),
   w('Generative and AI art','Art made by rules, code or AI models: new tools that raise questions of authorship and of the work they learn from.','Generative_art')]]],
 print:[
  ['Printmaking',[
   w('Woodcut','The oldest printmaking: the Diamond Sutra (868 AD) is the oldest dated printed book.','Diamond_Sutra'),
   w('Ukiyo-e and The Great Wave · c. 1831','Katsushika Hokusai’s woodblock print, the most famous Japanese image in the world.','The_Great_Wave_off_Kanagawa'),
   w('Engraving · Melencolia I, 1514','Albrecht Dürer cut his lines into copper.','Melencolia_I'),
   w('Etching','Lines drawn through wax and bitten into metal by acid; Rembrandt was its master.','Etching'),
   w('Lithography · 1796','Alois Senefelder printed from stone with grease and water.','Lithography'),
   w('Screen printing · Marilyn Diptych, 1962','Andy Warhol printed fame fifty times.','Marilyn_Diptych'),
   w('Linocut','Cut into linoleum: bold, simple and easy to start.','Linocut')]]],
 ceramics:[
  ['Ceramics and glass',[
   w('Jōmon pottery','From Japan, among the oldest pottery in the world, from about 14,000 BC.','Jōmon_pottery'),
   w('Ancient Greek vases','Black-figure and red-figure painting on vases for wine, water and oil.','Pottery_of_ancient_Greece'),
   w('Chinese porcelain','White, hard and translucent; blue-and-white ware from Jingdezhen spread across the world from the 1300s.','Chinese_ceramics'),
   w('Korean celadon','The jade-green glazes of the Goryeo dynasty (918–1392).','Goryeo_ware'),
   w('Raku','Hand-shaped Japanese tea bowls from the 1500s, pulled from the kiln red-hot.','Raku_ware'),
   w('Maria Martinez','The San Ildefonso Pueblo potter whose black-on-black ware revived a tradition.','Maria_Martinez'),
   w('Stained glass · Sainte-Chapelle, 1248','Walls of coloured light in Paris.','Sainte-Chapelle'),
   w('Glassblowing','Invented around the 1st century BC on the eastern Mediterranean coast; Murano, near Venice, has blown glass since 1291.','Glassblowing')]]],
 textiles:[
  ['Textiles and fibre arts',[
   w('Silk','Woven in China for more than 5,000 years and traded west along the Silk Road.','Silk'),
   w('Kente','Strips of bright silk and cotton woven by the Asante and Ewe peoples of Ghana, each pattern with a meaning.','Kente_cloth'),
   w('Navajo weaving','Wool blankets and rugs woven on upright looms in the American Southwest.','Navajo_weaving'),
   w('Persian carpets','Hand-knotted pile; the Pazyryk carpet, about 2,400 years old, is the oldest known.','Pazyryk_carpet'),
   w('Batik','Wax-resist dyeing from Indonesia, on UNESCO’s list of humanity’s heritage since 2009.','Batik'),
   w('Bayeux Tapestry · c. 1070s','Seventy metres of embroidery telling the Norman Conquest of England.','Bayeux_Tapestry'),
   w('Quilts of Gee’s Bend','Bold quilts made by generations of Black women in Alabama.','Quilts_of_Gee%27s_Bend'),
   w('Ikat','Threads tie-dyed before weaving, from Indonesia to Central Asia and Latin America.','Ikat'),
   w('Shibori','Japanese folding, twisting and binding before dyeing in indigo.','Shibori'),
   w('Mola','Layered and cut cloth panels of the Guna women of Panama.','Mola_(art_form)'),
   w('Embroidery','Pictures and patterns stitched in thread, in every culture.','Embroidery')]]],
 crafts:[
  ['Crafts and folk art',[
   w('Basketry','Weaving grass, reed and bark into vessels: older than pottery.','Basket_weaving'),
   w('Woodworking and carving','Furniture, boxes, spoons and sculpture from wood.','Woodworking'),
   w('Jewellery and metalsmithing','Gold, silver, copper and beads worked into things to wear.','Jewellery'),
   w('Beadwork','From Maasai collars to Lakota quillwork and beadwork.','Beadwork'),
   w('Mosaic','Pictures in small pieces of stone and glass, like the Byzantine mosaics of Ravenna.','Mosaic'),
   w('Origami','Folding a single sheet of paper into a crane or a dragon.','Origami'),
   w('Chinese paper cutting','Red paper cut into scenes for festivals; UNESCO heritage since 2009.','Chinese_paper_cutting'),
   w('Alebrijes','Brightly painted fantasy creatures first made by Pedro Linares in Mexico City in the 1930s.','Alebrije'),
   w('Matryoshka dolls · 1890','Russian nesting dolls, one inside another.','Matryoshka_doll'),
   w('Pysanky','Ukrainian eggs decorated with wax and dye.','Pysanka'),
   w('Delftware','Dutch blue-and-white tin-glazed pottery from the 1600s.','Delftware'),
   w('Leatherwork','Tooling, stamping and stitching leather.','Leather_crafting')]]],
 callig:[
  ['Calligraphy and lettering',[
   w('Chinese calligraphy','Writing as art; Wang Xizhi (303–361) is honoured as its sage.','Chinese_calligraphy'),
   w('Arabic calligraphy','Kufic, Naskh and other scripts that decorate mosques, books and tiles.','Arabic_calligraphy'),
   w('Japanese shodō','The way of the brush, in ink on paper.','Japanese_calligraphy'),
   w('Book of Kells · c. 800','Illuminated Gospels from Ireland; Trinity College Dublin.','Book_of_Kells'),
   w('The printing press · c. 1440','Johannes Gutenberg’s movable type made books, and type design, for everyone.','Printing_press'),
   w('Graffiti and lettering','Letters as a street art, from 1970s New York to every city.','Graffiti')]]],
 world:[
  ['Africa',[
   w('Rock art of Tassili n’Ajjer','Thousands of paintings and engravings in the Sahara of Algeria, made over millennia.','Tassili_n%27Ajjer'),
   w('Art of ancient Egypt','Tomb paintings, sculpture and hieroglyphs, from about 3100 BC.','Art_of_ancient_Egypt'),
   w('Nok terracottas','Clay heads and figures from central Nigeria, mostly c. 900 BC–1 AD.','Nok_culture'),
   w('Ife heads','Naturalistic brass and terracotta portraits of the Yoruba city of Ife, 12th–15th century.','Ife_Head'),
   w('Bògòlanfini (mud cloth)','Cotton painted with fermented mud in Mali.','Bogolanfini'),
   w('Esther Mahlangu and Ndebele painting','Bold geometric house painting of the Ndebele of South Africa, carried around the world.','Esther_Mahlangu'),
   w('Ethiopian art','Painted church walls, icons and illuminated manuscripts.','Ethiopian_art')]],
  ['Asia',[
   w('Ajanta Caves · 2nd century BC–6th century AD','Buddhist cave paintings and sculpture in India.','Ajanta_Caves'),
   w('Shan shui','Chinese “mountain-water” landscape painting in ink.','Shan_shui'),
   w('Mughal painting','Detailed miniatures of court life in India, 16th–19th century.','Mughal_painting'),
   w('Thangka','Tibetan Buddhist scroll paintings on cloth.','Thangka'),
   w('Borobudur · 9th century','The world’s largest Buddhist temple, in Java, with 2,672 relief panels.','Borobudur'),
   w('Japanese gardens','Stone, water, moss and raked gravel arranged as art.','Japanese_garden')]],
  ['Middle East and the Islamic world',[
   w('Ishtar Gate · c. 575 BC','Blue glazed-brick gate of Babylon with lions and dragons; Pergamon Museum, Berlin.','Ishtar_Gate'),
   w('Islamic geometric patterns','Stars and polygons repeating without end, on walls, ceilings and books.','Islamic_geometric_patterns'),
   w('Persian miniatures','Jewel-coloured book paintings of poetry and history.','Persian_miniature'),
   w('Alhambra · 13th–14th century','The Nasrid palaces of Granada, carved in plaster, tile and wood.','Alhambra'),
   w('İznik tiles','Ottoman pottery and tiles of the 1500s in cobalt, turquoise and tomato red.','İznik_pottery')]],
  ['Europe',[
   w('Chauvet Cave','Lions, horses and rhinos painted more than 30,000 years ago in France.','Chauvet_Cave'),
   w('Lascaux · about 17,000 years ago','Painted bulls, horses and deer in a French cave.','Lascaux'),
   w('Ancient Greek art','Sculpture, vases and temples that set ideals for centuries.','Ancient_Greek_art'),
   w('Celtic art','Spirals and knotwork in metal, stone and books.','Celtic_art'),
   w('Viking art','Carved ships, runestones and animal ornament.','Viking_art'),
   w('Icons','Sacred images of Orthodox Christianity, painted on wood.','Icon')]],
  ['The Americas',[
   w('Nazca Lines · c. 500 BC–500 AD','Giant figures drawn in the Peruvian desert, best seen from the air.','Nazca_Lines'),
   w('Paracas textiles','Embroidered mantles from Peru’s south coast, over 2,000 years old.','Paracas_culture'),
   w('Bonampak murals · c. 790 AD','Maya wall paintings of a royal court in Chiapas, Mexico.','Bonampak'),
   w('Aztec Sun Stone','A great carved basalt disc, early 1500s; Museo Nacional de Antropología, Mexico City.','Aztec_calendar_stone'),
   w('Totem poles','Carved cedar poles of the Northwest Coast peoples telling family histories.','Totem_pole'),
   w('Ledger art','Plains peoples’ drawings on ledger-book paper from the 1860s on.','Ledger_art'),
   w('Mexican muralism','Rivera, Orozco and Siqueiros painted Mexico’s history on public walls from the 1920s.','Mexican_muralism')]],
  ['Oceania',[
   w('Aboriginal Australian art','Among the oldest continuous art traditions on Earth; the Papunya Tula dot-painting movement began in 1971.','Papunya_Tula'),
   w('Māori carving','Whakairo: carved meeting houses, canoes and treasures of Aotearoa New Zealand.','Māori_carving'),
   w('Tapa cloth','Bark cloth beaten and painted across Polynesia.','Tapa_cloth'),
   w('Oceanic art','Masks, carvings and canoes of the Pacific islands.','Oceanic_art')]]],
 movements:[
  ['Movements, oldest to newest',[
   w('Prehistoric art · from c. 40,000 years ago','Cave paintings, carved figures and hand stencils.','Prehistoric_art'),
   w('Ancient Egyptian art · c. 3100–30 BC','Order, symbols and eternity.','Art_of_ancient_Egypt'),
   w('Classical Greek art · c. 480–323 BC','The idealized human body in balance.','Ancient_Greek_art'),
   w('Roman art · c. 500 BC–400 AD','Portraits, mosaics and wall painting.','Roman_art'),
   w('Byzantine art · 330–1453','Gold mosaics and icons.','Byzantine_art'),
   w('Islamic art · from the 7th century','Calligraphy, geometry and pattern.','Islamic_art'),
   w('Romanesque · c. 1000–1200','Round arches, thick walls, carved church doors.','Romanesque_art'),
   w('Gothic · c. 1140–1500','Pointed arches, flying buttresses and stained glass.','Gothic_art'),
   w('Renaissance · c. 1400–1600','Perspective, anatomy and the classical revived.','Renaissance_art'),
   w('Mannerism · c. 1520–1600','Long figures and strange space after the High Renaissance.','Mannerism'),
   w('Baroque · c. 1600–1750','Drama, motion and strong light.','Baroque'),
   w('Rococo · c. 1730–1770','Pastel, playful and ornate.','Rococo'),
   w('Neoclassicism · c. 1760–1830','Calm order inspired by Greece and Rome.','Neoclassicism'),
   w('Romanticism · c. 1800–1850','Feeling, nature and the sublime.','Romanticism'),
   w('Realism · c. 1840–1880','Ordinary life painted as it is.','Realism_(art_movement)'),
   w('Impressionism · first shown 1874','Light, colour and the passing moment.','Impressionism'),
   w('Post-Impressionism · c. 1886–1905','Van Gogh, Cézanne, Gauguin and Seurat, each their own way.','Post-Impressionism'),
   w('Art Nouveau · c. 1890–1910','Curving lines from plants and flowers.','Art_Nouveau'),
   w('Fauvism · 1905','“Wild beasts”: Matisse’s colour set free.','Fauvism'),
   w('Expressionism · c. 1905–1925','The world distorted by feeling.','Expressionism'),
   w('Cubism · c. 1907–1914','Picasso and Braque show many sides at once.','Cubism'),
   w('Futurism · 1909','Speed, machines and the city.','Futurism'),
   w('Dada · 1916','Anti-art born in Zurich during World War I.','Dada'),
   w('Bauhaus · 1919–1933','A German school that joined art, craft and industry.','Bauhaus'),
   w('Harlem Renaissance · 1920s–1930s','Black American art, music and writing flourish in New York.','Harlem_Renaissance'),
   w('Surrealism · 1924','Dreams and the unconscious, after André Breton’s manifesto.','Surrealism'),
   w('Art Deco · 1920s–1930s','Sleek geometry, from skyscrapers to jewellery.','Art_Deco'),
   w('Abstract Expressionism · 1940s–1950s','Pollock’s drips and Rothko’s fields of colour.','Abstract_expressionism'),
   w('Pop Art · mid-1950s–1960s','Soup cans, comics and celebrities.','Pop_art'),
   w('Minimalism · 1960s','Simple forms, nothing extra.','Minimalism'),
   w('Conceptual art · 1960s–','The idea is the work.','Conceptual_art'),
   w('Street art · 1970s–','Graffiti, murals and paste-ups in public space.','Street_art'),
   w('Contemporary art · today','Every medium, every voice, worldwide.','Contemporary_art')]]],
 body:[
  ['Body art, fashion and beauty',[
   w('Henna (mehndi)','Plant dye painted on hands and feet for weddings and festivals in South Asia, the Middle East and North Africa.','Mehndi'),
   w('Tattoo','The word comes from the Polynesian tatau; tattooing is thousands of years old worldwide.','Tattoo'),
   w('Makeup and cosmetics','From ancient Egyptian kohl to today’s makeup artists.','Cosmetics'),
   w('Braids and cornrows','African braiding traditions, centuries old, as art and identity.','Cornrows'),
   w('Nail art','Painted and decorated nails as a miniature art.','Nail_art'),
   w('Haute couture','Made-to-measure fashion; Charles Frederick Worth opened his Paris house in 1858.','Haute_couture'),
   w('Costume design','Clothes that tell a story on stage and screen.','Costume_design'),
   w('Kimono','Japan’s T-shaped robe, dyed, woven and painted.','Kimono')]]],
 perform:[
  ['Performing and living arts',[
   w('Dance','Movement to rhythm in every culture: try 💃 Dance Karaoke in this app.','Dance'),
   w('Theatre','Stories acted live, from Greek tragedy to Broadway.','Theatre'),
   w('Opera','Drama sung with orchestra, born in Italy around 1600; Monteverdi’s L’Orfeo, 1607.','Opera'),
   w('Kabuki','Japanese theatre of bold makeup and costume, from 1603.','Kabuki'),
   w('Wayang kulit','Indonesian shadow puppets of leather; UNESCO heritage since 2003.','Wayang_kulit'),
   w('Masks','From Venice’s carnival to West African and Noh masks.','Mask'),
   w('Griots','West African storytellers, singers and historians.','Griot'),
   w('Circus','Acrobats, clowns and daring acts.','Circus')]]],
 design:[
  ['Colour and design basics',[
   w('The colour wheel','Isaac Newton bent the spectrum into a circle in Opticks (1704).','Color_wheel'),
   w('Primary colours','Red, yellow and blue for painters’ mixing; red, green and blue for light; cyan, magenta, yellow and black for print.','Primary_color'),
   w('Complementary colours','Opposites on the wheel, like blue and orange, make each other stronger.','Complementary_colors'),
   w('Value and chiaroscuro','Light against dark; Caravaggio made it dramatic.','Chiaroscuro'),
   w('The elements of art','Line, shape, form, space, texture, value and colour.','Elements_of_art'),
   w('Composition','Balance, contrast, emphasis, movement, pattern, rhythm and unity.','Composition_(visual_arts)'),
   w('Rule of thirds','Put the subject where lines dividing the picture into thirds cross.','Rule_of_thirds'),
   w('Negative space','The space around the subject is a shape too.','Negative_space'),
   w('The golden ratio','About 1.618; its use in art is often claimed and much debated.','Golden_ratio'),
   w('Typography','The design of letters and how they sit on a page.','Typography')]]],
 museums:[
  ['Museums and open collections',[
   ['The Metropolitan Museum of Art','New York. Open Access since 2017: hundreds of thousands of public-domain images free for anyone to use.','The Met collection','https://www.metmuseum.org/art/collection'],
   ['Art Institute of Chicago','Open-access images of public-domain works and a public collection search.','AIC collection','https://www.artic.edu/collection'],
   ['Smithsonian Open Access','Since 2020, millions of images and records free to reuse.','Smithsonian Open Access','https://www.si.edu/openaccess'],
   ['Rijksmuseum','Amsterdam. Rembrandt, Vermeer and hundreds of thousands of works to view and download.','Rijksmuseum','https://www.rijksmuseum.nl/en'],
   ['National Gallery of Art','Washington. Open-access images of its public-domain works.','NGA','https://www.nga.gov/'],
   ['Cleveland Museum of Art','Open Access since 2019.','CMA Open Access','https://www.clevelandart.org/open-access'],
   ['The Louvre','Paris. Its collections database put more than 480,000 works online in 2021.','Louvre collections','https://collections.louvre.fr/en/'],
   ['British Museum','London. Millions of objects in its collection online.','British Museum collection','https://www.britishmuseum.org/collection'],
   ['Museo del Prado','Madrid. Velázquez, Goya and Bosch.','Prado collection','https://www.museodelprado.es/en/the-collection'],
   ['Uffizi Galleries','Florence. Botticelli, Leonardo and the Renaissance.','Uffizi','https://www.uffizi.it/en'],
   ['The Palace Museum','Beijing. The Forbidden City and its treasures.','Palace Museum','https://en.dpm.org.cn/'],
   ['Tokyo National Museum · ColBase','Japan’s national museums’ collections online.','ColBase','https://colbase.nich.go.jp/?locale=en'],
   ['National Museum of African American History and Culture','Washington. Its collection online.','NMAAHC','https://nmaahc.si.edu/explore/collection'],
   ['National Museum of the American Indian','Smithsonian collections of Native peoples of the Americas.','NMAI','https://americanindian.si.edu/collections'],
   ['Museo Nacional de Antropología','Mexico City. The Aztec Sun Stone and the ancient Americas.','MNA','https://www.mna.inah.gob.mx/'],
   ['Te Papa Tongarewa','New Zealand’s national museum, with its collections online.','Te Papa collections','https://collections.tepapa.govt.nz/'],
   ['Museum of Modern Art','New York. Modern and contemporary art.','MoMA collection','https://www.moma.org/collection/'],
   ['Tate','London. British and modern art.','Tate art','https://www.tate.org.uk/art'],
   ['Google Arts & Culture','Thousands of museums in one place, with zoomable masterpieces.','Google Arts & Culture','https://artsandculture.google.com/'],
   ['Wikimedia Commons','Over 100 million free images, artworks among them.','Wikimedia Commons','https://commons.wikimedia.org/'],
   ['Smarthistory','Free art history from hundreds of scholars, in videos and essays.','Smarthistory','https://smarthistory.org/']]]]};
 const $=id=>document.getElementById(id); const say=m=>{ try{ toast(m); }catch(_){ } };
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const getLS=(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(_){ return d; } }, putLS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(_){ } };
 const enc=encodeURIComponent, rnd=n=>Math.floor(Math.random()*n), shuf=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=rnd(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; };
 /* ================= the Paint & Sound studio ================= */
 const SW=['#ffffff','#111111','#ff1744','#ff9100','#ffea00','#00e676','#00b0ff','#2962ff','#d500f9','#ff4081','#8d6e63','#ffd1a1'];
 const BGS={midnight:'#0b0d2a',paper:'#f6efe0',black:'#000000',white:'#ffffff',sky:'#bfe3ff'};
 const SCALES={penta:[0,2,4,7,9],major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],blues:[0,3,5,6,7,10],in:[0,1,5,7,8]};
 const WAVE={soft:'sine',pen:'triangle',spray:'square',glow:'sawtooth',eraser:'sine'};
 const S={tool:'soft',size:12,color:'#ffea00',sym:1,bg:'midnight',sound:true,scale:'penta',strokes:[],cur:null};
 let AC=null; function ac(){ try{ if(!AC){ const A=window.AudioContext||window.webkitAudioContext; AC=new A(); } if(AC.state==='suspended') AC.resume(); }catch(_){ AC=null; } return AC; }
 let lastNote=0; function note(x,y,speed,tool){ if(!S.sound) return; const now=performance.now(); if(now-lastNote<85) return; lastNote=now; const a=ac(); if(!a) return;
  const sc=SCALES[S.scale]||SCALES.penta, steps=sc.length*2, k=Math.max(0,Math.min(steps-1,Math.floor((1-y)*steps))), semi=sc[k%sc.length]+12*Math.floor(k/sc.length); const f=220*Math.pow(2,semi/12);
  try{ const t=a.currentTime, o=a.createOscillator(), g=a.createGain(); o.type=WAVE[tool]||'sine'; o.frequency.value=f; const v=Math.min(.09,.03+speed*.05)*(tool==='spray'||tool==='glow'?.45:1); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.012); g.gain.exponentialRampToValueAtTime(.0001,t+.32);
   let out=g; if(a.createStereoPanner){ const p=a.createStereoPanner(); p.pan.value=Math.max(-1,Math.min(1,x*2-1)); g.connect(p); out=p; } o.connect(g); out.connect(a.destination); o.start(t); o.stop(t+.35); }catch(_){ } }
 function xforms(n){ const T=[]; if(n===1) return [[1,0,0]]; if(n===2) return [[1,0,0],[-1,0,0]]; for(let i=0;i<n;i++){ T.push([1,i*2*Math.PI/n]); T.push([-1,i*2*Math.PI/n]); } return T.map(([m,a])=>[m,a,1]); }
 function seg(g,W,H,st,p0,p1){ const T=xforms(st.sym); const cx=W/2, cy=H/2; T.forEach(([m,a])=>{ const tp=p=>{ let x=(p[0]*W-cx)*m, y=p[1]*H-cy; const c=Math.cos(a||0), s=Math.sin(a||0); return [cx+x*c-y*s, cy+x*s+y*c]; }; const A=tp(p0), B=tp(p1);
  const sz=st.size*(W/900+.35);
  if(st.tool==='spray'){ g.fillStyle=st.color; for(let i=0;i<Math.max(6,sz*1.2);i++){ const r=Math.random()*sz*1.6, an=Math.random()*6.283; g.globalAlpha=.55; g.fillRect(B[0]+Math.cos(an)*r,B[1]+Math.sin(an)*r,1.6,1.6); } g.globalAlpha=1; return; }
  g.save(); g.lineCap='round'; g.lineJoin='round'; g.strokeStyle=st.tool==='eraser'?BGS[S.bg]:st.color; g.lineWidth=st.tool==='pen'?Math.max(1,sz*.35):sz; if(st.tool==='soft'){ g.globalAlpha=.75; } if(st.tool==='glow'){ g.shadowColor=st.color; g.shadowBlur=sz*1.4; g.globalCompositeOperation='lighter'; }
  g.beginPath(); g.moveTo(A[0],A[1]); g.lineTo(B[0],B[1]); g.stroke(); g.restore(); }); }
 function cvs(){ return document.querySelector('#kArts .arCv'); }
 function redraw(upto){ const c=cvs(); if(!c) return; const g=c.getContext('2d'), W=c.width, H=c.height; g.globalCompositeOperation='source-over'; g.fillStyle=BGS[S.bg]; g.fillRect(0,0,W,H);
  S.strokes.forEach((st,si)=>{ if(upto!=null&&si>upto[0]) return; const n=upto!=null&&si===upto[0]?upto[1]:st.pts.length; for(let i=1;i<n;i++) seg(g,W,H,st,st.pts[i-1],st.pts[i]); if(n===1&&st.tool!=='spray') seg(g,W,H,st,st.pts[0],[st.pts[0][0]+.0005,st.pts[0][1]]); }); }
 function sizeCv(){ const c=cvs(); if(!c) return; const r=c.getBoundingClientRect(), d=Math.min(devicePixelRatio||1,2); const w=Math.round(r.width*d), h=Math.round(r.height*d); if(w&&h&&(c.width!==w||c.height!==h)){ c.width=w; c.height=h; redraw(); } }
 let replayT=0;
 function replay(){ clearTimeout(replayT); const tot=S.strokes.reduce((s,x)=>s+x.pts.length,0); if(!tot) return say('Paint something first.'); let si=0, pi=1; const per=Math.max(4,Math.min(40,7000/tot));
  const step=()=>{ if(!cvs()) return; if(si>=S.strokes.length){ redraw(); return; } const st=S.strokes[si]; redraw([si,pi]); const p=st.pts[pi-1]; if(p) note(p[0],p[1],.6,st.tool); pi++; if(pi>st.pts.length){ si++; pi=1; } replayT=setTimeout(step,per); }; step(); }
 function studioHTML(){ return '<div class="pPanel arStudio"><b class="arH">🎨 Paint & Sound studio</b> <span class="pNote">Every stroke is a note: high on the canvas sings high, left to right pans the sound. Turn on mirror or kaleidoscope for mandalas.</span>'+
  '<div class="arTools"><label>Brush<select class="arTool" data-die="no"><option value="soft">🖌 Soft brush</option><option value="pen">✒️ Pen</option><option value="spray">💨 Spray</option><option value="glow">✨ Glow</option><option value="eraser">🧽 Eraser</option></select></label>'+
  '<label>Size<input type="range" class="arSize" data-die="no" min="1" max="60" value="'+S.size+'"></label>'+
  '<label>Mirror<select class="arSym" data-die="no"><option value="1">Off</option><option value="2">Mirror ↔</option><option value="4">Kaleidoscope 4</option><option value="6">Kaleidoscope 6</option><option value="8">Kaleidoscope 8</option><option value="12">Kaleidoscope 12</option></select></label>'+
  '<label>Canvas<select class="arBg" data-die="no"><option value="midnight">Midnight</option><option value="paper">Paper</option><option value="black">Black</option><option value="white">White</option><option value="sky">Sky</option></select></label>'+
  '<label>Notes<select class="arScale" data-die="no"><option value="penta">Pentatonic</option><option value="major">Major</option><option value="minor">Minor</option><option value="blues">Blues</option><option value="in">Japanese In</option></select></label></div>'+
  '<div class="arSw">'+SW.map(c=>'<button type="button" class="arC'+(c===S.color?' on':'')+'" data-c="'+c+'" style="background:'+c+'" aria-label="Colour '+c+'"></button>').join('')+'<label class="arPick">🎨<input type="color" class="arColor" value="'+S.color+'" aria-label="Any colour"></label></div>'+
  '<canvas class="arCv" aria-label="Painting canvas: draw with your finger, pen or mouse"></canvas>'+
  '<div class="pRow arBtns"><button type="button" class="arSound" data-noul>'+(S.sound?'🎵 Sound paint: on':'🔇 Sound paint: off')+'</button><button type="button" class="arUndo" data-noul>↶ Undo</button><button type="button" class="arClear" data-noul>🗑 Clear</button><button type="button" class="arReplay" data-noul>▶ Replay with sound</button><button type="button" class="arSave" data-noul>💾 Save to My library</button><button type="button" class="arEasel" data-noul>🖌 The full Easel</button><button type="button" class="arBeat" data-noul>🎛 Make a beat for it</button></div></div>'; }
 function wireStudio(root){ const c=root.querySelector('.arCv'); if(!c) return; const q=s=>root.querySelector(s);
  q('.arTool').value=S.tool; q('.arSym').value=String(S.sym); q('.arBg').value=S.bg; q('.arScale').value=S.scale;
  q('.arTool').onchange=e=>{ S.tool=e.target.value; }; q('.arSize').oninput=e=>{ S.size=+e.target.value; }; q('.arSym').onchange=e=>{ S.sym=+e.target.value; }; q('.arBg').onchange=e=>{ S.bg=e.target.value; redraw(); }; q('.arScale').onchange=e=>{ S.scale=e.target.value; note(.5,.3,.6,S.tool); };
  root.querySelectorAll('.arC').forEach(b=>{ b.style.setProperty('background',b.dataset.c,'important'); b.style.setProperty('min-width','32px','important'); b.style.setProperty('padding','0','important'); });
  root.querySelectorAll('.arC').forEach(b=>b.onclick=()=>{ S.color=b.dataset.c; root.querySelectorAll('.arC').forEach(x=>x.classList.toggle('on',x===b)); q('.arColor').value=S.color; if(S.tool==='eraser'){ S.tool='soft'; q('.arTool').value='soft'; } });
  q('.arColor').oninput=e=>{ S.color=e.target.value; root.querySelectorAll('.arC').forEach(x=>x.classList.remove('on')); };
  q('.arSound').onclick=e=>{ S.sound=!S.sound; e.target.textContent=S.sound?'🎵 Sound paint: on':'🔇 Sound paint: off'; if(S.sound) note(.5,.4,.6,'soft'); };
  q('.arUndo').onclick=()=>{ clearTimeout(replayT); S.strokes.pop(); redraw(); };
  q('.arClear').onclick=e=>{ if(e.target.dataset.arm!=='1'){ e.target.dataset.arm='1'; e.target.textContent='🗑 Tap again to clear'; setTimeout(()=>{ e.target.dataset.arm=''; e.target.textContent='🗑 Clear'; },2500); return; } clearTimeout(replayT); S.strokes=[]; redraw(); e.target.dataset.arm=''; e.target.textContent='🗑 Clear'; };
  q('.arReplay').onclick=replay;
  q('.arSave').onclick=()=>{ try{ c.toBlob(b=>{ if(!b) return say('This picture could not be made into a file here.'); try{ KLIB.save({kind:'image',name:'Arts studio · '+new Date().toLocaleString(),blob:b}); say('💾 Saved to My library: post it from your page.'); }catch(_){ say('My library is still loading.'); } },'image/png'); }catch(_){ say('This picture could not be made into a file here.'); } };
  q('.arEasel').onclick=()=>{ P.close(); setTimeout(()=>{ try{ KEASEL.open(); }catch(_){ } },60); };
  q('.arBeat').onclick=()=>{ P.close(); setTimeout(()=>{ try{ PADSTUDIO.open(); }catch(_){ try{ KRAIL.goTo('pad'); }catch(__){ } } },60); say('🎛 The Music Studio: make the beat for your painting.'); };
  let drawing=false, last=null, lastT=0;
  const pt=e=>{ const r=c.getBoundingClientRect(); return [Math.max(0,Math.min(1,(e.clientX-r.left)/(r.width||1))),Math.max(0,Math.min(1,(e.clientY-r.top)/(r.height||1)))]; };
  c.addEventListener('pointerdown',e=>{ if(e.button>0) return; e.preventDefault(); ac(); clearTimeout(replayT); try{ c.setPointerCapture(e.pointerId); }catch(_){ } drawing=true; const p=pt(e); S.cur={tool:S.tool,size:S.size,color:S.color,sym:S.sym,pts:[p]}; S.strokes.push(S.cur); last=p; lastT=performance.now(); const g=c.getContext('2d'); seg(g,c.width,c.height,S.cur,p,[p[0]+.0005,p[1]]); note(p[0],p[1],.5,S.tool); });
  c.addEventListener('pointermove',e=>{ if(!drawing) return; e.preventDefault(); const p=pt(e); const now=performance.now(); const d=Math.hypot(p[0]-last[0],p[1]-last[1]); if(d<.002) return; S.cur.pts.push(p); const g=c.getContext('2d'); seg(g,c.width,c.height,S.cur,last,p); note(p[0],p[1],Math.min(1,d/((now-lastT)/1000+.001)/2),S.tool); last=p; lastT=now; });
  const end=()=>{ drawing=false; if(S.strokes.length>400) S.strokes.shift(); };
  c.addEventListener('pointerup',end); c.addEventListener('pointercancel',end);
  requestAnimationFrame(()=>{ sizeCv(); redraw(); }); }
 addEventListener('resize',()=>{ if($('kArts')&&!$('kArts').hidden) sizeCv(); });
 /* ================= the world's museums, searched at once ================= */
 const MUS=[['The Met','https://www.metmuseum.org/art/collection/search?q=%s'],['Art Institute of Chicago','https://www.artic.edu/collection?q=%s'],['Smithsonian','https://collections.si.edu/search/results.htm?q=%s'],['British Museum','https://www.britishmuseum.org/collection/search?keyword=%s'],['Rijksmuseum','https://www.rijksmuseum.nl/en/search?q=%s'],['Cleveland Museum of Art','https://www.clevelandart.org/art/collection/search?search=%s'],['Victoria and Albert','https://collections.vam.ac.uk/search/?q=%s'],['Harvard Art Museums','https://harvardartmuseums.org/collections?q=%s'],['MoMA','https://www.moma.org/collection/?q=%s'],['Tate','https://www.tate.org.uk/search?q=%s'],['Google Arts & Culture','https://artsandculture.google.com/search?q=%s'],['Europeana','https://www.europeana.eu/en/search?query=%s'],['Wikimedia Commons','https://commons.wikimedia.org/w/index.php?search=%s'],['Smarthistory','https://smarthistory.org/?s=%s'],['DPLA','https://dp.la/search?q=%s']];
 /* ================= the art games, in the Games screen and here ================= */
 const GAMESL=[['art_mix','🎨 Color Mixer'],['art_diff','🔍 Spot the Difference'],['art_slide','🧩 Masterpiece Slide'],['art_time','⏳ Art Timeline'],['art_quiz','🌍 Culture Quest']];
 let LASTQ='';
 function live(el){ el.innerHTML=studioHTML()+
  '<div class="arTwo"><div class="pPanel"><b class="arH">🎮 Art games</b><p class="pNote" style="margin:4px 0 8px">Mix colours, spot differences, rebuild a masterpiece, put art in order of time and match crafts to the cultures that made them. Your best scores go on your account.</p><div class="pRow">'+GAMESL.map(([id,n])=>'<button type="button" data-p="game" data-v="'+id+'" data-noul>'+n+'</button>').join('')+'</div></div>'+
  '<div class="pPanel"><b class="arH">🏛️ Search the world’s museums</b><input type="search" class="arQ" placeholder="An artist, a work or a culture: Hokusai, kente, Frida Kahlo…" aria-label="Search the world’s museums" value="'+esc(LASTQ)+'"><div class="arLinks">'+MUS.map(([n,u])=>'<a class="arA" data-u="'+esc(u)+'" href="#" target="_blank" rel="noopener">'+esc(n)+' ↗</a>').join('')+'</div></div></div>';
  wireStudio(el); const inp=el.querySelector('.arQ'); const upd=()=>{ LASTQ=inp.value; const q=inp.value.trim(); el.querySelectorAll('.arA').forEach(a=>{ a.href=q?a.dataset.u.replace('%s',enc(q)):a.dataset.u.split('?')[0].replace(/\/(search|results\.htm|index\.php)\/?$/,'/'); }); }; inp.addEventListener('input',upd); upd(); }
 const CABS=[['painting','🖼','Painting'],['drawing','✏️','Drawing & illustration'],['sculpture','🗿','Sculpture'],['arch','🏛','Architecture'],['photo','📷','Photo, film & digital'],['print','🖨','Printmaking'],['ceramics','🏺','Ceramics & glass'],['textiles','🧵','Textiles & fibre'],['crafts','🔨','Crafts & folk art'],['callig','✍️','Calligraphy & lettering'],['world','🌍','Art of world cultures'],['movements','⏳','Movements & timeline'],['body','💄','Body art, fashion & beauty'],['perform','🎭','Performing arts'],['design','🎨','Colour & design'],['museums','🏛️','Museums & open collections']];
 const cab=CABS.map(([k,ic,n])=>[k,ic,n,A[k]||[]]);
 const P=KPLAT({id:'kArts',icon:'🎨',short:'Arts',find:'Arts & Cultures: painting, sculpture, crafts, world art, the studio and art games',title:'🎨 Arts & Cultures',
  sub:'Every form of art and craft people have made, in every culture: painting, drawing, sculpture, architecture, photography and film, printmaking, ceramics and glass, textiles, crafts and folk art, calligraphy, the art of Africa, Asia, the Middle East, Europe, the Americas and Oceania, the movements in order of time, body art and fashion, the performing arts, colour and design, and the world’s museums. Paint with sound in the studio, play the art games, and search the museums’ open collections.',
  ph:'an artist, a work, a craft or a culture: Kahlo, kente, Baroque…',
  foot:'Dates are the work’s making or first showing; where a date is uncertain it says “c.” (about). Every card links its source; museum links open the museum’s own collection. Descriptions are ours.',
  bg:'radial-gradient(ellipse at 80% 0%,#3d1238 0%,#151a3e 50%,#06081a 100%)',acc:'#ff9bd2',cab,live,
  css:`#kArts .arH{font:900 16px system-ui,sans-serif;color:#ff9bd2}
#kArts .arTools{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
#kArts .arTools label{display:flex;flex-direction:column;gap:2px;font:800 11px system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#ffc6e6;min-width:0}
#kArts .arTools select,#kArts .arTools input[type=range]{min-height:40px;border-radius:10px;background:#0a1030;color:#fff;border:1px solid #ff9bd288;padding:0 8px;font:600 14px system-ui,sans-serif}
#kArts .arSw{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0 8px}
#kArts .arC{width:32px;height:32px;min-height:32px;border-radius:50%;border:2px solid rgba(255,255,255,.35);padding:0;cursor:pointer}
#kArts .arC.on{border-color:#fff;box-shadow:0 0 0 3px #ff9bd2}
#kArts .arPick{display:inline-flex;align-items:center;gap:4px;font-size:20px;cursor:pointer}
#kArts .arPick input{width:38px;height:32px;border:0;background:none;padding:0}
#kArts .arCv{display:block;width:100%;height:min(58vh,460px);border-radius:14px;border:1px solid #ff9bd266;touch-action:none;cursor:crosshair;background:#0b0d2a}
#kArts .arBtns{margin-top:8px}
#kArts .arTwo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:10px}
#kArts .arLinks{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
#kArts .arA{display:inline-flex;align-items:center;min-height:38px;padding:0 12px;border-radius:999px;background:#2a1440;border:1px solid #ff9bd266;color:#ffd6ee;text-decoration:none;font:700 13.5px system-ui,sans-serif}
#kArts .arA:hover{background:#ff9bd2;color:#1a0f2a}
@media (max-width:520px){ #kArts .arCv{height:min(52vh,360px)} }`,
  click:(e,b,k)=>{ if(k==='game'){ const id=b.dataset.v; P.close(); setTimeout(()=>{ try{ GAMES.start(id); try{ KGSIMPLE.hide(); }catch(_){ } }catch(_){ say('The games are still loading.'); } },80); } } });
 window.KARTS=P;
})();

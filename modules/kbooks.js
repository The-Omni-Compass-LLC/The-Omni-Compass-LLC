(()=>{ /* 📚 BOOKS & LITERATURE (v268): a platform of its own, built on the same frame as Cosmos and Science & Technology.
   Every genre and section people look up to read and study, each with its great books and the year each first came out (classics,
   mystery and thrillers, romance, science fiction, fantasy, horror, historical and adventure, literary fiction, children's and young
   adult, graphic novels, poetry, plays and short stories, world literature from every continent, business and economics, politics,
   government and law, history, biography, philosophy and psychology, religion and sacred texts, science, math and technology, food,
   travel, arts and sports, study and reference), and the world's libraries and databases. A book in the U.S. public domain opens on
   Project Gutenberg with Open Library and a LibriVox audiobook beside it; any other opens on Open Library (read, borrow or find) with
   WorldCat (a library near you). The search box sends your words to twenty-two libraries and catalogues at once. 📌 builds a reading
   list (want to read, reading now, finished) kept on this browser and, signed in, on the account. Our own books (the story builder,
   the Storybook, the Story library, the Knowledge library, My library) are one tap away. Descriptions are ours; years are first
   publication. */
 /* [title, year, author, what it is, free?]  free = public domain in the United States: the link goes to Project Gutenberg;
    otherwise to Open Library, where a book can be read, borrowed or found in a library near you. Years are first publication. */
 const D={
 classics:[
  ['Ancient and medieval',[
   ['The Epic of Gilgamesh','c. 2100–1200 BC','Sumerian and Babylonian poets','The oldest great story we have: a king, his friend Enkidu and the search for a life that does not end.',1],
   ['The Iliad','c. 750 BC','Homer','The anger of Achilles in the tenth year of the Trojan War.',1],
   ['The Odyssey','c. 725 BC','Homer','Odysseus takes ten years to sail home from Troy, past the Cyclops, the Sirens and the sea.',1],
   ['Oedipus Rex','c. 429 BC','Sophocles','The king who hunts a murderer and finds himself: the model tragedy.',1],
   ['The Aeneid','19 BC','Virgil','A Trojan survivor sails west and founds the line of Rome.',1],
   ['Metamorphoses','8 AD','Ovid','Fifteen books of myths in which people become trees, stars, birds and stone.',1],
   ['Beowulf','c. 700–1000','Anonymous Old English poet','A hero fights Grendel, Grendel’s mother and, at the end of his life, a dragon.',1],
   ['One Thousand and One Nights','c. 800–1400','Many storytellers','Scheherazade keeps herself alive with a story every night: Aladdin, Ali Baba, Sinbad.',1],
   ['The Tale of Genji','c. 1010','Murasaki Shikibu','A Japanese court lady writes what is often called the first novel.',1],
   ['The Divine Comedy','1320','Dante Alighieri','A journey down through Hell, up Purgatory and into Paradise.',1],
   ['The Canterbury Tales','c. 1400','Geoffrey Chaucer','Pilgrims on the road to Canterbury tell stories to win a free dinner.',1],
   ['Romance of the Three Kingdoms','14th century','Luo Guanzhong','War, loyalty and strategy at the end of China’s Han dynasty.',1]]],
  ['Great novels, 1600–1899',[
   ['Don Quixote','1605','Miguel de Cervantes','A gentleman who has read too many knight stories rides out to be one.',1],
   ['Robinson Crusoe','1719','Daniel Defoe','Twenty-eight years on an island.',1],
   ['Gulliver’s Travels','1726','Jonathan Swift','Tiny people, giants and talking horses: satire dressed as a travel book.',1],
   ['Pride and Prejudice','1813','Jane Austen','Elizabeth Bennet and Mr Darcy misjudge each other, wittily.',1],
   ['Frankenstein','1818','Mary Shelley','A scientist makes a living being and runs from what he has made.',1],
   ['Les Misérables','1862','Victor Hugo','Jean Valjean, a convict made good, is hunted by the policeman Javert.',1],
   ['Jane Eyre','1847','Charlotte Brontë','An orphan governess, a secret in the attic and a will of her own.',1],
   ['Wuthering Heights','1847','Emily Brontë','Heathcliff and Catherine on the Yorkshire moors.',1],
   ['Moby-Dick','1851','Herman Melville','Captain Ahab chases the white whale.',1],
   ['Uncle Tom’s Cabin','1852','Harriet Beecher Stowe','The antislavery novel that moved a nation before the Civil War.',1],
   ['Crime and Punishment','1866','Fyodor Dostoevsky','A student kills, then lives inside his conscience.',1],
   ['War and Peace','1869','Leo Tolstoy','Five families through Napoleon’s invasion of Russia.',1],
   ['Middlemarch','1871','George Eliot','A whole English town and Dorothea Brooke’s hope to do some good.',1],
   ['Anna Karenina','1878','Leo Tolstoy','“Happy families are all alike…”: love, society and a train station.',1],
   ['Adventures of Huckleberry Finn','1884','Mark Twain','Huck and Jim, who has escaped slavery, on a raft down the Mississippi.',1],
   ['The Picture of Dorian Gray','1890','Oscar Wilde','A portrait ages so that its owner never does.',1]]],
  ['The twentieth century',[
   ['Heart of Darkness','1899','Joseph Conrad','A voyage up the Congo River into colonial horror.',1],
   ['The Great Gatsby','1925','F. Scott Fitzgerald','Jay Gatsby’s parties and the green light across the bay.',1],
   ['Mrs Dalloway','1925','Virginia Woolf','One June day in London, inside many minds.',1],
   ['The Sound and the Fury','1929','William Faulkner','The fall of a Southern family told four ways.',0],
   ['Their Eyes Were Watching God','1937','Zora Neale Hurston','Janie Crawford’s life and loves in Florida.',0],
   ['The Grapes of Wrath','1939','John Steinbeck','The Joad family flees the Dust Bowl for California.',0],
   ['Nineteen Eighty-Four','1949','George Orwell','Big Brother, the Thought Police and the man who keeps a diary.',0],
   ['Invisible Man','1952','Ralph Ellison','A young Black man goes unseen in America.',0],
   ['Things Fall Apart','1958','Chinua Achebe','Okonkwo’s Igbo village meets colonial rule.',0],
   ['To Kill a Mockingbird','1960','Harper Lee','Scout Finch watches her father defend an innocent man in Alabama.',0],
   ['One Hundred Years of Solitude','1967','Gabriel García Márquez','Seven generations of the Buendía family in Macondo.',0],
   ['Beloved','1987','Toni Morrison','A mother who escaped slavery is haunted, in Ohio, after the Civil War.',0]]]],
 mystery:[
  ['Detective classics',[
   ['The Murders in the Rue Morgue','1841','Edgar Allan Poe','The first modern detective story: C. Auguste Dupin solves a locked-room killing.',1],
   ['The Moonstone','1868','Wilkie Collins','A stolen Indian diamond and one of the first full detective novels.',1],
   ['A Study in Scarlet','1887','Arthur Conan Doyle','Sherlock Holmes and Dr Watson meet.',1],
   ['The Hound of the Baskervilles','1902','Arthur Conan Doyle','A family curse and a giant hound on Dartmoor.',1],
   ['The Mysterious Affair at Styles','1920','Agatha Christie','Hercule Poirot’s first case.',1],
   ['The Maltese Falcon','1930','Dashiell Hammett','Sam Spade and the black bird: the hard-boiled school.',0],
   ['Murder on the Orient Express','1934','Agatha Christie','A snowbound train and twelve suspects.',0],
   ['The Big Sleep','1939','Raymond Chandler','Philip Marlowe in Los Angeles.',0],
   ['And Then There Were None','1939','Agatha Christie','Ten strangers on an island, killed one by one: the best-selling mystery of all.',0]]],
  ['Modern crime and suspense',[
   ['The Talented Mr. Ripley','1955','Patricia Highsmith','Tom Ripley steals a man’s life.',0],
   ['In Cold Blood','1966','Truman Capote','A real Kansas murder written like a novel: the start of true crime as literature.',0],
   ['The Silence of the Lambs','1988','Thomas Harris','An FBI trainee asks a jailed killer to help catch another.',0],
   ['The Name of the Rose','1980','Umberto Eco','Murders in a medieval monastery and its forbidden library.',0],
   ['The Girl with the Dragon Tattoo','2005','Stieg Larsson','A journalist and a hacker open a forty-year-old disappearance.',0],
   ['Gone Girl','2012','Gillian Flynn','A wife vanishes; her husband and her diary tell two stories.',0],
   ['The No. 1 Ladies’ Detective Agency','1998','Alexander McCall Smith','Precious Ramotswe opens Botswana’s first female detective agency.',0],
   ['Devil in a Blue Dress','1990','Walter Mosley','Easy Rawlins in 1948 Los Angeles.',0]]],
  ['Thrillers and spies',[
   ['The Thirty-Nine Steps','1915','John Buchan','A man on the run across Scotland with a secret.',1],
   ['Rebecca','1938','Daphne du Maurier','“Last night I dreamt I went to Manderley again.”',0],
   ['Casino Royale','1953','Ian Fleming','The first James Bond novel.',0],
   ['The Spy Who Came in from the Cold','1963','John le Carré','A tired British agent’s last job in Berlin.',0],
   ['The Day of the Jackal','1971','Frederick Forsyth','An assassin hired to kill the President of France.',0],
   ['The Hunt for Red October','1984','Tom Clancy','A Soviet submarine captain heads west.',0],
   ['The Bourne Identity','1980','Robert Ludlum','A man pulled from the sea with no memory and a bank number in his hip.',0],
   ['The Da Vinci Code','2003','Dan Brown','A symbologist, a cryptologist and a trail through Paris.',0]]]],
 romance:[
  ['Classic love stories',[
   ['Romeo and Juliet','1597','William Shakespeare','Two young lovers from feuding families in Verona.',1],
   ['Sense and Sensibility','1811','Jane Austen','Two sisters: one all sense, one all feeling.',1],
   ['Persuasion','1817','Jane Austen','A second chance eight years later.',1],
   ['North and South','1855','Elizabeth Gaskell','A southern woman and a northern mill owner.',1],
   ['A Room with a View','1908','E. M. Forster','An English girl in Florence chooses between two men.',1],
   ['Gone with the Wind','1936','Margaret Mitchell','Scarlett O’Hara through the Civil War and after.',0],
   ['Doctor Zhivago','1957','Boris Pasternak','A doctor and poet in love through the Russian Revolution.',0],
   ['Love in the Time of Cholera','1985','Gabriel García Márquez','A man waits fifty-one years for the woman he loves.',0]]],
  ['Modern romance',[
   ['Bridget Jones’s Diary','1996','Helen Fielding','A year in a single woman’s diary, retelling Pride and Prejudice.',0],
   ['The Notebook','1996','Nicholas Sparks','A love told from a notebook in a care home.',0],
   ['Outlander','1991','Diana Gabaldon','A WWII nurse steps through standing stones into 1743 Scotland.',0],
   ['Me Before You','2012','Jojo Moyes','A carer and the man she is hired to look after.',0],
   ['The Hating Game','2016','Sally Thorne','Two office rivals compete for one promotion.',0],
   ['Beach Read','2020','Emily Henry','Two writers swap genres for a summer.',0],
   ['Red, White & Royal Blue','2019','Casey McQuiston','The First Son of the United States and a British prince.',0],
   ['The Seven Husbands of Evelyn Hugo','2017','Taylor Jenkins Reid','An old film star tells the truth about her life.',0]]]],
 scifi:[
  ['Where it began',[
   ['Twenty Thousand Leagues Under the Seas','1870','Jules Verne','Captain Nemo’s submarine, the Nautilus.',1],
   ['The Time Machine','1895','H. G. Wells','A traveller goes 800,000 years ahead.',1],
   ['The War of the Worlds','1898','H. G. Wells','Martians land in Surrey.',1],
   ['R.U.R.','1920','Karel Čapek','The play that gave the world the word “robot”.',1],
   ['We','1924','Yevgeny Zamyatin','The first great dystopia: a glass city where everyone is a number.',1],
   ['Brave New World','1932','Aldous Huxley','A world made happy by design, and the one man who is not.',0]]],
  ['The golden age and the new wave',[
   ['I, Robot','1950','Isaac Asimov','The Three Laws of Robotics, story by story.',0],
   ['Foundation','1951','Isaac Asimov','A mathematician predicts the fall of a galactic empire.',0],
   ['Fahrenheit 451','1953','Ray Bradbury','A fireman whose job is burning books.',0],
   ['Dune','1965','Frank Herbert','A desert planet, its spice and the boy who becomes its prophet.',0],
   ['The Left Hand of Darkness','1969','Ursula K. Le Guin','An envoy on a planet whose people are neither male nor female.',0],
   ['Kindred','1979','Octavia E. Butler','A Black woman in 1976 is pulled back to a Maryland plantation.',0],
   ['The Hitchhiker’s Guide to the Galaxy','1979','Douglas Adams','Earth is demolished for a bypass; don’t panic.',0],
   ['Neuromancer','1984','William Gibson','Hackers in cyberspace: the novel that named it.',0]]],
  ['Recent science fiction',[
   ['Ender’s Game','1985','Orson Scott Card','A child trained in war games to save Earth.',0],
   ['The Handmaid’s Tale','1985','Margaret Atwood','Offred in the Republic of Gilead.',0],
   ['Snow Crash','1992','Neal Stephenson','A pizza courier hacker and the Metaverse.',0],
   ['The Three-Body Problem','2008','Liu Cixin','Contact with an alien civilization in a three-sun system.',0],
   ['The Martian','2011','Andy Weir','An astronaut left on Mars grows potatoes and does the math.',0],
   ['Ancillary Justice','2013','Ann Leckie','A starship’s mind left in one human body.',0],
   ['The Fifth Season','2015','N. K. Jemisin','A world of endless earthquakes and the women who can still them.',0],
   ['Project Hail Mary','2021','Andy Weir','A teacher wakes alone on a spaceship to save the Sun.',0]]]],
 fantasy:[
  ['Roots and fairy tales',[
   ['Grimms’ Fairy Tales','1812','Jacob and Wilhelm Grimm','Cinderella, Snow White, Hansel and Gretel as the brothers collected them.',1],
   ['Hans Christian Andersen’s Fairy Tales','1835–1872','Hans Christian Andersen','The Little Mermaid, The Snow Queen, The Ugly Duckling.',1],
   ['Alice’s Adventures in Wonderland','1865','Lewis Carroll','Down the rabbit hole.',1],
   ['The Wonderful Wizard of Oz','1900','L. Frank Baum','Dorothy, the yellow brick road and the Emerald City.',1],
   ['Peter Pan (Peter and Wendy)','1911','J. M. Barrie','The boy who would not grow up.',1],
   ['The King of Elfland’s Daughter','1924','Lord Dunsany','A prince weds a princess of Elfland.',0]]],
  ['Epic and high fantasy',[
   ['The Hobbit','1937','J. R. R. Tolkien','Bilbo Baggins, thirteen dwarves and a dragon.',0],
   ['The Lord of the Rings','1954–1955','J. R. R. Tolkien','Frodo carries the One Ring to Mount Doom.',0],
   ['The Lion, the Witch and the Wardrobe','1950','C. S. Lewis','Four children step into Narnia.',0],
   ['A Wizard of Earthsea','1968','Ursula K. Le Guin','A young wizard looses a shadow on the world.',0],
   ['The Wheel of Time: The Eye of the World','1990','Robert Jordan','A village boy may be the Dragon Reborn.',0],
   ['A Game of Thrones','1996','George R. R. Martin','Noble houses fight for the Iron Throne as winter comes.',0],
   ['The Name of the Wind','2007','Patrick Rothfuss','Kvothe tells his own legend.',0],
   ['Mistborn: The Final Empire','2006','Brandon Sanderson','A thief who burns metals for power.',0]]],
  ['Modern fantasy',[
   ['Harry Potter and the Philosopher’s Stone','1997','J. K. Rowling','An eleven-year-old learns he is a wizard.',0],
   ['American Gods','2001','Neil Gaiman','Old gods and new fight across America.',0],
   ['Jonathan Strange & Mr Norrell','2004','Susanna Clarke','Two magicians bring English magic back.',0],
   ['Children of Blood and Bone','2018','Tomi Adeyemi','Magic returns to a West African–inspired kingdom.',0],
   ['Circe','2018','Madeline Miller','The witch of the Odyssey tells her side.',0],
   ['The Night Circus','2011','Erin Morgenstern','A circus open only at night, and a duel between two magicians.',0]]]],
 horror:[
  ['Gothic and classic horror',[
   ['The Castle of Otranto','1764','Horace Walpole','The first Gothic novel.',1],
   ['The Strange Case of Dr Jekyll and Mr Hyde','1886','Robert Louis Stevenson','A doctor’s potion frees his darker self.',1],
   ['Dracula','1897','Bram Stoker','The Count comes to England.',1],
   ['The Turn of the Screw','1898','Henry James','A governess, two children and ghosts, or not.',1],
   ['The Tell-Tale Heart and other tales','1843','Edgar Allan Poe','The beating heart under the floor.',1],
   ['The Call of Cthulhu','1928','H. P. Lovecraft','Cosmic horror from the deep.',1]]],
  ['Modern horror',[
   ['The Haunting of Hill House','1959','Shirley Jackson','Four people move into a house that does not want them.',0],
   ['Rosemary’s Baby','1967','Ira Levin','A young wife in a New York building with strange neighbours.',0],
   ['The Exorcist','1971','William Peter Blatty','A girl, a demon and two priests.',0],
   ['The Shining','1977','Stephen King','A winter caretaker at the Overlook Hotel.',0],
   ['Interview with the Vampire','1976','Anne Rice','Louis tells his two hundred years as a vampire.',0],
   ['World War Z','2006','Max Brooks','An oral history of the zombie war.',0],
   ['Mexican Gothic','2020','Silvia Moreno-Garcia','A 1950s socialite and a decaying mansion.',0]]]],
 historical:[
  ['Historical fiction',[
   ['Ivanhoe','1819','Walter Scott','Saxons and Normans in twelfth-century England.',1],
   ['The Last of the Mohicans','1826','James Fenimore Cooper','The French and Indian War, 1757.',1],
   ['A Tale of Two Cities','1859','Charles Dickens','London and Paris through the French Revolution.',1],
   ['I, Claudius','1934','Robert Graves','The Roman emperor tells his family’s crimes.',0],
   ['Roots: The Saga of an American Family','1976','Alex Haley','Kunta Kinte and his descendants.',0],
   ['The Pillars of the Earth','1989','Ken Follett','Building a cathedral in twelfth-century England.',0],
   ['Wolf Hall','2009','Hilary Mantel','Thomas Cromwell at the court of Henry VIII.',0],
   ['All the Light We Cannot See','2014','Anthony Doerr','A blind French girl and a German boy in WWII.',0],
   ['The Book Thief','2005','Markus Zusak','Death tells the story of a girl in Nazi Germany.',0],
   ['Homegoing','2016','Yaa Gyasi','Two half-sisters in Ghana and their families over 300 years.',0]]],
  ['Adventure',[
   ['The Three Musketeers','1844','Alexandre Dumas','“All for one and one for all.”',1],
   ['The Count of Monte Cristo','1844','Alexandre Dumas','Escape, treasure and revenge.',1],
   ['Treasure Island','1883','Robert Louis Stevenson','Jim Hawkins, Long John Silver and a map.',1],
   ['King Solomon’s Mines','1885','H. Rider Haggard','Explorers search for a lost mine in Africa.',1],
   ['The Call of the Wild','1903','Jack London','A dog stolen for the Klondike gold rush.',1],
   ['The Scarlet Pimpernel','1905','Baroness Orczy','A foppish lord secretly rescues prisoners from the guillotine.',1],
   ['Around the World in Eighty Days','1872','Jules Verne','Phileas Fogg bets he can do it.',1],
   ['Life of Pi','2001','Yann Martel','A boy and a tiger in a lifeboat.',0]]],
  ['Westerns',[
   ['The Virginian','1902','Owen Wister','The novel that set the cowboy hero.',1],
   ['Riders of the Purple Sage','1912','Zane Grey','A gunman and a rancher in Utah.',1],
   ['Shane','1949','Jack Schaefer','A stranger rides into a Wyoming valley.',0],
   ['True Grit','1968','Charles Portis','A fourteen-year-old hires a marshal to find her father’s killer.',0],
   ['Lonesome Dove','1985','Larry McMurtry','Two old Texas Rangers drive cattle to Montana.',0],
   ['Blood Meridian','1985','Cormac McCarthy','A teenager rides with scalp hunters on the border.',0]]]],
 literary:[
  ['Contemporary and literary fiction',[
   ['The Catcher in the Rye','1951','J. D. Salinger','Holden Caulfield’s three days in New York.',0],
   ['Lolita','1955','Vladimir Nabokov','A dark, unreliable narrator and the reader as judge.',0],
   ['The Bell Jar','1963','Sylvia Plath','A young woman’s summer in New York and her breakdown.',0],
   ['Midnight’s Children','1981','Salman Rushdie','Born at the stroke of India’s independence.',0],
   ['The Color Purple','1982','Alice Walker','Celie writes letters to God.',0],
   ['The Remains of the Day','1989','Kazuo Ishiguro','An English butler looks back on a life of service.',0],
   ['The God of Small Things','1997','Arundhati Roy','Twins in Kerala and the day that changed them.',0],
   ['The Kite Runner','2003','Khaled Hosseini','Friendship and betrayal in Kabul.',0],
   ['The Road','2006','Cormac McCarthy','A father and son walk a burned America.',0],
   ['Americanah','2013','Chimamanda Ngozi Adichie','A Nigerian woman in America, and home again.',0],
   ['A Little Life','2015','Hanya Yanagihara','Four friends in New York over thirty years.',0],
   ['Pachinko','2017','Min Jin Lee','Four generations of a Korean family in Japan.',0]]]],
 kids:[
  ['Picture books and early readers',[
   ['The Tale of Peter Rabbit','1902','Beatrix Potter','Peter in Mr McGregor’s garden.',1],
   ['Goodnight Moon','1947','Margaret Wise Brown','A bunny says goodnight to everything in the room.',0],
   ['The Cat in the Hat','1957','Dr. Seuss','A rainy day and a cat who makes a mess.',0],
   ['Where the Wild Things Are','1963','Maurice Sendak','Max sails to where the wild things are.',0],
   ['The Very Hungry Caterpillar','1969','Eric Carle','He eats through a week and becomes a butterfly.',0],
   ['The Snowy Day','1962','Ezra Jack Keats','Peter explores the city snow.',0]]],
  ['Middle grade',[
   ['Little Women','1868','Louisa May Alcott','Meg, Jo, Beth and Amy March grow up.',1],
   ['Anne of Green Gables','1908','L. M. Montgomery','A red-haired orphan in Prince Edward Island.',1],
   ['The Secret Garden','1911','Frances Hodgson Burnett','A locked garden brought back to life.',1],
   ['Charlotte’s Web','1952','E. B. White','A spider saves a pig with words in her web.',0],
   ['A Wrinkle in Time','1962','Madeleine L’Engle','Meg travels through space to find her father.',0],
   ['Charlie and the Chocolate Factory','1964','Roald Dahl','Five golden tickets.',0],
   ['Bridge to Terabithia','1977','Katherine Paterson','Two friends invent a kingdom in the woods.',0],
   ['Holes','1998','Louis Sachar','Stanley digs holes at Camp Green Lake.',0],
   ['Wonder','2012','R. J. Palacio','Auggie starts school for the first time.',0]]],
  ['Young adult',[
   ['The Outsiders','1967','S. E. Hinton','Greasers and Socs in Oklahoma, written while its author was in high school.',0],
   ['The Giver','1993','Lois Lowry','A boy chosen to hold his community’s memories.',0],
   ['The Hunger Games','2008','Suzanne Collins','Katniss volunteers in her sister’s place.',0],
   ['The Fault in Our Stars','2012','John Green','Two teenagers meet at a cancer support group.',0],
   ['The Hate U Give','2017','Angie Thomas','Starr sees a police officer shoot her friend.',0],
   ['Percy Jackson: The Lightning Thief','2005','Rick Riordan','A boy learns his father is Poseidon.',0],
   ['Speak','1999','Laurie Halse Anderson','A ninth grader finds her voice after an assault.',0]]]],
 comics:[
  ['Graphic novels and comics',[
   ['Little Nemo in Slumberland','1905–1914','Winsor McCay','Dream adventures in giant newspaper pages.',0],
   ['The Adventures of Tintin','1929–1976','Hergé','The boy reporter and his dog Snowy.',0],
   ['Astro Boy','1952–1968','Osamu Tezuka','A robot boy with a heart: the start of modern manga.',0],
   ['Maus','1980–1991','Art Spiegelman','A son draws his father’s Holocaust survival; the first graphic novel to win a Pulitzer.',0],
   ['Watchmen','1986–1987','Alan Moore and Dave Gibbons','What if superheroes were real?',0],
   ['Akira','1982–1990','Katsuhiro Otomo','Neo-Tokyo, bikers and a boy with terrible power.',0],
   ['Persepolis','2000','Marjane Satrapi','Growing up in Iran during the Islamic Revolution.',0],
   ['March','2013–2016','John Lewis, Andrew Aydin and Nate Powell','The civil rights movement from inside, by a congressman who marched.',0],
   ['Fun Home','2006','Alison Bechdel','A daughter and her father’s secret.',0],
   ['One Piece','1997–','Eiichiro Oda','Luffy sails for the greatest treasure: the best-selling manga.',0]]]],
 poetry:[
  ['Poetry',[
   ['The Rubaiyat of Omar Khayyam','c. 1100 (translated 1859)','Omar Khayyam','Quatrains on wine, time and fate, in Edward FitzGerald’s English.',1],
   ['Shakespeare’s Sonnets','1609','William Shakespeare','154 sonnets: “Shall I compare thee to a summer’s day?”',1],
   ['Paradise Lost','1667','John Milton','The fall of Satan and of Adam and Eve.',1],
   ['Songs of Innocence and of Experience','1789–1794','William Blake','“Tyger Tyger, burning bright.”',1],
   ['Leaves of Grass','1855','Walt Whitman','“I celebrate myself, and sing myself.”',1],
   ['Poems of Emily Dickinson','1890','Emily Dickinson','“Because I could not stop for Death.”',1],
   ['The Waste Land','1922','T. S. Eliot','“April is the cruellest month.”',1],
   ['The Weary Blues','1926','Langston Hughes','Poems of the Harlem Renaissance.',1],
   ['Twenty Love Poems and a Song of Despair','1924','Pablo Neruda','The Chilean poet’s youthful love poems.',0],
   ['And Still I Rise','1978','Maya Angelou','“You may shoot me with your words…”',0],
   ['Gitanjali','1910','Rabindranath Tagore','Song offerings; the 1913 Nobel Prize.',1],
   ['The Hill We Climb','2021','Amanda Gorman','Read at the 2021 U.S. presidential inauguration.',0]]],
  ['Drama and plays',[
   ['Hamlet','c. 1600','William Shakespeare','“To be, or not to be.”',1],
   ['Macbeth','1606','William Shakespeare','A general, a prophecy and a crown.',1],
   ['Tartuffe','1664','Molière','A religious hypocrite takes over a household.',1],
   ['A Doll’s House','1879','Henrik Ibsen','Nora slams the door.',1],
   ['The Importance of Being Earnest','1895','Oscar Wilde','A comedy of mistaken names.',1],
   ['The Cherry Orchard','1904','Anton Chekhov','A family loses its estate.',1],
   ['A Streetcar Named Desire','1947','Tennessee Williams','Blanche DuBois arrives in New Orleans.',0],
   ['Death of a Salesman','1949','Arthur Miller','Willy Loman’s American dream.',0],
   ['Waiting for Godot','1953','Samuel Beckett','Two men wait for someone who never comes.',0],
   ['A Raisin in the Sun','1959','Lorraine Hansberry','A Black family in Chicago and a life-insurance cheque.',0],
   ['Fences','1985','August Wilson','A former Negro League player in 1950s Pittsburgh.',0]]],
  ['Short stories',[
   ['Dubliners','1914','James Joyce','Fifteen stories of Dublin life.',1],
   ['The Gift of the Magi and other stories','1905','O. Henry','Twists at the end.',1],
   ['The Metamorphosis','1915','Franz Kafka','Gregor Samsa wakes up as an insect.',1],
   ['Ficciones','1944','Jorge Luis Borges','Labyrinths, libraries and infinite books.',0],
   ['A Good Man Is Hard to Find','1955','Flannery O’Connor','Southern Gothic stories.',0],
   ['Interpreter of Maladies','1999','Jhumpa Lahiri','Indian and Indian-American lives; a Pulitzer debut.',0]]]],
 world:[
  ['Africa',[
   ['Arrow of God','1964','Chinua Achebe','An Igbo priest and the British.',0],
   ['A Grain of Wheat','1967','Ngũgĩ wa Thiong’o','Kenya on the eve of independence.',0],
   ['So Long a Letter','1979','Mariama Bâ','A Senegalese widow writes to her friend.',0],
   ['Season of Migration to the North','1966','Tayeb Salih','A Sudanese man returns from England.',0],
   ['Half of a Yellow Sun','2006','Chimamanda Ngozi Adichie','The Nigerian civil war.',0],
   ['Cry, the Beloved Country','1948','Alan Paton','A Zulu pastor searches Johannesburg for his son.',0]]],
  ['Asia',[
   ['Journey to the West','16th century','Wu Cheng’en','The Monkey King escorts a monk to India.',0],
   ['Dream of the Red Chamber','18th century','Cao Xueqin','A great family’s rise and fall in Qing China.',1],
   ['Kokoro','1914','Natsume Sōseki','A student and his mysterious teacher.',0],
   ['Snow Country','1937–1948','Yasunari Kawabata','A hot-spring town and a geisha.',0],
   ['Norwegian Wood','1987','Haruki Murakami','Love and loss in 1960s Tokyo.',0],
   ['The Vegetarian','2007','Han Kang','A woman stops eating meat; her family breaks.',0],
   ['A Fine Balance','1995','Rohinton Mistry','Four strangers in 1975 India.',0],
   ['Noli Me Tángere','1887','José Rizal','The novel that stirred the Philippine revolution.',1]]],
  ['Latin America',[
   ['Pedro Páramo','1955','Juan Rulfo','A son looks for his father in a town of ghosts.',0],
   ['Hopscotch','1963','Julio Cortázar','A novel you can read in more than one order.',0],
   ['The House of the Spirits','1982','Isabel Allende','Three generations of the Trueba family.',0],
   ['Like Water for Chocolate','1989','Laura Esquivel','Love and recipes in revolutionary Mexico.',0],
   ['The Alchemist','1988','Paulo Coelho','A shepherd follows his dream to the pyramids.',0],
   ['Dom Casmurro','1899','Machado de Assis','A jealous Brazilian husband tells his story.',1]]],
  ['Middle East',[
   ['The Prophet','1923','Kahlil Gibran','A prophet speaks on love, work, children and death.',1],
   ['Palace Walk (The Cairo Trilogy)','1956','Naguib Mahfouz','A Cairo family under a strict father; Nobel 1988.',0],
   ['The Blind Owl','1937','Sadegh Hedayat','A dark modernist Persian classic.',0],
   ['My Name Is Red','1998','Orhan Pamuk','Murder among Ottoman miniaturist painters.',0],
   ['Men in the Sun','1962','Ghassan Kanafani','Three Palestinian refugees and a water tank.',0],
   ['A Tale of Love and Darkness','2002','Amos Oz','A memoir of Jerusalem.',0]]],
  ['Europe and Russia',[
   ['Faust','1808 and 1832','Johann Wolfgang von Goethe','A scholar bargains with the Devil.',1],
   ['Madame Bovary','1857','Gustave Flaubert','A doctor’s wife and her dreams.',1],
   ['The Brothers Karamazov','1880','Fyodor Dostoevsky','Faith, doubt and a murdered father.',1],
   ['In Search of Lost Time: Swann’s Way','1913','Marcel Proust','A madeleine dipped in tea opens a whole past.',1],
   ['The Trial','1925','Franz Kafka','Josef K. is arrested and never told why.',1],
   ['The Master and Margarita','1967','Mikhail Bulgakov','The Devil visits Soviet Moscow.',0],
   ['The Stranger','1942','Albert Camus','Meursault and the absurd.',0],
   ['My Brilliant Friend','2011','Elena Ferrante','Two girls grow up in Naples.',0]]],
  ['Indigenous voices',[
   ['House Made of Dawn','1968','N. Scott Momaday','A Kiowa veteran comes home; Pulitzer 1969.',0],
   ['Ceremony','1977','Leslie Marmon Silko','A Laguna Pueblo veteran heals through ceremony.',0],
   ['Love Medicine','1984','Louise Erdrich','Ojibwe families in North Dakota.',0],
   ['The Absolutely True Diary of a Part-Time Indian','2007','Sherman Alexie','A boy leaves the reservation school.',0],
   ['There There','2018','Tommy Orange','Urban Native lives meet at an Oakland powwow.',0],
   ['Braiding Sweetgrass','2013','Robin Wall Kimmerer','A Potawatomi botanist on plants and gratitude.',0]]]],
 business:[
  ['Founders of economics',[
   ['The Wealth of Nations','1776','Adam Smith','The division of labour, free markets and the “invisible hand”: the founding book of economics.',1],
   ['On the Principles of Political Economy and Taxation','1817','David Ricardo','Comparative advantage: why trade helps both sides.',1],
   ['Extraordinary Popular Delusions and the Madness of Crowds','1841','Charles Mackay','Tulip mania, the South Sea Bubble and other manias.',1],
   ['Capital (Das Kapital), Volume I','1867','Karl Marx','A critique of capitalism: labour, value and capital.',1],
   ['Principles of Economics','1890','Alfred Marshall','Supply and demand curves as taught ever since.',1],
   ['The Theory of the Leisure Class','1899','Thorstein Veblen','Coined “conspicuous consumption”.',1],
   ['The General Theory of Employment, Interest and Money','1936','John Maynard Keynes','Why economies stall and what governments can do.',0],
   ['Capitalism, Socialism and Democracy','1942','Joseph Schumpeter','“Creative destruction.”',0],
   ['Capitalism and Freedom','1962','Milton Friedman','Free markets as the basis of political freedom.',0]]],
  ['Management and strategy',[
   ['The Principles of Scientific Management','1911','Frederick Winslow Taylor','Measuring work to run factories: the start of management as a field.',1],
   ['The Practice of Management','1954','Peter F. Drucker','Management by objectives and “what is our business?”',0],
   ['My Years with General Motors','1964','Alfred P. Sloan Jr.','How the head of GM built the modern corporation.',0],
   ['The Effective Executive','1966','Peter F. Drucker','Getting the right things done.',0],
   ['The Mythical Man-Month','1975','Frederick P. Brooks Jr.','Adding people to a late software project makes it later.',0],
   ['Competitive Strategy','1980','Michael E. Porter','The five forces of competition.',0],
   ['In Search of Excellence','1982','Tom Peters and Robert H. Waterman Jr.','Lessons from America’s best-run companies.',0],
   ['The Goal','1984','Eliyahu M. Goldratt','A factory novel that teaches the theory of constraints.',0],
   ['The Fifth Discipline','1990','Peter M. Senge','The learning organization and systems thinking.',0],
   ['Built to Last','1994','Jim Collins and Jerry I. Porras','What lasting visionary companies have in common.',0],
   ['The Innovator’s Dilemma','1997','Clayton M. Christensen','Why great companies miss disruptive technology.',0],
   ['Good to Great','2001','Jim Collins','Why some companies make the leap and others don’t.',0],
   ['The Five Dysfunctions of a Team','2002','Patrick Lencioni','A fable about trust and results.',0],
   ['Blue Ocean Strategy','2005','W. Chan Kim and Renée Mauborgne','Make the competition irrelevant.',0]]],
  ['Money and investing',[
   ['The Richest Man in Babylon','1926','George S. Clason','Saving and investing taught as parables.',0],
   ['Security Analysis','1934','Benjamin Graham and David Dodd','The foundation of value investing.',0],
   ['The Intelligent Investor','1949','Benjamin Graham','Mr. Market and the margin of safety.',0],
   ['Common Stocks and Uncommon Profits','1958','Philip A. Fisher','Investing in growth companies.',0],
   ['A Random Walk Down Wall Street','1973','Burton G. Malkiel','Why index funds win for most people.',0],
   ['Rich Dad Poor Dad','1997','Robert T. Kiyosaki','Assets, liabilities and two fathers’ advice.',0],
   ['The Black Swan','2007','Nassim Nicholas Taleb','The rare events that change everything.',0],
   ['The Psychology of Money','2020','Morgan Housel','How people really behave with money.',0]]],
  ['Entrepreneurship and success',[
   ['Acres of Diamonds','1890','Russell H. Conwell','Opportunity is in your own backyard.',1],
   ['The Science of Getting Rich','1910','Wallace D. Wattles','An early success book.',1],
   ['How to Win Friends and Influence People','1936','Dale Carnegie','The people-skills classic.',0],
   ['Think and Grow Rich','1937','Napoleon Hill','Thirteen steps drawn from successful people.',0],
   ['The 7 Habits of Highly Effective People','1989','Stephen R. Covey','Begin with the end in mind.',0],
   ['Who Moved My Cheese?','1998','Spencer Johnson','A parable about change.',0],
   ['The Lean Startup','2011','Eric Ries','Build, measure, learn.',0],
   ['Zero to One','2014','Peter Thiel with Blake Masters','Building something new, not copying.',0],
   ['Shoe Dog','2016','Phil Knight','The founder of Nike tells how it started.',0],
   ['Atomic Habits','2018','James Clear','Small habits, big results.',0]]],
  ['Business stories',[
   ['Barbarians at the Gate','1989','Bryan Burrough and John Helyar','The fight for RJR Nabisco.',0],
   ['Liar’s Poker','1989','Michael Lewis','A young bond salesman on 1980s Wall Street.',0],
   ['Moneyball','2003','Michael Lewis','A baseball team wins with data.',0],
   ['The Big Short','2010','Michael Lewis','The few who saw the 2008 crash coming.',0],
   ['Steve Jobs','2011','Walter Isaacson','The authorized biography of Apple’s co-founder.',0],
   ['Bad Blood','2018','John Carreyrou','The rise and fall of Theranos.',0]]]],
 politics:[
  ['Ancient and classical thought',[
   ['The Art of War','c. 5th century BC','Sun Tzu','Strategy: win without fighting.',1],
   ['The Analects','c. 475–221 BC','Confucius and his disciples','Virtue, family and good government.',1],
   ['The Republic','c. 375 BC','Plato','What is justice? The philosopher king.',1],
   ['Politics','c. 350 BC','Aristotle','“Man is by nature a political animal.”',1],
   ['Arthashastra','c. 300 BC–300 AD','Attributed to Kautilya','Ancient India’s treatise on statecraft and economy.',0],
   ['The Prince','1532','Niccolò Machiavelli','How rulers gain and keep power.',1],
   ['Utopia','1516','Thomas More','An imagined island with a perfect society.',1]]],
  ['Founding documents and revolutions',[
   ['Magna Carta','1215','English barons and King John','Even the king is under the law.',1],
   ['Leviathan','1651','Thomas Hobbes','Without government, life is “nasty, brutish, and short”.',1],
   ['Second Treatise of Government','1689','John Locke','Life, liberty and property; government by consent.',1],
   ['The Spirit of the Laws','1748','Montesquieu','The separation of powers.',1],
   ['The Social Contract','1762','Jean-Jacques Rousseau','“Man is born free, and everywhere he is in chains.”',1],
   ['Common Sense','1776','Thomas Paine','The pamphlet that argued for American independence.',1],
   ['The Declaration of Independence','1776','Thomas Jefferson and the Continental Congress','“All men are created equal.”',1],
   ['The Federalist Papers','1787–1788','Alexander Hamilton, James Madison and John Jay','Eighty-five essays for the U.S. Constitution.',1],
   ['The Constitution of the United States','1787','The Constitutional Convention','The supreme law of the United States and its amendments.',1],
   ['Reflections on the Revolution in France','1790','Edmund Burke','The founding text of modern conservatism.',1],
   ['Rights of Man','1791','Thomas Paine','A reply to Burke defending the Revolution.',1],
   ['A Vindication of the Rights of Woman','1792','Mary Wollstonecraft','Education and equality for women.',1]]],
  ['Ideas that shaped the 19th and 20th centuries',[
   ['Democracy in America','1835 and 1840','Alexis de Tocqueville','A Frenchman studies American democracy.',1],
   ['The Communist Manifesto','1848','Karl Marx and Friedrich Engels','“Workers of the world, unite!”',1],
   ['On Liberty','1859','John Stuart Mill','The harm principle and free speech.',1],
   ['The Road to Serfdom','1944','Friedrich A. Hayek','Central planning as a road to tyranny.',0],
   ['The Open Society and Its Enemies','1945','Karl Popper','Against Plato, Hegel and Marx.',0],
   ['The Origins of Totalitarianism','1951','Hannah Arendt','How Nazism and Stalinism rose.',0],
   ['The Conservative Mind','1953','Russell Kirk','The tradition of conservative thought.',0],
   ['The Wretched of the Earth','1961','Frantz Fanon','Colonialism and liberation.',0],
   ['Rules for Radicals','1971','Saul Alinsky','A handbook for community organizing.',0],
   ['A Theory of Justice','1971','John Rawls','Justice as fairness behind a “veil of ignorance”.',0],
   ['Anarchy, State, and Utopia','1974','Robert Nozick','The case for a minimal state.',0]]],
  ['Freedom and civil rights',[
   ['Narrative of the Life of Frederick Douglass','1845','Frederick Douglass','An escaped slave tells his life.',1],
   ['Civil Disobedience','1849','Henry David Thoreau','Why a citizen may refuse an unjust law.',1],
   ['Up from Slavery','1901','Booker T. Washington','From slavery to founding Tuskegee.',1],
   ['The Souls of Black Folk','1903','W. E. B. Du Bois','“The problem of the twentieth century is the problem of the color-line.”',1],
   ['Letter from Birmingham Jail','1963','Martin Luther King Jr.','Why the movement could not wait.',0],
   ['The Fire Next Time','1963','James Baldwin','Two essays on race in America.',0],
   ['The Autobiography of Malcolm X','1965','Malcolm X with Alex Haley','A life of transformation.',0],
   ['The Feminine Mystique','1963','Betty Friedan','The “problem that has no name”.',0],
   ['Long Walk to Freedom','1994','Nelson Mandela','Prison to presidency.',0],
   ['I Am Malala','2013','Malala Yousafzai','A girl who stood up for education.',0]]],
  ['Modern politics and power',[
   ['The Anti-Federalist Papers','1787–1788','Brutus, Cato, Centinel and other writers','The essays that argued against the Constitution and won the Bill of Rights.',0],
   ['The Best and the Brightest','1972','David Halberstam','How America went into Vietnam.',0],
   ['All the President’s Men','1974','Carl Bernstein and Bob Woodward','The Watergate investigation.',0],
   ['The End of History and the Last Man','1992','Francis Fukuyama','Liberal democracy as the end point?',0],
   ['The Clash of Civilizations','1996','Samuel P. Huntington','Culture as the source of future conflict.',0],
   ['Why Nations Fail','2012','Daron Acemoglu and James A. Robinson','Institutions decide prosperity.',0],
   ['Capital in the Twenty-First Century','2013','Thomas Piketty','Inequality over three centuries.',0],
   ['Hillbilly Elegy','2016','J. D. Vance','A memoir of family and Appalachian culture.',0],
   ['How Democracies Die','2018','Steven Levitsky and Daniel Ziblatt','Warning signs for democracies.',0]]],
  ['Law and justice',[
   ['The Code of Hammurabi','c. 1754 BC','Hammurabi of Babylon','One of the oldest written law codes: “an eye for an eye”.',1],
   ['The Institutes of Justinian','533','Emperor Justinian I','The Roman law textbook behind most of Europe’s law.',1],
   ['Commentaries on the Laws of England','1765–1769','William Blackstone','The book early American lawyers learned from.',1],
   ['The Common Law','1881','Oliver Wendell Holmes Jr.','“The life of the law has not been logic: it has been experience.”',1],
   ['Gideon’s Trumpet','1964','Anthony Lewis','The case that gave the poor a right to a lawyer.',0],
   ['Just Mercy','2014','Bryan Stevenson','A lawyer defends the condemned in Alabama.',0],
   ['The New Jim Crow','2010','Michelle Alexander','Mass incarceration in America.',0]]]],
 history:[
  ['World history',[
   ['The Histories','c. 430 BC','Herodotus','The Persian Wars and the world around them: “the father of history”.',1],
   ['History of the Peloponnesian War','c. 400 BC','Thucydides','Athens against Sparta.',1],
   ['The History of the Decline and Fall of the Roman Empire','1776–1789','Edward Gibbon','Rome’s long fall.',1],
   ['The Muqaddimah','1377','Ibn Khaldun','An introduction to history and how societies rise and fall.',0],
   ['Guns, Germs, and Steel','1997','Jared Diamond','Why some societies conquered others.',0],
   ['Sapiens','2011','Yuval Noah Harari','A brief history of humankind.',0],
   ['The Silk Roads','2015','Peter Frankopan','World history seen from the East.',0],
   ['SPQR','2015','Mary Beard','A history of ancient Rome.',0]]],
  ['American history',[
   ['Battle Cry of Freedom','1988','James M. McPherson','The Civil War era.',0],
   ['A People’s History of the United States','1980','Howard Zinn','History told from below.',0],
   ['The Warmth of Other Suns','2010','Isabel Wilkerson','The Great Migration.',0],
   ['1776','2005','David McCullough','The year of the Revolution.',0],
   ['Team of Rivals','2005','Doris Kearns Goodwin','Lincoln and his cabinet.',0],
   ['Bury My Heart at Wounded Knee','1970','Dee Brown','The American West from the Native side.',0]]],
  ['War and conflict',[
   ['On War','1832','Carl von Clausewitz','“War is the continuation of politics by other means.”',1],
   ['The Guns of August','1962','Barbara W. Tuchman','The first month of World War I.',0],
   ['The Rise and Fall of the Third Reich','1960','William L. Shirer','Nazi Germany.',0],
   ['Night','1956','Elie Wiesel','A boy in Auschwitz and Buchenwald.',0],
   ['The Diary of a Young Girl','1947','Anne Frank','Two years in hiding in Amsterdam.',0],
   ['Band of Brothers','1992','Stephen E. Ambrose','Easy Company from Normandy to the Eagle’s Nest.',0]]]],
 bio:[
  ['Biography and memoir',[
   ['Confessions','c. 400','Augustine of Hippo','The first great autobiography.',1],
   ['The Autobiography of Benjamin Franklin','1791','Benjamin Franklin','Printer, scientist and founder.',1],
   ['Incidents in the Life of a Slave Girl','1861','Harriet Jacobs','A woman’s escape from slavery.',1],
   ['The Story of My Life','1903','Helen Keller','Deaf and blind, she learns to speak to the world.',1],
   ['I Know Why the Caged Bird Sings','1969','Maya Angelou','Childhood in Arkansas and California.',0],
   ['The Autobiography of Martin Luther King, Jr.','1998','Edited by Clayborne Carson','His life in his own words.',0],
   ['Long Walk to Freedom','1994','Nelson Mandela','From Qunu to the presidency.',0],
   ['Educated','2018','Tara Westover','From a survivalist family to a Cambridge PhD.',0],
   ['Becoming','2018','Michelle Obama','From Chicago’s South Side to the White House.',0],
   ['Born a Crime','2016','Trevor Noah','Growing up in apartheid South Africa.',0],
   ['Alexander Hamilton','2004','Ron Chernow','The biography behind the musical.',0],
   ['Einstein: His Life and Universe','2007','Walter Isaacson','The life of the physicist.',0]]]],
 mind:[
  ['Philosophy',[
   ['Tao Te Ching','c. 400 BC','Laozi','The way that can be told is not the eternal way.',1],
   ['Apology, Crito and Phaedo','c. 399–360 BC','Plato','The trial and death of Socrates.',1],
   ['Nicomachean Ethics','c. 340 BC','Aristotle','Virtue and the good life.',1],
   ['Meditations','c. 170–180','Marcus Aurelius','A Roman emperor’s private Stoic notebook.',1],
   ['Meditations on First Philosophy','1641','René Descartes','“I think, therefore I am.”',1],
   ['Ethics','1677','Baruch Spinoza','God, nature and the mind in geometric order.',1],
   ['Critique of Pure Reason','1781','Immanuel Kant','What can we know?',1],
   ['Thus Spoke Zarathustra','1883–1885','Friedrich Nietzsche','The Übermensch and the death of God.',1],
   ['The Second Sex','1949','Simone de Beauvoir','“One is not born, but rather becomes, a woman.”',0],
   ['Man’s Search for Meaning','1946','Viktor E. Frankl','Finding purpose in a concentration camp.',0]]],
  ['Psychology',[
   ['The Principles of Psychology','1890','William James','The founding American psychology text.',1],
   ['The Interpretation of Dreams','1899','Sigmund Freud','Dreams as wish fulfilment.',1],
   ['Psychological Types','1921','Carl Jung','Introverts, extraverts and the functions of the mind.',0],
   ['Influence: The Psychology of Persuasion','1984','Robert B. Cialdini','Six principles of persuasion.',0],
   ['Emotional Intelligence','1995','Daniel Goleman','Why it can matter more than IQ.',0],
   ['Flow','1990','Mihaly Csikszentmihalyi','The psychology of optimal experience.',0],
   ['Thinking, Fast and Slow','2011','Daniel Kahneman','Two systems of thought and their biases.',0],
   ['The Body Keeps the Score','2014','Bessel van der Kolk','Trauma and healing.',0],
   ['Mindset','2006','Carol S. Dweck','Fixed and growth mindsets.',0]]],
  ['Self-help and growth',[
   ['As a Man Thinketh','1903','James Allen','Thoughts shape character and life.',1],
   ['The Power of Positive Thinking','1952','Norman Vincent Peale','Optimism as practice.',0],
   ['The Four Agreements','1997','Don Miguel Ruiz','A Toltec code for living.',0],
   ['The Power of Now','1997','Eckhart Tolle','Living in the present moment.',0],
   ['Daring Greatly','2012','Brené Brown','Vulnerability as courage.',0],
   ['Deep Work','2016','Cal Newport','Focus in a distracted world.',0],
   ['Grit','2016','Angela Duckworth','Passion and perseverance.',0]]]],
 religion:[
  ['Sacred texts and spiritual classics',[
   ['The Bible (King James Version)','1611','Many authors; translated by King James’s scholars','The Christian scriptures in the English that shaped the language.',1],
   ['The Quran (translations)','7th century','Revealed to the Prophet Muhammad','The holy book of Islam; read it in Arabic and in many translations.',1],
   ['The Torah and the Hebrew Bible','c. 1000–200 BC','Many authors','The scriptures of Judaism.',0],
   ['The Bhagavad Gita','c. 400 BC–200 AD','From the Mahabharata','Krishna counsels Arjuna on duty and devotion.',1],
   ['The Dhammapada','c. 3rd century BC','Sayings of the Buddha','Verses on the path to awakening.',1],
   ['The Upanishads','c. 800–200 BC','Vedic sages','Self and ultimate reality in Hindu thought.',1],
   ['Guru Granth Sahib','1604','Sikh Gurus','The living scripture of Sikhism.',0],
   ['The Confessions of Saint Augustine','c. 400','Augustine of Hippo','A soul’s journey to faith.',1],
   ['The Imitation of Christ','c. 1418–1427','Thomas à Kempis','The devotional classic.',1],
   ['The Masnavi','1258–1273','Jalal al-Din Rumi','Sufi poetry of love and the divine.',0],
   ['Mere Christianity','1952','C. S. Lewis','The case for Christian belief.',0],
   ['Siddhartha','1922','Hermann Hesse','A young man’s search for enlightenment in the Buddha’s time.',1]]]],
 science:[
  ['Science',[
   ['Elements','c. 300 BC','Euclid','The geometry textbook used for two thousand years.',1],
   ['On the Revolutions of the Heavenly Spheres','1543','Nicolaus Copernicus','The Sun at the centre.',0],
   ['Dialogue Concerning the Two Chief World Systems','1632','Galileo Galilei','The trial-making book.',0],
   ['Principia (Mathematical Principles of Natural Philosophy)','1687','Isaac Newton','The laws of motion and gravity.',1],
   ['On the Origin of Species','1859','Charles Darwin','Evolution by natural selection.',1],
   ['Relativity: The Special and General Theory','1916','Albert Einstein','Einstein explains relativity to everyone.',1],
   ['The Double Helix','1968','James D. Watson','The race to find DNA’s structure (and the work of Rosalind Franklin it relied on).',0],
   ['Cosmos','1980','Carl Sagan','A personal voyage through the universe.',0],
   ['A Brief History of Time','1988','Stephen Hawking','Black holes and the Big Bang for everyone.',0],
   ['The Selfish Gene','1976','Richard Dawkins','Evolution from the gene’s point of view.',0],
   ['The Immortal Life of Henrietta Lacks','2010','Rebecca Skloot','The woman behind the HeLa cells.',0],
   ['The Gene: An Intimate History','2016','Siddhartha Mukherjee','The story of heredity.',0]]],
  ['Nature and the environment',[
   ['Walden','1854','Henry David Thoreau','Two years in a cabin by a pond.',1],
   ['My First Summer in the Sierra','1911','John Muir','The founder of the Sierra Club in Yosemite.',1],
   ['A Sand County Almanac','1949','Aldo Leopold','The land ethic.',0],
   ['Silent Spring','1962','Rachel Carson','Pesticides and the start of the environmental movement.',0],
   ['The Sixth Extinction','2014','Elizabeth Kolbert','Humans and the loss of species.',0],
   ['The Hidden Life of Trees','2015','Peter Wohlleben','How trees feel and communicate.',0]]],
  ['Mathematics, computing and technology',[
   ['Liber Abaci','1202','Leonardo of Pisa (Fibonacci)','Brought Hindu-Arabic numerals, and the Fibonacci sequence, to Europe.',0],
   ['An Investigation of the Laws of Thought','1854','George Boole','The algebra of logic behind every computer.',1],
   ['Flatland','1884','Edwin A. Abbott','A square in a two-dimensional world.',1],
   ['Computing Machinery and Intelligence','1950','Alan Turing','The paper that proposed the Turing test.',0],
   ['Gödel, Escher, Bach','1979','Douglas R. Hofstadter','Minds, loops and meaning.',0],
   ['The Art of Computer Programming','1968–','Donald E. Knuth','The bible of algorithms.',0],
   ['Hackers: Heroes of the Computer Revolution','1984','Steven Levy','The people who made the PC.',0],
   ['The Innovators','2014','Walter Isaacson','From Ada Lovelace to the internet.',0],
   ['Life 3.0','2017','Max Tegmark','Being human in the age of AI.',0],
   ['Weapons of Math Destruction','2016','Cathy O’Neil','How algorithms can deepen inequality.',0]]]],
 living:[
  ['Health, food and travel',[
   ['Mrs. Beeton’s Book of Household Management','1861','Isabella Beeton','The Victorian kitchen and home bible.',1],
   ['The Boston Cooking-School Cook Book','1896','Fannie Merritt Farmer','Level measurements in American recipes.',1],
   ['The Joy of Cooking','1931','Irma S. Rombauer','America’s kitchen classic.',0],
   ['Mastering the Art of French Cooking','1961','Julia Child, Louisette Bertholle and Simone Beck','French cooking for American kitchens.',0],
   ['Salt, Fat, Acid, Heat','2017','Samin Nosrat','The four elements of good cooking.',0],
   ['The Omnivore’s Dilemma','2006','Michael Pollan','Where our food comes from.',0],
   ['Travels','c. 1355','Ibn Battuta','Thirty years across Africa, Asia and the Middle East.',0],
   ['The Travels of Marco Polo','c. 1300','Marco Polo and Rustichello','A Venetian at the court of Kublai Khan.',1],
   ['On the Road','1957','Jack Kerouac','Across America, the Beat way.',0],
   ['Into the Wild','1996','Jon Krakauer','A young man walks into Alaska.',0]]],
  ['Arts, music and film',[
   ['The Lives of the Artists','1550','Giorgio Vasari','Renaissance artists’ lives: the first art history.',1],
   ['The Story of Art','1950','E. H. Gombrich','The best-selling art history.',0],
   ['Ways of Seeing','1972','John Berger','How we look at images.',0],
   ['The Rest Is Noise','2007','Alex Ross','Listening to the twentieth century.',0],
   ['Blues People','1963','LeRoi Jones (Amiri Baraka)','Black music in white America.',0],
   ['Chronicles: Volume One','2004','Bob Dylan','A songwriter’s memoir.',0],
   ['Save the Cat!','2005','Blake Snyder','How films are structured.',0],
   ['The Hero with a Thousand Faces','1949','Joseph Campbell','The hero’s journey behind myths and films.',0]]],
  ['Humor and sports',[
   ['The Pickwick Papers','1836','Charles Dickens','Mr Pickwick and his club’s travels.',1],
   ['Three Men in a Boat','1889','Jerome K. Jerome','A comic boating trip on the Thames.',1],
   ['A Confederacy of Dunces','1980','John Kennedy Toole','Ignatius J. Reilly in New Orleans.',0],
   ['Catch-22','1961','Joseph Heller','The rule you can never escape.',0],
   ['Me Talk Pretty One Day','2000','David Sedaris','Comic essays.',0],
   ['The Boys in the Boat','2013','Daniel James Brown','The 1936 U.S. Olympic rowing crew.',0],
   ['Seabiscuit','2001','Laura Hillenbrand','The racehorse who lifted Depression America.',0],
   ['I Never Had It Made','1972','Jackie Robinson','The autobiography of the man who broke baseball’s colour line.',0],
   ['Open','2009','Andre Agassi','A tennis champion’s honest memoir.',0]]]],
 study:[
  ['Reference: dictionaries and encyclopedias',[
   ['A Dictionary of the English Language','1755','Samuel Johnson','The first great English dictionary.',0],
   ['An American Dictionary of the English Language','1828','Noah Webster','American spelling and words.',0],
   ['Roget’s Thesaurus','1852','Peter Mark Roget','Words grouped by meaning.',1],
   ['Encyclopædia Britannica, 11th edition','1910–1911','Many contributors','The famous edition, now free.',1],
   ['The Elements of Style','1918','William Strunk Jr.','“Omit needless words.”',1],
   ['The Chicago Manual of Style','1906','University of Chicago Press','The editors’ rulebook.',0]]],
  ['Study, textbooks and writing',[
   ['How to Read a Book','1940','Mortimer J. Adler','Reading actively, at four levels.',0],
   ['On Writing','2000','Stephen King','A memoir of the craft.',0],
   ['Bird by Bird','1994','Anne Lamott','Writing and life, short assignment by short assignment.',0],
   ['Make It Stick','2014','Peter C. Brown, Henry L. Roediger III and Mark A. McDaniel','The science of learning that lasts.',0],
   ['How to Solve It','1945','George Pólya','A method for solving math problems.',0],
   ['Free textbooks: OpenStax','2012–','Rice University','Free, peer-reviewed college textbooks to read online or download.',0,'https://openstax.org/subjects']]],
  ['Learning languages',[
   ['Fluent Forever','2014','Gabriel Wyner','How to learn any language and remember it.',0],
   ['Assimil series','1929–','Alphonse Chérel and successors','Learn a language a lesson a day.',0],
   ['Madrigal’s Magic Key to Spanish','1953','Margarita Madrigal','Spanish through the thousands of words it shares with English.',0],
   ['Genki: An Integrated Course in Elementary Japanese','1999','Eri Banno and others','The standard beginner’s Japanese text.',0],
   ['Mastering Arabic','1990','Jane Wightwick and Mahmoud Gaafar','Modern Standard Arabic for beginners.',0]]]]};
 const $=id=>document.getElementById(id); const say=m=>{ try{ toast(m); }catch(_){ } };
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const getLS=(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(_){ return d; } }, putLS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(_){ } };
 const enc=encodeURIComponent;
 const NOA=/many|anonymous|poets|storytellers|sages|revealed|from the|sayings|gurus|convention|congress|press|university|contributors|disciples|attributed|edited|barons|of babylon|emperor|scholars|writers/i;
 const clean=t=>t.replace(/\s*\(.*?\)/g,'').replace(/,\s*Volume.*$/i,'').replace(/^Free textbooks:\s*/,'').trim();
 const lastName=a=>{ if(NOA.test(a)) return ''; const first=a.split(/ and | with |,/)[0].replace(/\(.*?\)/g,'').trim(); const w=first.split(/\s+/); let l=w[w.length-1]||''; if(/^(Jr\.?|Sr\.?|II|III|IV)$/.test(l)&&w.length>1) l=w[w.length-2]; return l; };
 const GUT=q=>'https://www.gutenberg.org/ebooks/search/?query='+enc(q), OLS=q=>'https://openlibrary.org/search?q='+enc(q), WCS=q=>'https://search.worldcat.org/search?q='+enc(q), LVX=q=>'https://archive.org/details/librivoxaudio?query='+enc(q);
 function bookCard([t,y,a,w,free,url]){ const q=clean(t)+(lastName(a)?' '+lastName(a):'');
  if(url) return [t+' · '+y,a+'. '+w,'Open '+t,url];
  return free?[t+' · '+y,a+'. '+w+' Free to read: in the public domain in the United States.','Read free · Project Gutenberg',GUT(q),[['Open Library',OLS(q)],['LibriVox audiobook',LVX(clean(t))]]]
   :[t+' · '+y,a+'. '+w,'Open Library · read, borrow or find',OLS(q),[['WorldCat · a library near you',WCS(q)]]]; }
 /* the world's libraries and databases: each one a card, and each one searched from the box at the top */
 const WORLD=[
  ['Open Library','https://openlibrary.org/search?q=%s','Internet Archive’s catalogue of every book: millions to read or borrow free with a free account.'],
  ['Project Gutenberg','https://www.gutenberg.org/ebooks/search/?query=%s','Over 70,000 free ebooks whose U.S. copyright has ended.'],
  ['Internet Archive','https://archive.org/search?query=%s','Books, magazines, films, music and old web pages: a library of everything.'],
  ['Standard Ebooks','https://standardebooks.org/ebooks?query=%s','Public-domain classics, carefully proofread and beautifully formatted, free.'],
  ['LibriVox audiobooks','https://archive.org/details/librivoxaudio?query=%s','Free public-domain audiobooks read by volunteers.'],
  ['Wikisource','https://en.wikisource.org/w/index.php?search=%s','Free texts: poems, speeches, laws, letters and books.'],
  ['HathiTrust Digital Library','https://catalog.hathitrust.org/Search/Home?lookfor=%s','Seventeen million volumes digitized from research libraries.'],
  ['Library of Congress','https://www.loc.gov/books/?q=%s','The U.S. national library: books, manuscripts and the World Digital Library.'],
  ['WorldCat','https://search.worldcat.org/search?q=%s','Find any book in a library near you, across tens of thousands of libraries.'],
  ['Google Books','https://www.google.com/search?tbm=bks&q=%s','Search inside millions of books; free previews and full public-domain texts.'],
  ['Digital Public Library of America','https://dp.la/search?q=%s','America’s libraries, archives and museums in one search.'],
  ['Europeana','https://www.europeana.eu/en/search?query=%s','Europe’s cultural heritage: books, manuscripts, art and music.'],
  ['Trove (National Library of Australia)','https://trove.nla.gov.au/search?keyword=%s','Australian books, newspapers and archives.'],
  ['Directory of Open Access Books','https://directory.doabooks.org/discover?query=%s','Peer-reviewed academic books, free to read.'],
  ['Open Textbook Library','https://open.umn.edu/opentextbooks/textbooks?term=%s','Free college textbooks, reviewed by teachers.'],
  ['arXiv','https://arxiv.org/search/?query=%s&searchtype=all','Free research papers in physics, math, computer science and more.'],
  ['PubMed Central','https://www.ncbi.nlm.nih.gov/pmc/?term=%s','Free full-text medical and life-science research.'],
  ['Biodiversity Heritage Library','https://www.biodiversitylibrary.org/search?searchTerm=%s','Centuries of natural history books, free.'],
  ['Poetry Foundation','https://www.poetryfoundation.org/search?query=%s','Thousands of poems and poets.'],
  ['Goodreads','https://www.goodreads.com/search?q=%s','Reviews, ratings and reading lists from readers.'],
  ['Bookshop.org','https://bookshop.org/search?keywords=%s','Buy a book and support independent bookstores.'],
  ['OverDrive · Libby','https://www.overdrive.com/search?q=%s','Borrow ebooks and audiobooks with your public library card.']];
 const NATIONAL=[
  ['British Library','https://www.bl.uk/','The U.K. national library: Magna Carta, Shakespeare’s First Folio and 170 million items.'],
  ['Gallica (Bibliothèque nationale de France)','https://gallica.bnf.fr/','Millions of French books, maps and manuscripts, free.'],
  ['Deutsche Digitale Bibliothek','https://www.deutsche-digitale-bibliothek.de/','Germany’s libraries, archives and museums online.'],
  ['National Diet Library, Japan','https://www.ndl.go.jp/en/','Japan’s national library and its digital collections.'],
  ['Perseus Digital Library','https://www.perseus.tufts.edu/hopper/','Greek and Latin classics with translations.'],
  ['Chinese Text Project','https://ctext.org/','Classical Chinese texts with English translations.'],
  ['Internet Sacred Text Archive','https://sacred-texts.com/','Free scriptures and sacred texts of the world’s traditions.'],
  ['StoryWeaver','https://storyweaver.org.in/','Free children’s books in hundreds of languages.'],
  ['JSTOR Open Content','https://www.jstor.org/open/','Free journal articles and open-access books.']];
 const libCards=[
  ['Search the world: free books and catalogues',WORLD.slice(0,10).map(([n,u,d])=>[n,d,'Open '+n,u.split('?')[0].replace(/\/search\/?$|\/ebooks$|\/w\/index\.php$|\/Search\/Home$/,'/')])],
  ['Research, study and reviews',WORLD.slice(10).map(([n,u,d])=>[n,d,'Open '+n,u.split('?')[0]])],
  ['National and world libraries',NATIONAL.map(([n,u,d])=>[n,d,'Open '+n,u])]];
 const CABS=[['classics','📜','Classics'],['mystery','🕵️','Mystery & thrillers'],['romance','💘','Romance'],['scifi','🚀','Science fiction'],['fantasy','🐉','Fantasy'],['horror','👻','Horror'],['historical','🏰','Historical & adventure'],['literary','✒️','Literary fiction'],['kids','🧸','Children & young adult'],['comics','💬','Graphic novels'],['poetry','🪶','Poetry, plays & stories'],['world','🌍','World literature'],['business','💼','Business & economics'],['politics','🏛','Politics, government & law'],['history','🕰','History'],['bio','👤','Biography & memoir'],['mind','🤔','Philosophy & psychology'],['religion','🙏','Religion & sacred texts'],['science','🔬','Science, math & tech'],['living','🍳','Food, travel, arts & sports'],['study','🎓','Study & reference']];
 const cab=CABS.map(([k,ic,name])=>[k,ic,name,(D[k]||[]).map(([dn,books])=>[dn,books.map(bookCard)])]).concat([['libs','🏛️','World libraries',libCards]]);
 /* MY READING LIST: 📌 on any book cycles Want to read → Reading now → Finished → off. Kept on this browser and, signed in, on the account. */
 const RL='kanin-reading', ST=['📌 Add to my list','📌 Want to read','📖 Reading now','✅ Finished'];
 const rl=()=>getLS(RL,{})||{};
 const keyOf=c=>String(c[0]).split(' · ')[0];
 let syncT=0; function syncRL(){ clearTimeout(syncT); syncT=setTimeout(()=>{ try{ if(window.KACCT&&KACCT.signedIn){ const r=rl(); const o={}; Object.keys(r).sort((a,b)=>(r[b].t||0)-(r[a].t||0)).slice(0,200).forEach(k=>{ o[k]=r[k]; }); KACCT.savePlay({reading:o}); } }catch(_){ } },2500); }
 addEventListener('kanin-acct',()=>{ try{ const a=KACCT.signedIn&&KACCT.account; const ar=a&&a.play&&a.play.reading; if(!ar) return; const r=rl(); let ch=false; Object.keys(ar).forEach(k=>{ if(!r[k]||(ar[k].t||0)>(r[k].t||0)){ r[k]=ar[k]; ch=true; } }); if(ch){ putLS(RL,r); const lv=$('kBooks')&&$('kBooks').querySelector('.pLive'); if(lv) live(lv); } }catch(_){ } });
 /* the panel at the top: search the world's libraries, our own books, my reading list and the book of the day */
 const ALLB=[]; CABS.forEach(([k])=>(D[k]||[]).forEach(([dn,books])=>books.forEach(b=>ALLB.push(b))));
 let BKQ='';
 function live(el){ const r=rl(); const ks=Object.keys(r); const n=[0,0,0,0]; ks.forEach(k=>{ n[r[k].s||0]++; }); const day=Math.floor(Date.now()/864e5); const bd=ALLB[(day*7919)%ALLB.length]; const bc=bookCard(bd);
  const q0=BKQ;
  el.innerHTML='<div class="pPanel"><b class="bkH">🔎 Search every library in the world</b><input type="search" id="bkQ" placeholder="A title, an author or a subject: Toni Morrison, stoicism, French cooking…" aria-label="Search the world’s libraries" value="'+esc(q0)+'"><div class="bkLinks">'+WORLD.map(([nm,u])=>'<a class="bkA" data-u="'+esc(u)+'" href="'+esc(u.split('?')[0])+'" target="_blank" rel="noopener">'+esc(nm)+' ↗</a>').join('')+'</div><p class="pNote">Type, then tap a library: each one opens its own search for your words in a new tab.</p></div>'+
   '<div class="bkTwo"><div class="pPanel"><b class="bkH">📖 Book of the day</b><h3 style="margin:6px 0 2px">'+esc(bc[0])+'</h3><p style="margin:0 0 6px">'+esc(bc[1])+'</p><a href="'+esc(bc[3])+'" target="_blank" rel="noopener">'+esc(bc[2])+' ↗</a></div>'+
   '<div class="pPanel"><b class="bkH">📚 Our own books</b><p class="pNote" style="margin:4px 0 8px">Write, read and keep your own: the books made here sit beside the world’s.</p><div class="pRow"><button type="button" data-p="own" data-v="make" data-noul>✍️ Make a story</button><button type="button" data-p="own" data-v="sb" data-noul>📖 Storybook</button><button type="button" data-p="own" data-v="lib" data-noul>🗂 Story library</button><button type="button" data-p="own" data-v="know" data-noul>🎓 Knowledge library</button><button type="button" data-p="own" data-v="mine" data-noul>💾 My library</button></div></div></div>'+
   '<div class="pPanel"><b class="bkH">📌 My reading list</b> <span class="pNote">📌 '+n[1]+' want to read · 📖 '+n[2]+' reading now · ✅ '+n[3]+' finished'+(window.KACCT&&KACCT.signedIn?' · kept on your account':' · on this browser (sign in to keep it on your page)')+'</span>'+
   (ks.length?'<div class="bkList">'+ks.sort((a,b)=>(r[b].t||0)-(r[a].t||0)).slice(0,18).map(k=>'<span class="bkItem">'+ST[r[k].s||0].split(' ')[0]+' '+esc(k)+'</span>').join('')+'</div>':'<p class="pNote" style="margin:6px 0 0">Tap 📌 Add to my list on any book below.</p>')+'</div>';
  const inp=el.querySelector('#bkQ'); const upd=()=>{ BKQ=inp.value; const q=inp.value.trim(); el.querySelectorAll('.bkA').forEach(a=>{ a.href=q?a.dataset.u.replace('%s',enc(q)):a.dataset.u.split('?')[0]; }); }; inp.addEventListener('input',upd); upd(); }
 const P=KPLAT({id:'kBooks',icon:'📚',short:'Books',find:'Books & Literature: every genre, dated classics, the world’s libraries',title:'📚 Books & Literature',
  sub:'Every genre and section people look up to read and study, with the great books of each and the year each first came out: classics, mystery, romance, science fiction, fantasy, horror, history, children’s and young adult, poetry and plays, world literature, business, politics and law, philosophy, religion, science and more. Free books open on Project Gutenberg; the rest on Open Library and WorldCat, and the search box reaches the world’s libraries.',
  ph:'a title, an author, a genre or a year: Austen, 1776, dragons…',
  foot:'Years are first publication. “Free to read” means the book is in the public domain in the United States (published before 1931, or released by its author); elsewhere the rules can differ. Open Library lends books with a free account; WorldCat finds a copy in a library near you. Descriptions are ours.',
  bg:'radial-gradient(ellipse at 20% 0%,#3a2a12 0%,#1a1030 45%,#07081c 100%)',acc:'#ffcf6b',cab,
  btns:[['rl',c=>{ const s=(rl()[keyOf(c)]||{}).s||0; return ST[s]; }]],
  css:`#kBooks .bkH{font:900 16px system-ui,sans-serif;color:#ffcf6b}
#kBooks .bkLinks{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
#kBooks .bkA{display:inline-flex;align-items:center;min-height:38px;padding:0 12px;border-radius:999px;background:#1d1640;border:1px solid #ffcf6b66;color:#ffe4a8;text-decoration:none;font:700 13.5px system-ui,sans-serif}
#kBooks .bkA:hover{background:#ffcf6b;color:#1a1030}
#kBooks .bkTwo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:10px}
#kBooks .bkList{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
#kBooks .bkItem{padding:4px 10px;border-radius:999px;background:rgba(255,207,107,.12);border:1px solid #ffcf6b55;font-size:13.5px}
#kBooks .pCard a{display:block}`,
  live,
  click:(e,b,k)=>{ if(k==='rl'){ const it=P.cards()[+b.dataset.i]; if(!it) return; const key=keyOf(it); const r=rl(); const s=((r[key]||{}).s||0)+1; if(s>3) delete r[key]; else r[key]={s,t:Date.now()}; putLS(RL,r); b.textContent=ST[s>3?0:s]; const lv=$('kBooks').querySelector('.pLive'); if(lv) live(lv); syncRL(); say(s>3?'Taken off your reading list: '+key:ST[s]+': '+key); return; }
   if(k==='own'){ const v=b.dataset.v; P.close(); setTimeout(()=>{ try{ if(v==='make') GOHOME(); else if(v==='sb') KRAIL.goTo('sbDock'); else if(v==='lib'){ GOHOME(); setTimeout(()=>{ const e=$('s-lib'); if(e) e.scrollIntoView({block:'start',behavior:'smooth'}); },500); } else if(v==='know') KKNOW.open(); else if(v==='mine') KRAIL.goTo('libDock'); }catch(_){ } },60); } } });
 window.KBOOKS=P;
})();

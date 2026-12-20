// Publisher house histories for Novelography's Publisher pages.
// Book lists are NOT stored here: they are derived from catalog edition
// records in index.html. Each house's `match` list holds the exact raw
// publisher strings in catalog.js that belong to it (imprints and
// co-publication strings included), so normalization is auditable and no
// edition is silently reassigned. Histories are sourced; see `sources`.
const publisherHouses=[
 {
  name:"Signet / New American Library",
  years:"1948–present",
  tagline:"Kurt Enoch and Victor Weybright's breakaway from Penguin USA: Signet for fiction, Mentor for nonfiction, “Good Reading for the Millions.”",
  history:[
   "New American Library began as Penguin Books Inc., Penguin's American branch, run by Kurt Enoch, formerly of Albatross Books in Germany, and Victor Weybright. Friction with Allen Lane in London over racier covers and more controversial titles ended the association: in 1948 Enoch and Weybright bought out Penguin's US assets, surrendered the Penguin and Pelican trademarks, and renamed the firm the New American Library of World Literature — soon just NAL. Signet carried the fiction, Mentor the nonfiction and serious list, under the motto “Good Reading for the Millions.”",
   "Signet mixed quality literary reprints with popular and pulp fiction on newsstand and drugstore spinners, and by the late 1950s NAL was the largest US paperback house; Signet and Mentor together were selling more than fifty million copies a year by 1965. Enoch's Signet Double Volumes at 50 cents and Triples at 75 cents broke the 25-cent price barrier so long novels could be issued complete, James Avati's painted covers defined the look, and Arabel Porter was a key editor. NAL added hardcover originals from 1963.",
   "Times Mirror bought NAL in 1960 and ran it autonomously; it passed to Odyssey Partners in 1983, bought E. P. Dutton in 1985, and was reintegrated into Penguin in 1987 — Signet coming home to the house it had split from forty years earlier. Since 2016 NAL proper has been nonfiction only, with Signet fiction continuing under Berkley within Penguin Random House."
  ],
  imprints:["Signet — fiction","Signet Classics (from 1959) — own numbering","Mentor — nonfiction and serious titles","Plume — trade paperbacks","Onyx and Roc — genre lines","Signet Key — young readers"],
  numbering:"One main numerical sequence with price-letter prefixes interspersed — order is by number only, so 1494, S1495, and T1496 printed in that order. Signet Classics ran its own sequence with a C plus the same price letter (CD is a 50¢ Classic, CQ a 95¢ one), and Mentor did likewise with M. In the 1970s the full form ran publisher prefix, catalog number, price suffix — 451-Q5713-095 — and the AE prefix began in 1980. A reprint could keep its number at a new price, so the letter is the price at issue, not a guarantee for every printing.",
  ladder:[["(none)","25¢"],["S","35¢"],["D","50¢"],["P","60¢"],["T","75¢"],["Q","95¢"],["Y","$1.25"],["W","$1.50"],["J","$1.95"],["AE","$2.50"]],
  ladderNote:"D and T began as the Double and Triple volumes that broke the quarter barrier. The E prefix rose within its own letter, from $1.75 upward, overlapping J chronologically — check the printed price.",
  sources:[["New American Library, Wikipedia","https://en.wikipedia.org/wiki/New_American_Library"],["BookScans, Signet checklist","https://bookscans.com/Publishers/signet/signet.htm"],["NAL, SF Encyclopedia","https://sf-encyclopedia.com/entry/new_american_library"]],
  match:["Signet / New American Library","Signet","New American Library / Signet","NAL Books","NAL Books (The Bachman Books omnibus)","New American Library / World Publishing Company","New American Library"]
 },
 {
  name:"Bantam Books",
  years:"1945–present",
  tagline:"The archetypal reprint house: hardcover bestsellers licensed for the rack, rescued by Oscar Dystel and grown into America's largest paperback publisher.",
  history:[
   "Bantam Books was founded in New York in 1945 by Walter B. Pitkin Jr., Sidney B. Kramer, and Ian and Betty Ballantine, financed by Grosset & Dunlap and Curtis Publishing. Its first list, in December 1945, was twenty reprints at 25 cents, The Great Gatsby among them. Bantam became the archetypal reprint house, licensing hardcover bestsellers and classics for two-to-seven-year paperback terms and selling them through magazine wholesalers to newsstands, drugstores, and groceries. The Ballantines left in 1952, wanting to publish paperback originals, and founded Ballantine Books.",
   "The company was failing by 1954 when Oscar Dystel, formerly of Esquire and Coronet, took over and made it profitable within about a year; when he retired as chairman in 1980, Bantam was the largest US paperback publisher, with more than fifteen percent of the market. Along the way came Bantam Classics in 1958, the first original Star Trek novels, Choose Your Own Adventure, Loveswept romances, and Bantam Spectra, the science-fiction and fantasy line launched in 1985 that published A Game of Thrones in 1996. Bantam Books v. Sullivan (1963) was a landmark censorship case.",
   "Ownership passed from Grosset & Dunlap through National General and American Financial to Bertelsmann, which took a half stake in 1977 and full ownership in 1980, then formed Bantam Doubleday Dell in 1986. After Bertelsmann bought Random House in 1998, Bantam merged with Dell, then into Ballantine Bantam Dell, before standing alone again as the Bantam imprint within Penguin Random House."
  ],
  imprints:["Bantam Classics (1958– )","Bantam Spectra (1985– ) — science fiction and fantasy","Loveswept (1983–1999) — category romance","Skylark — juvenile","Pathfinder — school and library editions"],
  numbering:"Books printed essentially in number sequence, prefixes not affecting order, though with gaps. From 1969 the catalog number formed the middle block of the ISBN and was also printed alone on the spine. In early 1975 Bantam ran out of numbers and repeated numbers from the 2000s, so duplicate numbers exist for different titles; five-digit numbering in 1976 solved it. Of its sixty-plus letter prefixes, the first letter encodes price and a second letter, in the 1960s and 1970s, often encodes genre or series — C for Classic, P for Pathfinder, Y for Modern Classic.",
  ladder:[["(none)","25¢"],["A","35¢"],["J","40¢"],["E","45¢"],["F","50¢"],["H","60¢"],["S","75¢"],["W","85¢"],["N","95¢"],["P","$1.00"],["Q","$1.25"],["R","$1.45"],["T","$1.50"],["D","$1.65"],["X","$1.75"],["Y","$1.95"],["B","$2.25"]],
  ladderNote:"Primary price prefixes after Tom Daniels's list. A is 35 cents at Bantam but 75 cents at Ace — read the letter against the publisher. Exceptions exist, and a reprint could keep its number at a new price.",
  sources:[["Bantam Books, Wikipedia","https://en.wikipedia.org/wiki/Bantam_Books"],["BookScans, Bantam checklist and prefix list","https://bookscans.com/Publishers/bantam/bantam.htm"],["Bantam Books, SF Encyclopedia","https://sf-encyclopedia.com/entry/bantam_books"]],
  match:["Bantam Books","Bantam","Bantam Spectra"]
 },
 {
  name:"Berkley Books",
  years:"1955–present",
  tagline:"Founded by two Avon men in 1955, Berkley became Putnam's paperback arm and eventually the Penguin house that absorbed Ace, Jove, and New American Library.",
  history:[
   "Berkley was founded in New York in 1955 as an independent mass-market house by Charles Byrne and Frederic Klein, both formerly at Avon; the name was coined from the founders' surnames. Editor-in-chief Thomas Dardis built a diverse list of reprints and paperback originals, especially strong in science fiction — Heinlein, and Frank Herbert's Dune novels among them. Its principal paperback line through the 1960s and 1970s was branded Berkley Medallion, overlapping plain “Berkley” on contemporaneous books with no obvious rule, so Medallion is best read as a line, not a separate company.",
   "G. P. Putnam's Sons bought Berkley in 1965, making it Putnam's paperback publisher, and Berkley added a hardcover line of its own. Jove joined in 1979, and the 1982 purchase of Grosset & Dunlap brought in the Ace and Playboy Press lists — Ace kept distinct as the science-fiction imprint, Playboy eventually absorbed. Penguin bought Putnam in 1996; after the Penguin–Random House merger, sister paperback group New American Library was merged into Berkley in 2015, reuniting Signet with the house that now also runs Ace and Jove under Penguin Random House."
  ],
  imprints:["Berkley Medallion — principal paperback line of the 1960s–70s","Berkley Diamond (1959–60) — brief 43-book line","Ace Books — science-fiction imprint since 1982 (see its own page)","Jove Books — since 1979 (see its own page)","Charter Books — mystery imprint that came with Grosset & Dunlap","New American Library — merged into Berkley in 2015"],
  numbering:"Berkley and Medallion catalog numbers carry a letter prefix denoting the price tier, with the number itself running in sequence across prefixes; reissues received new numbers at the new prefix and price, so a changed letter marks a later state. By about 1970 the letter number was embedded in the ISBN under Berkley's 0-425 prefix — S1791 appears as 0-425-01791-5.",
  ladder:[["G","35¢"],["Y","40¢"],["F","50¢"],["X","60¢"],["S","75¢"],["Z","$1.25"]],
  ladderNote:"Letter-prefix price tiers as they appear in ISFDB year lists (G/Y/F in the early 1960s through Z by 1970); the sequence number runs across prefixes.",
  sources:[["Berkley Publishing Group, Wikipedia","https://en.wikipedia.org/wiki/Berkley_Publishing_Group"],["ISFDB, Berkley year lists","https://www.isfdb.org/cgi-bin/publisheryear.cgi?245+1967"]],
  match:["Berkley Books","Berkley","Berkley Medallion","Berkley/Putnam","Berkley / G. P. Putnam's Sons","Berkley Highland"]
 },
 {
  name:"Pocket Books",
  years:"1939–present",
  tagline:"The original: Robert de Graff's 25-cent Pocket Books of 1939 created the American mass-market paperback and put it in drugstores, groceries, and terminals.",
  history:[
   "Pocket Books was founded in New York in 1939 by Robert Fair de Graff, backed by Simon & Schuster partners Richard L. Simon, M. Lincoln Schuster, and Leon Shimkin. The first ten numbered Pocket Books appeared in 1939 at 25 cents — about 4¼ by 6½ inches, glued rather than sewn, with red-dyed page edges — among them Lost Horizon, Wuthering Heights, and Bambi. Sold through magazine distribution in drugstores, groceries, and terminals rather than bookstores, they sold more than 1.5 million copies by the end of 1939 and some 17 million within two years. The kangaroo logo, Gertrude, was drawn by Frank Lieberman and named for his mother-in-law.",
   "De Graff sold Pocket to Marshall Field III in 1944; after Field's death, Leon Shimkin and James M. Jacobson bought it in 1957, and Simon & Schuster acquired it outright in 1966. It remains a Simon & Schuster division. Pocket's later identity ran to popular and media tie-in fiction, above all Star Trek, whose license it took from Bantam in 1979 and published in hundreds of novels before the line gradually moved to Gallery Books from 2017. Its science-fiction line Timescape, run by David G. Hartwell in the early 1980s, was prestigious and award-winning but folded in the downturn."
  ],
  imprints:["Cardinal Edition (from 1951) — 35¢ longer-book line, gold spine; GC Giant Cardinals at 50¢","Permabooks / Perma — acquired from Doubleday in 1954","Timescape Books (1981–1985) — science-fiction line edited by David G. Hartwell","Pocket Star Books — media tie-ins","Washington Square Press, Archway, Wanderer — later lines"],
  numbering:"Plain sequential numbers from #1 in 1939; the number identifies the title and generally stayed unchanged across reprintings even when the cover changed. The exception is the 2000 series, which marks a later printing of the corresponding lower number — 2283 is a later printing of 283. The 6000 series held 35¢ books after 1960, Cardinal having been the earlier 35¢ label. Pocket usually printed its printing data on the copyright page, and modern copies use a number line ending in 1 for a first printing.",
  ladder:[["(plain number)","25¢"],["Cardinal C-","35¢"],["Giant Cardinal GC-","50¢"],["6000 series","35¢"],["Perma M-3000","25¢"],["Perma M-4000","35¢"]],
  ladderNote:"Series and price tiers of the classic era; 1960s five-digit numbers also appear price-led in records (50126 at 50¢, 75048 at 75¢), a useful clue rather than a documented official code.",
  sources:[["Smithsonian Magazine, the paperback revolution","https://www.smithsonianmag.com/arts-culture/the-revolutionary-effect-of-the-paperback-book-36209689/"],["BookScans, Pocket Books checklist","https://bookscans.com/Publishers/pb/pb.htm"],["Timescape Books, SF Encyclopedia","https://sf-encyclopedia.com/entry/timescape_books"]],
  match:["Pocket Books","Pocket Books / Timescape","Pocket Star Books"]
 },
 {
  name:"Dell",
  years:"Paperbacks from 1943 · independent to 1976",
  tagline:"George Delacorte's mapbacks put a scene-of-the-crime map on every back cover; Dell was the third great rack line, after Pocket and Avon.",
  history:[
   "Dell Publishing was founded in 1921 by George T. Delacorte Jr. with ten thousand dollars, two employees, and one magazine, and grew into a magazine, pulp, and comics empire. Dell Books, its paperback line, was created with Lloyd E. Smith of Western Publishing — Dell needed Western's paper, Western needed printing work — and entered paperback publishing in 1943, when only Pocket and Avon preceded it among the major mass-market lines.",
   "Early Dells are the famous mapbacks: airbrushed covers, an eye-in-keyhole colophon, character lists, and a “Scene of the Crime” map of the story's setting on the back cover, mainly on mysteries but also westerns, romance, and science fiction. Dell sold twenty-five million books in 1949, though it was notorious for silent abridgements, drawing an FTC complaint in 1953. Editor-in-chief Frank Taylor, from 1952, modernized the design and launched Laurel Editions classics and Dell First Editions, a paperback-original line publishing John D. MacDonald, Fredric Brown, Jim Thompson, and Elmore Leonard. The 1951 Dell Ten Cent Books — thirty-six 64-page novelettes at a dime — were a failed experiment.",
   "Dell remained independent until Doubleday bought it in 1976. Bertelsmann's purchase of Doubleday in 1986 formed Bantam Doubleday Dell; after the Random House purchase, Bantam and Dell merged in 1999, and the Dell name continued within Ballantine Bantam Dell and Penguin Random House, no longer an independent house. Dell Magazines was sold off separately in the 1990s."
  ],
  imprints:["Dell First Editions — paperback originals","Laurel Editions and Laurel Leaf Library — classics","Yearling Books — children's","Delacorte Press — hardcovers","Dell Candlelight — romance","Abyss Books — horror"],
  numbering:"Before June 1962, numbers ran in printing sequence and reprints often took a new number, commonly the old number plus 1000, under the same cover art. In June 1962 Dell replaced that with four-digit “IBM” numbers assigned alphabetically by title — Abstract Painting was #0012, Young Lovers #9856 — so the number says nothing about chronology, and it stayed with the title through reprints unless the title changed. Five-digit IBM numbers followed in 1977, incorporated into the ISBN. Candlelight romances carried both a series number in printing order and a regular Dell number.",
  ladder:[["(none)","25¢"],["D","35¢"],["R","40¢"],["F","50¢"]],
  ladderNote:"Pre-1962 main-line price letters. The Dell First Edition series used a separate code — A 25¢, B 35¢, C 50¢ — and post-1962 IBM numbers encode title alphabetization, not price.",
  sources:[["Dell Books, Wikipedia","https://en.wikipedia.org/wiki/Dell_Books"],["BookScans, Dell checklist","https://bookscans.com/Publishers/dell/dell.htm"],["ABAA, Dell mapbacks","https://www.abaa.org/articles/dell-mapbacks"]],
  match:["Dell","Dell Books"]
 },
 {
  name:"Ballantine Books",
  years:"1952–present · Del Rey from 1977",
  tagline:"Ian and Betty Ballantine's experiment in simultaneous hardcover and paperback publication, home of the authorized Tolkien and, later, Del Rey.",
  history:[
   "Ballantine Books was founded in New York in 1952 by Ian Ballantine — who had run Penguin's American branch and co-founded Bantam in 1945 — and Betty Ballantine, and was run from their apartment for its first six months. Their innovation was simultaneous hardcover and paperback publication: the first book, Cameron Hawley's Executive Suite, appeared as a $3.00 Houghton Mifflin hardcover alongside a 35-cent Ballantine paperback, which sold hundreds of thousands of copies without hurting hardcover sales — evidence that the cheap edition publicized rather than cannibalized the expensive one. The early science-fiction list was prestigious and rich in originals: The Space Merchants, Fahrenheit 451, Childhood's End, and More Than Human all appeared in 1953, many under Richard Powers covers.",
   "After Ace's unauthorized 75-cent Lord of the Rings in 1965, Ballantine issued the authorized Hobbit and the revised-text Lord of the Rings at 95 cents, with Tolkien's back-cover appeal to buy that edition only. Its success led to the Ballantine Adult Fantasy series (1969–1974), edited by Lin Carter under a unicorn's-head colophon. Random House acquired Ballantine in 1973 and the Ballantines left the following year; Fawcett was acquired into the group in 1982. In 1977 the science-fiction and fantasy imprint was renamed Del Rey Books, for Lester del Rey, and run by Judy-Lynn del Rey — its first new novel, Terry Brooks's The Sword of Shannara, was the first fantasy novel on the New York Times trade-paperback bestseller list, and Del Rey long published the Star Wars novels. Ballantine continues as a core Penguin Random House imprint."
  ],
  imprints:["Del Rey Books (1977– ) — science fiction and fantasy","Ballantine Adult Fantasy (1969–1974) — Lin Carter's unicorn-colophon reprints","Fawcett — acquired 1982, mysteries","Ivy Books — mass-market romance","One World (1991– ) — multicultural list"],
  numbering:"Early books carry plain sequential numbers at 35¢, with the simultaneous hardcover bearing the same number prefixed H- — Fahrenheit 451 is paperback #41 and hardcover H-41. A K suffix appears in the late 1950s, the F series held 50¢ books in the early 1960s, and the U series from 1963 is a sequence and era marker more than a fixed price. In the ISBN era Ballantine's publisher prefix is 0-345, and some twelve-digit SBNs encode the price in their last three digits. Modern copies use a number line to 1 for a first printing.",
  ladder:[["(plain number)","35¢"],["H- (same number)","hardcover"],["F","50¢"]],
  ladderNote:"Classic-era tiers from ISFDB records; the U series began at 50¢ in 1963 and reached 60¢ by late 1965, so verify U-series prices from the copy.",
  sources:[["Ballantine Books, SF Encyclopedia","https://sf-encyclopedia.com/entry/ballantine_books"],["Del Rey Books, SF Encyclopedia","https://sf-encyclopedia.com/entry/del_rey_books"],["Ballantine Adult Fantasy series, Wikipedia","https://en.wikipedia.org/wiki/Ballantine_Adult_Fantasy_series"]],
  match:["Ballantine","Ballantine Books","Del Rey / Ballantine","Del Rey / Ballantine (LucasBooks)","Del Rey"]
 },
 {
  name:"Ace Books",
  years:"1952–present · Ace Doubles 1952–1973",
  tagline:"Aaron Wyn and Donald Wollheim's genre house: the tête-bêche Ace Doubles, the unauthorized Tolkien, and Terry Carr's Science Fiction Specials.",
  history:[
   "Ace Books was founded in New York in 1952 by pulp-magazine publisher Aaron A. Wyn, with Donald A. Wollheim, formerly of Avon, as founding editor. It published genre paperback originals and reprints — mysteries and westerns first, science fiction from 1953 — and with Ballantine was a leading science-fiction paperback house of its first decade. Its signature format was the Ace Double: two novels bound tête-bêche, back to back, each with its own front cover, so the book flipped over into a second book. Wollheim's unauthorized 1965 Lord of the Rings, at 75 cents a volume, ignited the Tolkien boom and provoked Ballantine's authorized edition. Terry Carr, who joined in 1964, ran the Ace Science Fiction Specials.",
   "Wyn died in 1967 and the firm, overextended and slow to pay authors, lost Wollheim and Carr in 1971; Wollheim went on to found DAW Books. Ace passed through Charter Communications and Grosset & Dunlap in the 1970s — sources differ on the exact dates — before G. P. Putnam's Sons acquired it in 1982 and made it Berkley's science-fiction imprint. Penguin bought Putnam Berkley in 1996, and Ace continues as the science-fiction and fantasy imprint of Berkley within Penguin Random House, its editors also handling the sister imprint Roc."
  ],
  imprints:["Ace Doubles (1952–1973) — two novels bound tête-bêche","Ace Science Fiction Specials (1968–1990) — Terry Carr's series","Ace Fantasy","Charter Books — sister imprint under Grosset & Dunlap"],
  numbering:"The first system, the D/G/S series, ran a single sequence from 1 to 599 between 1952 and 1965, the letter interspersed by price — D and S do not mean Double and Single, since some D books are singles and no S book is tête-bêche. Later letter series each numbered independently, several running at once, and five-digit plain numbers arrived in the late 1960s, coexisting with the letter systems until the late 1980s. Reprints were often reissued under a new serial at a higher price, so a changed prefix signals a later state.",
  ladder:[["S","25¢"],["D","35¢"],["F","40¢"],["M","45¢"],["G","50¢"],["H","60¢"],["A","75¢"],["N","95¢"]],
  ladderNote:"Letter series with their years: S 1952–56, D 1952–62, F 1961–67, M 1964–67, G 1958–68, H 1966–68, A 1963–68, N 1968. The K series is not a fixed price. A is 75 cents at Ace but 35 cents at Bantam.",
  sources:[["Ace Books, Wikipedia","https://en.wikipedia.org/wiki/Ace_Books"],["Ace Books, SF Encyclopedia","https://sf-encyclopedia.com/entry/ace_books"],["BookScans, Ace checklist","http://bookscans.com/Publishers/ace/ace.htm"]],
  match:["Ace Books","Ace Science Fiction Books","Ace/Putnam"]
 },
 {
  name:"Avon Books",
  years:"1941–present",
  tagline:"Founded in 1941 as Pocket's rival, Avon sold twenty million copies a year by 1953 and later launched modern romance with The Flame and the Flower.",
  history:[
   "Avon Books was founded in 1941 by the American News Company explicitly as a rival to Pocket Books, which had shown what magazine distribution could do for a 25-cent book. The company bought the dime-novel publisher J. S. Ogilvie and hired siblings Joseph Meyers and Edna Meyers Williams to establish Avon. Early Avons resembled Pocket's closely enough to prompt an ineffective Pocket lawsuit; Meyers differentiated the line by popular appeal over literary merit, with paperback reprints of classics and genre fiction — mysteries, westerns, doctor-and-nurse novels — plus digest-format series such as the Avon Fantasy Reader, edited by Donald A. Wollheim. By 1953 Avon was selling more than twenty million copies a year at 25 to 50 cents. Hearst bought the house in 1959.",
   "Avon's second act was romance. Kathleen E. Woodiwiss's The Flame and the Flower (1972) was published as an original paperback — the first single-title romance issued that way — and sold millions, launching modern historical romance as Avon's identity. In 1999 News Corporation bought Hearst's book division and folded Avon into HarperCollins; its hardcover and non-romance paperback lines moved to William Morrow, leaving Avon a romance imprint, which it remains."
  ],
  imprints:["Eton, Novel Library, Broadway, Diversey — early side imprints","Avon Eos — science fiction and fantasy (later HarperCollins' Eos)","Avon Camelot and Avon Flare — children's and young adult","Avon Romance, Avon Red, Avon Impulse — romance lines"],
  numbering:"The first forty titles were unnumbered — the earliest first editions carry a globe illustration on the endpapers — after which numbering ran in a first series and then through many alpha-numeric letter series (T, F, H, G, S, N, V, W, and others) before switching to five-digit numbers around 1970–72. No single clean price-letter table is documented, and Ace or Berkley letter meanings do not carry over. On 1970s copies the copyright page reads “First Avon Printing” with a month and year, retained on later printings, so check the number line: the lowest number is the printing.",
  ladder:[],
  ladderNote:"Letter series are designations, not a decoded price system — the T series, for example, sat at 35¢ in 1960. Read the price from the copy.",
  sources:[["Avon Books, Wikipedia","https://en.wikipedia.org/wiki/Avon_Books"],["Publishers Weekly, Avon at 75","https://www.publishersweekly.com/pw/print/20160118/69175-at-75-avon-books-is-still-going-strong.html"]],
  match:["Avon Books","Avon Books / William Morrow"]
 },
 {
  name:"Fawcett",
  years:"1919–1982 · Gold Medal from 1950",
  tagline:"The house that invented the paperback original: barred from reprints, Fawcett launched Gold Medal in 1950 and made first editions for the rack.",
  history:[
   "Fawcett Publications began in 1919 in Robbinsdale, Minnesota, where Wilford Hamilton “Captain Billy” Fawcett published the humor magazine Captain Billy's Whiz Bang. It grew into a magazine, comics (Captain Marvel), and newsstand-distribution empire — and that distribution business shaped its book history. Fawcett distributed New American Library's Signet and Mentor paperbacks, and the agreement barred Fawcett from publishing paperback reprints of its own.",
   "Roscoe Fawcett's workaround changed the format. In 1950 Fawcett launched Gold Medal Books to publish paperback originals — novels written straight for the rack, with no hardcover first. Gold Medal became a first-edition house for crime and noir: John D. MacDonald, Jim Thompson, David Goodis, Charles Williams, Richard S. Prather, and Louis L'Amour all published originals there, as did Richard Matheson with I Am Legend (1954). When the NAL restriction expired, Fawcett added Crest in 1955 as its reprint line — so a Gold Medal edition is normally a first edition, while a Crest edition is normally a reprint, sometimes of an earlier Gold Medal original.",
   "Fawcett bought Popular Library in 1970 and remained family-owned until CBS Publications bought it in 1977. In 1982 Ballantine Books acquired most of Fawcett Books, while Popular Library went separately to Warner. The Fawcett and Gold Medal names continued under Ballantine, mainly for mass-market mystery, into the early 2000s."
  ],
  imprints:["Gold Medal Books (1950– ) — paperback originals","Crest (1955– ) — reprint line; later some originals and Peanuts collections","Premier Books (1955– ) — nonfiction","Red Seal (c.1952) — early higher-priced line","Fawcett Regency Romance and Cameo Romance — later category lines"],
  numbering:"Gold Medal's numbered series began at 101 (the unnumbered test anthologies are now called #99–100) and ran sequentially, with letter prefixes interspersed for thicker, higher-priced books. Crest numbering began at #114 and continued unbroken, again with lettered volumes for thicker books; Crest is credited with the first $1 mass-market paperback, Shirer's The Rise and Fall of the Third Reich. Under CBS and Ballantine, numbering moved to five-digit forms alongside ISBNs. A cover number alone does not prove a first printing — reprints reused numbers with updated printing-history lines, so check the copyright page.",
  ladder:[["(none)","25¢"],["G / S","35¢"],["K","40¢"],["D","50¢"]],
  ladderNote:"Early Gold Medal letter prefixes denoted thicker, higher-priced books within the sequence (D and K after about 1962). Later letters on higher-priced reissues do not form a complete verified table — check the copy.",
  sources:[["Fawcett Publications, Wikipedia","https://en.wikipedia.org/wiki/Fawcett_Publications"],["BookScans, Gold Medal checklist","http://bookscans.com/Publishers/gm/gm.htm"],["BookScans, Crest checklist","https://bookscans.com/Publishers/crest/crest.htm"]],
  match:["Fawcett Crest","Fawcett Gold Medal","Fawcett Columbine"]
 },
 {
  name:"Warner Books",
  years:"1970–2006 · now Grand Central Publishing",
  tagline:"Born as Warner Paperback Library from the old Paperback Library line, Warner grew from rack reprints into a bestseller house.",
  history:[
   "Warner Books began in 1970, when Kinney National Company — renamed Warner Communications in 1972 — acquired the New York paperback house Paperback Library, which had been publishing since 1961. The first Warner books appeared as Warner Paperback Library before the name shortened to Warner Books. It started as a mass-market reprint house, issuing early paperback editions of books such as To Kill a Mockingbird and The Name of the Rose, then expanded into hardcover and trade bestsellers from about 1980, with successes including Megatrends and Robert James Waller's The Bridges of Madison County (1992).",
   "Warner also became a home for other rack lines: it acquired Popular Library in 1982, relaunched it in 1985 with the science-fiction imprint Questar, abolished both in 1991, and created Warner Aspect for science fiction and fantasy in 1994. After the Time Warner merger it operated as part of the Time Warner Book Group until Hachette Livre bought the group in 2006; Warner Books was renamed Grand Central Publishing in 2007, and its mass-market Vision and romance Forever lines continued under the new name."
  ],
  imprints:["Warner Paperback Library — early-1970s mass-market line, successor to Paperback Library","Popular Library (acquired 1982, relaunched 1985–1991) and its SF imprint Questar","Warner Aspect (1994– ) — science fiction and fantasy","Warner Vision — mass-market editions","Forever — romance"],
  numbering:"Numbering carried over from Paperback Library: a two-digit prefix plus a three-digit number, such as 63-313 or 76-820, later also written without the hyphen alongside ISBNs in the 0-446 range. Warner filled gaps in the sequence using 59-, 64-, and 65- prefixes before moving into the 70s series; all 80-series books were branded simply “Warner,” not “Warner Paperback Library,” which is a useful dating tell.",
  ladder:[],
  ladderNote:"The two-digit prefixes correlate broadly with price and era rather than forming a clean price code — observed examples include 52- at 50¢, 63- at 60¢, 64- at 75¢, 65- and 75- at 95¢, and 76- at $1.25. Verify against the cover price on the actual copy before decoding.",
  sources:[["Warner Books, Wikipedia","https://en.wikipedia.org/wiki/Warner_Books"],["BookScans, Warner checklist","https://bookscans.com/Publishers/warner/warner.htm"],["Hachette Book Group imprints","https://www.hachettebookgroup.com/landing-page/imprint-rd/"]],
  match:["Warner Books","Warner Paperback Library","Warner Vision"]
 },
 {
  name:"Tor Books",
  years:"1980–present",
  tagline:"Tom Doherty's rack-sized SF and fantasy line that grew into the dominant American genre house.",
  history:[
   "Tor Books was founded in New York in 1980 as Tom Doherty Associates, with Tor as its first imprint; the first titles appeared in late 1980 and early 1981. Founder Tom Doherty had formerly been publisher of Ace Books, and his backers included Pinnacle Books and Dell Distributing — rack people through and through. “Tor” is an old word for a rocky hilltop, reflected in the mountain logo. Harriet McDougal was the first editor-in-chief and Jim Baen the first science-fiction editor, before leaving to found Baen Books.",
   "Tor began mostly with rack-sized mass-market paperbacks — science fiction, fantasy, and horror, plus some westerns, mysteries, and thrillers — and moved into hardcovers in the mid-1980s. Orson Scott Card's Ender's Game (1985) was an early breakthrough, and Robert Jordan's Wheel of Time, launched with The Eye of the World in 1990, made Tor the dominant US science-fiction and fantasy house; it won the Locus Award for best publisher every year from 1988 to 2024. Doherty sold the company to St. Martin's Press in 1986/87, bringing it into the Holtzbrinck group, now Macmillan. Tom Doherty Associates was renamed Tor Publishing Group in 2022, and the house remains active."
  ],
  imprints:["Tor Books — flagship science fiction and fantasy","Forge Books (1993– ) — mainstream fiction and thrillers","Orb Books — trade-paperback SF classics and reprints","Starscape and Tor Teen — young readers","Nightfire — horror; Bramble — romance and romantasy","Tor Doubles (1988– ) — modelled on the Ace Doubles"],
  numbering:"Tor is an ISBN-era house with no vintage letter or price catalog-number system; identification rests on the ISBN, the stated printing, and the number line. ISBN publisher prefixes are era and format clues: 0-8125 for mass-market paperbacks, 0-7653 for later Tor paperbacks and trade editions, and 0-312 for St. Martin's-distributed hardcovers. A prefix is not a price code — verify against the copy.",
  ladder:[],
  ladderNote:"",
  sources:[["Tor Books, SF Encyclopedia","https://sf-encyclopedia.com/entry/tor_books"],["Tor Books, Wikipedia","https://en.wikipedia.org/wiki/Tor_Books"],["Macmillan, Tor/Forge","https://us.macmillan.com/publishers/tor-forge"]],
  match:["Tor","Tor Books"]
 },
 {
  name:"Popular Library",
  years:"1942–1991",
  tagline:"Ned Pines's pine-tree rack line: a detective reprint house that grew to publish Harper Lee and Steinbeck, then passed through Fawcett, CBS, and Warner.",
  history:[
   "Popular Library was founded in New York in 1942 by pulp publisher Ned Pines and editor Leo Margulies; its first paperback, Leslie Charteris's Saint Overboard, appeared in 1943 as #1. The pine-tree logo played on Pines's name, and a signature device was a small black-and-white copy of the cover art printed on the title page. It began as a detective-story reprint line — mystery remained its strength — then expanded across genres, publishing Harper Lee, John Steinbeck, Arthur Miller, P. D. James, Margaret Atwood, and Anne Tyler; its greatest success was its printing of To Kill a Mockingbird. It is not to be confused with Popular Publications, the separate pulp-magazine firm.",
   "Popular Library was independent until 1968, passed briefly to Perfect Film and Chemical, then to Fawcett Publications in 1970 and CBS in 1977. Warner Communications bought it in 1982, let it lie dormant, and relaunched it in April 1985, with Questar as its science-fiction imprint. Warner abolished the Popular Library division and Questar in 1991; the name is now dormant within Hachette Book Group."
  ],
  imprints:["Eagle Books (EB series) — 25¢ line","Popular Library Giant (G series) — longer books at 35¢","Curtis Books — associated imprint at the 1970 sale to Fawcett","Fawcett Popular Library — branding used c.1980–1982","Questar / Popular Library (1985–1991) — Warner-era science-fiction imprint"],
  numbering:"Plain sequential numbering from #1 in 1943 through the 800s in the early period, with standard books at 25¢ and G-series Giants at 35¢. The classic reprint tell: a thousands digit added to the number marks a later printing — #1523 is a later printing of #523, usually with the same cover art. Later systems included lettered books, five-digit numbers, and 50-/60- prefixed series before ISBN-era numbering under Fawcett, CBS, and Warner.",
  ladder:[["(plain number)","25¢"],["G (Giant)","35¢"]],
  ladderNote:"Early-series price tiers; later printings may instead be signalled by a price bump on the same catalog number.",
  sources:[["Popular Library, Wikipedia","https://en.wikipedia.org/wiki/Popular%20Library"],["BookScans, Popular Library checklist","http://bookscans.com/Publishers/pop/pop.htm"],["UNC Libraries, Popular Library","https://exhibits.lib.unc.edu/exhibits/show/teachingpaperbacks/history/publishers"]],
  match:["Popular Library"]
 },
 {
  name:"Questar",
  years:"1985–1991 · Warner imprint",
  tagline:"Warner's revived Popular Library science-fiction imprint, two mass markets a month from 1985 until Warner closed it in 1991.",
  history:[
   "Questar was an imprint, not an independent house: when Warner Books revived Popular Library in April 1985, Questar was its new science-fiction line, initially issuing two books a month and credited as Questar / Popular Library or Warner Questar. It published mass-market science fiction and fantasy, including paperback editions of Warner hardcovers and series fiction — the catalog's Greg Bear paperbacks of 1989–1993 are typical Questar books.",
   "Warner abolished both the Popular Library division and Questar in 1991, though some 1992 reprints still carry the Questar / Warner Books credit. Warner then had no dedicated science-fiction imprint until Aspect appeared in 1994."
  ],
  imprints:[],
  numbering:"No separate Questar sequential numbering is documented; books are identified by ISBN, commonly in the 0-445-20xxx range, a block belonging to the wider Popular Library and Warner paperback operation rather than to Questar alone.",
  ladder:[],
  ladderNote:"",
  sources:[["Popular Library, Wikipedia","https://en.wikipedia.org/wiki/Popular%20Library"],["ISFDB, Popular Library","https://www.isfdb.org/cgi-bin/publisher.cgi?84"]],
  match:["Questar / Popular Library","Questar / Warner Books"]
 },
 {
  name:"Aspect",
  years:"1994–2006 · Warner imprint",
  tagline:"Betsy Mitchell's Warner science-fiction and fantasy imprint, founded to succeed Questar and closed when Hachette bought Warner in 2006.",
  history:[
   "Aspect was an imprint of Warner Books, founded by editor Betsy Mitchell, who joined Warner in 1993 specifically to create the line and became its editor-in-chief; its first publications appeared in 1994. It filled the gap left when Warner closed Popular Library and Questar in 1991, publishing science fiction and fantasy — extending into horror and pop-culture titles — in hardcover, trade paperback, and mass market alike. Its authors included Octavia Butler, Nalo Hopkinson, and Peter F. Hamilton, and it ran the Warner Aspect First Novel Contest.",
   "When Hachette acquired the Time Warner Book Group in 2006, Aspect was abolished, Hachette already having Orbit as its science-fiction imprint. Mitchell had earlier moved on to Del Rey."
  ],
  imprints:[],
  numbering:"No Aspect-only sequential numbering is documented; it used Warner's ISBN blocks, commonly 0-446-6xxxx for paperbacks and 0-446-5xxxx for related hardcovers.",
  ladder:[],
  ladderNote:"",
  sources:[["ISFDB, Warner Aspect","https://www.isfdb.org/cgi-bin/publisher.cgi?120"],["Publishers Weekly, Mitchell to Del Rey","https://www.publishersweekly.com/pw/print/20011210/30763-mitchell-moving-to-del-rey.html"]],
  match:["Aspect / Warner Books"]
 },
 {
  name:"DAW Books",
  years:"1972–present",
  tagline:"Donald A. Wollheim's initials and his second act: after leaving Ace, he founded the first mass-market house devoted entirely to science fiction and fantasy.",
  history:[
   "DAW Books was founded in November 1971 by Donald A. Wollheim and his wife Elsie B. Wollheim, after Donald left Ace Books, the house he had helped build; “DAW” is his initials. New American Library assisted with the launch and distribution. The first publications appeared in April 1972, with Andre Norton's Spell of the Witch World as DAW Book No. 1. DAW published exclusively science fiction and fantasy and is commonly described as the first mass-market house devoted entirely to those genres.",
   "The house remained editorially independent and closely held — later by Betsy Wollheim and Sheila E. Gilbert — with Penguin handling distribution from offices DAW shared. Astra Publishing House acquired DAW in July 2022, and it continues as an Astra imprint."
  ],
  imprints:[],
  numbering:"Every title received a chronological DAW Book number, beginning with No. 1. Until June 1984 that number appeared prominently in the yellow logo box on the cover, above DAW's characteristic yellow spine; after the 1984 redesign it moved to the copyright page as the DAW Collectors' Book Number. Separate order codes (such as UE1694) and ISBNs in the 0-87997 block also appear. Reprints may retain the collector number, so printing statements and prices are still needed to distinguish states.",
  ladder:[],
  ladderNote:"",
  sources:[["DAW Books, SF Encyclopedia","https://sf-encyclopedia.com/entry/daw_books"],["DAW Books, Wikipedia","https://en.wikipedia.org/wiki/DAW_Books"]],
  match:["DAW Books"]
 },
 {
  name:"Pinnacle Books",
  years:"1969–1985 · revived under Kensington",
  tagline:"A commercial rack house built on The Executioner, bankrupt in 1985 and revived as a Kensington imprint with a strong horror line.",
  history:[
   "Pinnacle began in 1969 as the mass-market spin-off of Bee-Line Books; a new corporation, Carlyle Communications, was formed in 1970 to publish both, and Pinnacle was sold to a conglomerate in 1973. It published commercial rack fiction — romance and men's action-adventure above all, with Don Pendleton's Executioner series its major early success — alongside science fiction, fantasy, horror, westerns, and mysteries. Tom Doherty's Tor was later backed in part by Pinnacle.",
   "Pinnacle went bankrupt in 1985. Windsor Publishing bought its assets and backlist in the late 1980s and revived the name, initially with a substantial monthly horror program under the Zebra and Kensington operation that ran until about 1994. Pinnacle continues as a Kensington imprint, concentrating on thrillers, true crime, and westerns. Despite some summaries, 1975 is not its founding date — that confusion comes from its later Kensington stablemate Zebra."
  ],
  imprints:[],
  numbering:"Complex and price-coded. The first sequence ran through roughly the first thousand books: early copies carry a P prefix with a price suffix, the P later replaced by 00-style prefixes over the same underlying sequence. In the late 300s, six-digit forms encoded the price in the opening digits, and only the final three digits reliably mark a book's place in the sequence. After 1,000, Pinnacle began a new sequence in the 40s without the price indicator. ISBNs commonly use the 0-523 block.",
  ladder:[["P…S","75¢"],["P…N","95¢"],["P…Z","$1.25"],["P…D","$1.50"],["210xxx","95¢"],["220xxx","$1.25"],["230xxx","$1.50"],["240xxx","$1.75"],["250xxx","$1.95"]],
  ladderNote:"Price suffixes on the early P sequence, then price-led six-digit forms; the final three digits carry the sequence position.",
  sources:[["BookScans, Pinnacle checklist","https://bookscans.com/Publishers/pinnacle/pinnacle.htm"],["Kensington Publishing, Encyclopedia.com","https://www.encyclopedia.com/books/politics-and-business-magazines/kensington-publishing-corporation"]],
  match:["Pinnacle Books"]
 },
 {
  name:"Tower Books",
  years:"1965–1982 · Belmont Tower from 1971",
  tagline:"The Archie Comics family's rack line — science fiction, horror, westerns, and men's adventure, inter-numbered with Midwood and later merged into Belmont Tower.",
  history:[
   "Tower Books was the paperback line of Tower Publications, formed in New York in 1958 with Harry Shorten as a major figure and Archie Comics co-founder Louis Silberkleit as a silent partner. The Tower Books line itself is generally dated 1965–1982, publishing science fiction, fantasy, horror, mystery, westerns, and men's adventure; its sister line Midwood Books was known for erotic men's fiction, and Tower Comics operated from 1965 to 1969.",
   "Tower acquired Belmont Books' assets in 1971, forming Belmont Tower, under which most later output appeared. Tower ceased publishing in 1982 and its assets were sold following bankruptcy that year. This Tower is unrelated to the earlier Tower Books imprint of World Publishing Company, which issued inexpensive hardcovers around 1939–40."
  ],
  imprints:["Midwood Books — sister line, inter-numbered with Tower","Belmont Tower (1971–1982) — after the Belmont acquisition","Tower Comics (1965–1969)"],
  numbering:"Tower and Midwood were inter-numbered for many years in a shared sequence, with the two-digit prefix before the hyphen encoding the price: Tower 42-660 is a 50¢ book, 44-989 a 75¢ book. The number after the hyphen can wrap or repeat under different price prefixes, so the full prefix-plus-number is the identifier. Belmont Tower later used five-digit numbers, sometimes with BT prefixes, and ISBNs in the 0-505 block.",
  ladder:[["42-","50¢"],["43-","60¢"],["44-","75¢"],["45-","95¢"],["46-","45¢"],["47-","$1.25"]],
  ladderNote:"Two-digit price prefixes over the shared Tower/Midwood sequence.",
  sources:[["Tower Publications, Wikipedia","https://en.wikipedia.org/wiki/Tower_Publications"],["Midwood Books, Wikipedia","https://en.wikipedia.org/wiki/Midwood_Books"]],
  match:["Tower Books"]
 },
 {
  name:"Charter Books",
  years:"c.1977–1990 · Grosset & Dunlap / Ace imprint",
  tagline:"Ace's sister imprint for mystery and men's adventure — The Saint, Casca, Nick Carter — not to be confused with Charter Communications, which once owned Ace.",
  history:[
   "Charter Books, also called Ace Charter, was a mass-market imprint of Grosset & Dunlap and Ace Books, recorded by ISFDB from 1977 through 1990 and described in 1978 as a recent paperback imprint from “the same people who bring you Ace Books.” Where Ace specialized in science fiction, Charter handled commercial genre fiction more broadly: mystery, notably Leslie Charteris's Saint novels; men's adventure, including Barry Sadler's Casca and the Nick Carter series; horror, thrillers, and westerns; and some science fiction and fantasy.",
   "Grosset & Dunlap was sold to G. P. Putnam's Sons in 1982, bringing Ace and Charter into the Putnam and Berkley orbit; late books appear as Charter / Diamond, reflecting the Berkley and Diamond paperback operation. Charter is easily confused with Charter Communications, the separate company that owned Ace from 1969 — the imprint and the corporation are different things."
  ],
  imprints:[],
  numbering:"No Charter-only sequential numbering is documented. Earlier Charter and Ace Charter books shared Ace's 0-441 ISBN block; by 1988–1990 many used 1-55773 ISBNs from the later Charter/Diamond phase. Copyright-page wording such as “First Charter Printing,” together with the number line, is more useful for identification than any catalog sequence.",
  ladder:[],
  ladderNote:"",
  sources:[["ISFDB, Charter Books","https://www.isfdb.org/cgi-bin/publisher.cgi?426"],["Grosset & Dunlap, Wikipedia","https://en.wikipedia.org/wiki/Grosset_%26_Dunlap"]],
  match:["Charter Books"]
 },
 {
  name:"Jove Books",
  years:"1949 as Pyramid · Jove from 1977",
  tagline:"Pyramid Books renamed: a 1949 rack house that passed through Harcourt to Putnam's Berkley group and refocused on crime, romance, and westerns.",
  history:[
   "Jove Books began in 1949 as Pyramid Books, founded by Alfred R. Plaine and Matthew Huttner of Almat Magazine Publishers. Pyramid was sold to the Walter Reade Organization in the late 1960s and acquired by Harcourt Brace Jovanovich in the mid-1970s, which renamed it Jove in 1977 — early books are styled Jove/HBJ. In 1979 it was sold to the Putnam Berkley Group, joining Berkley and, later, Ace under the same roof.",
   "Under Berkley, Jove refocused away from fantastic fiction toward crime, historical fiction, romance, and westerns, including the long-running Longarm series. It has been kept as a distinct Berkley imprint through the Penguin and Penguin Random House eras."
  ],
  imprints:["Pyramid Books (1949–1977) — the original name"],
  numbering:"An ISBN-era imprint under its Jove name; identification rests on the ISBN, stated printing, and number line rather than a vintage catalog-number system.",
  ladder:[],
  ladderNote:"",
  sources:[["Jove Books history","https://myvolumes.com/publishers/jove/"],["Jove, Romance Wiki","https://romancewiki.bham.ac.uk/index.php/Jove"]],
  match:["Jove"]
 }
];
// Obvious spelling/imprint variants of houses without a written history yet,
// merged so their catalog editions sit on one page. Original strings are
// still shown in each edition's caption.
const publisherAliases={
 "Simon and Schuster":"Simon & Schuster",
 "Little, Brown and Company":"Little, Brown",
 "Reagan Arthur / Little, Brown":"Little, Brown",
 "Sphere":"Sphere Books",
 "Sphere / Little, Brown":"Sphere Books",
 "Gollancz":"Victor Gollancz",
 "Harper & Brothers":"Harper",
 "Swann-Ryder Productions, LLC":"Swann-Ryder Productions",
 "Vanguard Press / Perseus":"Vanguard Press / Perseus Books Group",
 "Legend / Century":"Legend",
 "Futura / Orbit":"Orbit",
 "Hard Case Crime / Titan":"Hard Case Crime",
 "Hard Case Crime (Titan Books)":"Hard Case Crime",
 "Titan Books / Hard Case Crime":"Hard Case Crime",
 "Hard Case Crime / Dorchester":"Hard Case Crime"
};
